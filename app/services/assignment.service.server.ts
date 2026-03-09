import { prisma } from "~/db.server";

export async function listAssignments(shopId: string) {
  return prisma.productFAQAssignment.findMany({
    where: { shopId },
    include: { faqItem: true },
    orderBy: [{ productGid: "asc" }, { sortOrder: "asc" }]
  });
}

export async function upsertAssignment(shopId: string, data: {
  faqItemId: string;
  productGid?: string | null;
  applyToAll: boolean;
  isActive: boolean;
  sortOrder: number;
}) {
  return prisma.productFAQAssignment.upsert({
    where: {
      shopId_faqItemId_productGid_applyToAll: {
        shopId,
        faqItemId: data.faqItemId,
        productGid: data.productGid ?? null,
        applyToAll: data.applyToAll
      }
    },
    update: { isActive: data.isActive, sortOrder: data.sortOrder },
    create: { shopId, ...data, productGid: data.productGid ?? null }
  });
}
