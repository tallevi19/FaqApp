import type { PlanCode } from "@prisma/client";
import { prisma } from "~/db.server";

export async function getSettings(shopId: string) {
  return prisma.shopSettings.findUnique({ where: { shopId } });
}

export async function updateSettings(shopId: string, data: Record<string, unknown>) {
  return prisma.shopSettings.update({ where: { shopId }, data });
}

export function resolveBranding(showBrandingSetting: boolean, planCode: PlanCode) {
  return planCode === "FREE" ? true : showBrandingSetting;
}
