import { PrismaClient, FAQStatus, PlanCode } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const shop = await prisma.shop.upsert({
    where: { shopDomain: "demo.myshopify.com" },
    update: {},
    create: { shopDomain: "demo.myshopify.com", displayName: "Demo Shop" }
  });

  await prisma.subscription.upsert({
    where: { shopId: shop.id },
    update: {},
    create: { shopId: shop.id, planCode: PlanCode.FREE }
  });

  const faq = await prisma.fAQItem.create({
    data: {
      shopId: shop.id,
      question: "What is your return policy?",
      answerHtml: "<p>You can return products within 30 days.</p>",
      status: FAQStatus.ACTIVE,
      sortOrder: 1
    }
  });

  await prisma.productFAQAssignment.create({
    data: {
      shopId: shop.id,
      faqItemId: faq.id,
      applyToAll: true,
      isActive: true,
      sortOrder: 1
    }
  });

  await prisma.shopSettings.upsert({
    where: { shopId: shop.id },
    update: {},
    create: { shopId: shop.id }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
