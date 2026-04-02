const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  await prisma.product.deleteMany();

  await prisma.product.createMany({
    data: [
      { name: "Mechanical Keyboard", sku: "KB-2024-BLK", quantity: 42 },
      { name: "Wireless Mouse",      sku: "MS-ERG-WHT",  quantity: 18 },
      { name: "USB-C Hub",           sku: "HUB-7P-GRY",  quantity: 75 },
      { name: '27" Monitor',         sku: "MON-27-4K",   quantity: 9  },
      { name: "Laptop Stand",        sku: null,           quantity: 34 },
    ],
  });

  const count = await prisma.product.count();
  console.log(`✅ Seeded ${count} products.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
