// This file is used by Prisma to seed the database
// Run: npm run seed

const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding database...')

  // Create service categories
  const hairCategory = await prisma.serviceCategory.create({
    data: {
      name: 'Hair',
      icon: '✂️'
    }
  })

  const nailsCategory = await prisma.serviceCategory.create({
    data: {
      name: 'Nails',
      icon: '💅'
    }
  })

  const facialCategory = await prisma.serviceCategory.create({
    data: {
      name: 'Facial',
      icon: '✨'
    }
  })

  // Create sample services
  await prisma.service.createMany({
    data: [
      {
        name: 'Hair Cut',
        description: 'Professional hair cutting service',
        price: 25,
        duration: 30,
        category: 'Hair',
        isActive: true
      },
      {
        name: 'Hair Coloring',
        description: 'Full hair coloring with premium products',
        price: 60,
        duration: 120,
        category: 'Hair',
        isActive: true
      },
      {
        name: 'Nail Polish',
        description: 'Classic nail polish application',
        price: 15,
        duration: 30,
        category: 'Nails',
        isActive: true
      },
      {
        name: 'Facial',
        description: 'Relaxing facial treatment',
        price: 50,
        duration: 60,
        category: 'Facial',
        isActive: true
      }
    ]
  })

  // Create sample products
  await prisma.product.createMany({
    data: [
      {
        name: 'Shampoo Deluxe',
        description: 'Premium hair shampoo',
        price: 25,
        category: 'Hair Care',
        stock: 50,
        isActive: true
      },
      {
        name: 'Face Cream',
        description: 'Moisturizing face cream',
        price: 35,
        category: 'Face Care',
        stock: 30,
        isActive: true
      },
      {
        name: 'Nail Polish Red',
        description: 'Long-lasting nail polish',
        price: 12,
        category: 'Nail Care',
        stock: 100,
        isActive: true
      }
    ]
  })

  console.log('Seeding completed')
}

main()
  .catch(async (e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
