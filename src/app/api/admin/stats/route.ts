import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { auth } from '@/lib/auth'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get total users
    const totalUsers = await db.user.count()

    // Get total invested
    const totalInvested = await db.user.aggregate({
      _sum: { totalInvested: true }
    })

    // Get total withdrawn
    const totalWithdrawn = await db.user.aggregate({
      _sum: { totalWithdrawn: true }
    })

    // Get pending deposits
    const pendingDeposits = await db.transaction.count({
      where: {
        type: 'DEPOSIT',
        status: 'PENDING'
      }
    })

    // Get pending withdrawals
    const pendingWithdrawals = await db.withdrawal.count({
      where: {
        status: 'PENDING'
      }
    })

    return NextResponse.json({
      totalUsers,
      totalInvested: totalInvested._sum.totalInvested || 0,
      totalWithdrawn: totalWithdrawn._sum.totalWithdrawn || 0,
      pendingDeposits,
      pendingWithdrawals
    })
  } catch (error) {
    console.error('Error fetching admin stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch admin stats' },
      { status: 500 }
    )
  }
}