import { db } from '@/lib/db'

async function initializeSystemSettings() {
  try {
    // Check if settings already exist
    const existingSettings = await db.systemSettings.findFirst()
    
    if (!existingSettings) {
      // Create default system settings
      await db.systemSettings.create({
        data: {
          minDepositAmount: 10,
          minWithdrawalAmount: 20,
          withdrawalFee: 0,
          referralLevels: 5,
          referralLevel1Percentage: 10,
          referralLevel2Percentage: 5,
          referralLevel3Percentage: 3,
          referralLevel4Percentage: 2,
          referralLevel5Percentage: 1,
          autoWithdrawal: false,
          maintenanceMode: false
        }
      })
      console.log('Default system settings created')
    }

    // Check if investment plans exist
    const existingPlans = await db.investmentPlan.count()
    
    if (existingPlans === 0) {
      // Create default investment plans
      await db.investmentPlan.createMany({
        data: [
          {
            name: 'Starter',
            description: 'Perfect for beginners',
            minAmount: 100,
            maxAmount: 1000,
            dailyProfit: 1.5,
            duration: 30
          },
          {
            name: 'Professional',
            description: 'For serious investors',
            minAmount: 1000,
            maxAmount: 5000,
            dailyProfit: 2.5,
            duration: 45
          },
          {
            name: 'Business',
            description: 'Business class investment',
            minAmount: 5000,
            maxAmount: 25000,
            dailyProfit: 3.5,
            duration: 60
          },
          {
            name: 'Enterprise',
            description: 'Maximum returns for large investments',
            minAmount: 25000,
            maxAmount: 100000,
            dailyProfit: 4.5,
            duration: 90
          }
        ]
      })
      console.log('Default investment plans created')
    }

    console.log('System initialization completed successfully')
  } catch (error) {
    console.error('Error initializing system:', error)
  }
}

// Run if called directly
if (require.main === module) {
  initializeSystemSettings()
    .then(() => process.exit(0))
    .catch(() => process.exit(1))
}

export default initializeSystemSettings