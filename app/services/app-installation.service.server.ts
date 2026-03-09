import { prisma } from "~/db.server";

export async function ensureShop(shopDomain: string) {
  const shop = await prisma.shop.upsert({
    where: { shopDomain },
    update: { uninstalledAt: null },
    create: { shopDomain }
  });

  await prisma.subscription.upsert({
    where: { shopId: shop.id },
    update: {},
    create: { shopId: shop.id }
  });

  await prisma.shopSettings.upsert({
    where: { shopId: shop.id },
    update: {},
    create: { shopId: shop.id }
  });

  return shop;
}
