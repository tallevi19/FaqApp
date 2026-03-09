import type { PlanCode } from "@prisma/client";
import { prisma } from "~/db.server";
import { PLAN_CONFIG } from "~/constants/plans";

export async function getShopPlan(shopId: string) {
  const subscription = await prisma.subscription.findUnique({ where: { shopId } });
  return subscription?.planCode ?? "FREE";
}

export async function updatePlan(shopId: string, planCode: PlanCode, shopifySubscriptionGid?: string) {
  return prisma.subscription.upsert({
    where: { shopId },
    update: { planCode, shopifySubscriptionGid: shopifySubscriptionGid ?? null },
    create: { shopId, planCode, shopifySubscriptionGid }
  });
}

export function getPlanLimit(planCode: PlanCode) {
  return PLAN_CONFIG[planCode].productLimit;
}
