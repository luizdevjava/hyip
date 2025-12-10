import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    // Verify this is a cron job request (in production, use proper authentication)
    const authHeader = request.headers.get('authorization')
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // Get all active investments
    const activeInvestments = await db.investment.findMany({
      where: {
        active: true,
        endDate: {
          gt: today
        }
      },
      include: {
        user: true,
        plan: true
      }
    })

    const profitsGenerated = []

    for (const investment of activeInvestments) {
      // Check if profit was already generated today
      const existingProfit = await db.dailyProfit.findFirst({
        where: {
          userId: investment.userId,
          investmentId: investment.id,
          date: {
            gte: today,
            lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
          }
        }
      })

      if (existingProfit) {
        continue // Skip if profit already generated today
      }

      // Calculate daily profit
      const dailyProfitAmount = (investment.amount * investment.dailyProfit) / 100

      // Create daily profit record
      const dailyProfit = await db.dailyProfit.create({
        data: {
          userId: investment.userId,
          investmentId: investment.id,
          amount: dailyProfitAmount,
          percentage: investment.dailyProfit,
          date: new Date()
        }
      })

      // Update user balance and total earned
      await db.user.update({
        where: { id: investment.userId },
        data: {
          balance: {
            increment: dailyProfitAmount
          },
          totalEarned: {
            increment: dailyProfitAmount
          }
        }
      })

      // Update investment total earned
      await db.investment.update({
        where: { id: investment.id },
        data: {
          totalEarned: {
            increment: dailyProfitAmount
          },
          lastProfitDate: new Date()
        }
      })

      // Create transaction record
      await db.transaction.create({
        data: {
          userId: investment.userId,
          type: 'PROFIT',
          amount: dailyProfitAmount,
          description: `Daily profit from ${investment.plan.name} investment`,
          status: 'COMPLETED'
        }
      })

      // Generate referral commissions
      await generateReferralCommissions(investment.userId, dailyProfitAmount)

      profitsGenerated.push({
        investmentId: investment.id,
        userId: investment.userId,
        amount: dailyProfitAmount
      })
    }

    // Check for expired investments
    const expiredInvestments = await db.investment.findMany({
      where: {
        active: true,
        endDate: {
          lte: new Date()
        }
      }
    })

    for (const investment of expiredInvestments) {
      await db.investment.update({
        where: { id: investment.id },
        data: { active: false }
      })
    }

    return NextResponse.json({
      success: true,
      profitsGenerated: profitsGenerated.length,
      expiredInvestments: expiredInvestments.length,
      timestamp: new Date()
    })

  } catch (error) {
    console.error('Error in daily profit cron job:', error)
    return NextResponse.json(
      { error: 'Failed to process daily profits' },
      { status: 500 }
    )
  }
}

async function generateReferralCommissions(userId: string, profitAmount: number) {
  try {
    // Get system settings for referral percentages
    const settings = await db.systemSettings.findFirst()
    if (!settings) return

    let currentUser = await db.user.findUnique({
      where: { id: userId },
      include: { sponsor: true }
    })

    let level = 1
    const maxLevels = settings.referralLevels

    while (currentUser?.sponsorId && level <= maxLevels) {
      const sponsor = currentUser.sponsor
      
      // Get commission percentage for this level
      let commissionPercentage = 0
      switch (level) {
        case 1:
          commissionPercentage = settings.referralLevel1Percentage
          break
        case 2:
          commissionPercentage = settings.referralLevel2Percentage
          break
        case 3:
          commissionPercentage = settings.referralLevel3Percentage
          break
        case 4:
          commissionPercentage = settings.referralLevel4Percentage
          break
        case 5:
          commissionPercentage = settings.referralLevel5Percentage
          break
      }

      if (commissionPercentage > 0) {
        const commissionAmount = (profitAmount * commissionPercentage) / 100

        // Create referral earning record
        await db.referralEarning.create({
          data: {
            userId: sponsor.id,
            referralId: userId,
            amount: commissionAmount,
            percentage: commissionPercentage,
            level
          }
        })

        // Update sponsor balance and referral earnings
        await db.user.update({
          where: { id: sponsor.id },
          data: {
            balance: {
              increment: commissionAmount
            },
            referralEarnings: {
              increment: commissionAmount
            }
          }
        })

        // Create transaction record for sponsor
        await db.transaction.create({
          data: {
            userId: sponsor.id,
            type: 'REFERRAL',
            amount: commissionAmount,
            description: `Level ${level} referral commission from ${currentUser.email}`,
            status: 'COMPLETED'
          }
        })
      }

      // Move up the referral chain
      currentUser = await db.user.findUnique({
        where: { id: sponsor.id },
        include: { sponsor: true }
      })
      level++
    }
  } catch (error) {
    console.error('Error generating referral commissions:', error)
  }
}