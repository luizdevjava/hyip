import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { auth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const referrals = await db.user.findMany({
      where: { sponsorId: session.user.id },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        totalInvested: true,
        _count: {
          select: {
            investments: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    const referralEarnings = await db.referralEarning.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      take: 10
    })

    return NextResponse.json({
      referrals,
      referralEarnings,
      totalReferrals: referrals.length,
      totalEarnings: referralEarnings.reduce((sum, earning) => sum + earning.amount, 0)
    })
  } catch (error) {
    console.error('Error fetching referrals:', error)
    return NextResponse.json(
      { error: 'Failed to fetch referrals' },
      { status: 500 }
    )
  }
}