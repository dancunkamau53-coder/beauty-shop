const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: "Lipstick",
        price: 500,
        image: "https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg",
        category: "Makeup",
      },
      {
        name: "Face Cream",
        price: 800,
        image: "https://images.pexels.com/photos/6621337/pexels-photo-6621337.jpeg",
        category: "Skincare",
      },
      {
        name: "Perfume",
        price: 1200,
        image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg",
        category: "Fragrance",
      },
    ],
  });

  console.log("✅ Products inserted");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });