import { Badge } from "@shopify/polaris";

export function PlanBadge({ plan }: { plan: string }) {
  const tone = plan === "PRO" ? "success" : plan === "BASIC" ? "info" : "attention";
  return <Badge tone={tone as any}>{plan}</Badge>;
}
