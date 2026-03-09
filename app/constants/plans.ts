import type { PlanCode } from "@prisma/client";

export type PlanConfig = {
  code: PlanCode;
  name: string;
  monthlyPriceUsd: number;
  productLimit: number | null;
  brandingAllowed: boolean;
  preferredSupport: boolean;
};

export const PLAN_CONFIG: Record<PlanCode, PlanConfig> = {
  FREE: { code: "FREE", name: "Free", monthlyPriceUsd: 0, productLimit: 20, brandingAllowed: true, preferredSupport: false },
  BASIC: { code: "BASIC", name: "Basic", monthlyPriceUsd: Number(process.env.BASIC_PLAN_PRICE ?? 6.99), productLimit: 50, brandingAllowed: false, preferredSupport: false },
  PRO: { code: "PRO", name: "Pro", monthlyPriceUsd: Number(process.env.PRO_PLAN_PRICE ?? 11.99), productLimit: null, brandingAllowed: false, preferredSupport: true }
};

export const PLAN_ORDER: PlanCode[] = ["FREE", "BASIC", "PRO"];
