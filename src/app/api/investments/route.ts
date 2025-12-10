import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { auth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const investments = await db.investment.findMany({
      where: { 
        userId: session.user.id,
        active: true 
      },
      include: {
        plan: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(investments)
  } catch (error) {
    console.error('Error fetching investments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch investments' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { planId, amount } = await request.json()

    // Get the investment plan
    const plan = await db.investmentPlan.findUnique({
      where: { id: planId }
    })

    if (!plan) {
      return NextResponse.json({ error: 'Investment plan not found' }, { status: 404 })
    }

    if (amount < plan.minAmount || amount > plan.maxAmount) {
      return NextResponse.json({ error: 'Invalid investment amount' }, { status: 400 })
    }

    // Get user
    const user = await db.user.findUnique({
      where: { id: session.user.id }
    })

    if (!user || user.balance < amount) {
      return NextResponse.json({ error: 'Insufficient balance' }, { status: 400 })
    }

    // Create investment
    const startDate = new Date()
    const endDate = new Date()
    endDate.setDate(startDate.getDate() + plan.duration)

    const investment = await db.investment.create({
      data: {
        userId: session.user.id,
        planId,
        amount,
        dailyProfit: plan.dailyProfit,
        duration: plan.duration,
        startDate,
        endDate
      }
    })

    // Update user balance and total invested
    await db.user.update({
      where: { id: session.user.id },
      data: {
        balance: user.balance - amount,
        totalInvested: user.totalInvested + amount
      }
    })

    // Create transaction record
    await db.transaction.create({
      data: {
        userId: session.user.id,
        type: 'DEPOSIT',
        amount: -amount,
        description: `Investment in ${plan.name} plan`,
        status: 'COMPLETED'
      }
    })

    return NextResponse.json(investment)
  } catch (error) {
    console.error('Error creating investment:', error)
    return NextResponse.json(
      { error: 'Failed to create investment' },
      { status: 500 }
    )
  }
}