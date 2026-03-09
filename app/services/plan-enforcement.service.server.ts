import type { PlanCode } from "@prisma/client";
import { getPlanLimit } from "./billing.service.server";
import { getEnabledProductUsage } from "./usage.service.server";

export async function assertCanEnableProductFAQ(shopId: string, planCode: PlanCode, incomingAdds = 1) {
  const limit = getPlanLimit(planCode);
  if (limit === null) return { allowed: true };

  const usage = await getEnabledProductUsage(shopId);
  if (usage.usedProductsCount + incomingAdds > limit) {
    return {
      allowed: false,
      reason: `Plan limit reached (${usage.usedProductsCount}/${limit}). Upgrade to add more products.`
    };
  }

  return { allowed: true };
}
