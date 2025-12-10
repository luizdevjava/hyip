import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { auth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const withdrawals = await db.withdrawal.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(withdrawals)
  } catch (error) {
    console.error('Error fetching withdrawals:', error)
    return NextResponse.json(
      { error: 'Failed to fetch withdrawals' },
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

    const { amount, address, paymentMethod } = await request.json()

    if (!amount || amount < 20) {
      return NextResponse.json({ error: 'Minimum withdrawal amount is $20' }, { status: 400 })
    }

    // Get user
    const user = await db.user.findUnique({
      where: { id: session.user.id }
    })

    if (!user || user.balance < amount) {
      return NextResponse.json({ error: 'Insufficient balance' }, { status: 400 })
    }

    // Create withdrawal request
    const withdrawal = await db.withdrawal.create({
      data: {
        userId: session.user.id,
        amount,
        address: `${paymentMethod}: ${address}`,
        status: 'PENDING'
      }
    })

    // Update user balance (hold the amount)
    await db.user.update({
      where: { id: session.user.id },
      data: {
        balance: user.balance - amount
      }
    })

    // Create transaction record
    await db.transaction.create({
      data: {
        userId: session.user.id,
        type: 'WITHDRAWAL',
        amount: -amount,
        description: `Withdrawal to ${address}`,
        status: 'PENDING'
      }
    })

    return NextResponse.json(withdrawal)
  } catch (error) {
    console.error('Error creating withdrawal:', error)
    return NextResponse.json(
      { error: 'Failed to create withdrawal' },
      { status: 500 }
    )
  }
}