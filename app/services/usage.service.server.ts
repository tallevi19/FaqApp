import { prisma } from "~/db.server";

export async function getEnabledProductUsage(shopId: string) {
  const productRows = await prisma.productFAQAssignment.findMany({
    where: { shopId, isActive: true },
    select: { productGid: true, applyToAll: true }
  });

  const specificProducts = new Set(productRows.filter((r) => r.productGid).map((r) => r.productGid as string));
  const hasGlobal = productRows.some((r) => r.applyToAll);

  return {
    hasGlobal,
    usedProductsCount: specificProducts.size,
    productGids: [...specificProducts]
  };
}
