import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'

async function createAdminUser() {
  try {
    // Check if admin already exists
    const existingAdmin = await db.user.findFirst({
      where: { role: 'ADMIN' }
    })

    if (existingAdmin) {
      console.log('Admin user already exists:', existingAdmin.email)
      return
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10)
    
    const admin = await db.user.create({
      data: {
        email: 'admin@investpro.com',
        password: hashedPassword,
        name: 'Admin User',
        role: 'ADMIN',
        balance: 0,
        totalInvested: 0,
        totalWithdrawn: 0,
        totalEarned: 0,
        referralEarnings: 0,
        active: true,
        emailVerified: true
      }
    })

    console.log('Admin user created successfully!')
    console.log('Email:', admin.email)
    console.log('Password: admin123')
    console.log('Please change the password after first login!')
    
  } catch (error) {
    console.error('Error creating admin user:', error)
  }
}

// Run if called directly
if (require.main === module) {
  createAdminUser()
    .then(() => process.exit(0))
    .catch(() => process.exit(1))
}

export default createAdminUser