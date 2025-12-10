import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { auth } from '@/lib/auth'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const pendingDeposits = await db.transaction.findMany({
      where: {
        type: 'DEPOSIT',
        status: 'PENDING'
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(pendingDeposits)
  } catch (error) {
    console.error('Error fetching pending deposits:', error)
    return NextResponse.json(
      { error: 'Failed to fetch pending deposits' },
      { status: 500 }
    )
  }
}