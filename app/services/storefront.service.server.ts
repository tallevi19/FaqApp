import { prisma } from "~/db.server";
import { getShopPlan } from "./billing.service.server";
import { resolveBranding } from "./settings.service.server";

export async function getStorefrontFaqData(shopDomain: string, productGid: string) {
  const shop = await prisma.shop.findUnique({ where: { shopDomain } });
  if (!shop) return null;

  const [settings, planCode, assignments] = await Promise.all([
    prisma.shopSettings.findUnique({ where: { shopId: shop.id } }),
    getShopPlan(shop.id),
    prisma.productFAQAssignment.findMany({
      where: {
        shopId: shop.id,
        isActive: true,
        OR: [{ applyToAll: true }, { productGid }],
        faqItem: { status: "ACTIVE" }
      },
      include: { faqItem: true },
      orderBy: [{ sortOrder: "asc" }, { faqItem: { sortOrder: "asc" } }]
    })
  ]);

  const faqs = assignments.map((a) => ({ id: a.faqItem.id, question: a.faqItem.question, answerHtml: a.faqItem.answerHtml }));

  return {
    faqs,
    settings,
    planCode,
    showBranding: resolveBranding(settings?.showBranding ?? true, planCode)
  };
}
