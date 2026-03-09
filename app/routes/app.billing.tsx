import { json } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { AppFrame } from "~/components/AppFrame";
import { Badge, Button, Card, InlineStack, Text } from "@shopify/polaris";
import { prisma } from "~/db.server";
import { PLAN_CONFIG } from "~/constants/plans";
import { updatePlan } from "~/services/billing.service.server";
import { getEnabledProductUsage } from "~/services/usage.service.server";

export async function loader() {
  const shop = await prisma.shop.findFirstOrThrow();
  const sub = await prisma.subscription.findUniqueOrThrow({ where: { shopId: shop.id } });
  const usage = await getEnabledProductUsage(shop.id);
  return json({ sub, usage, plans: Object.values(PLAN_CONFIG) });
}

export async function action({ request }: { request: Request }) {
  const form = await request.formData();
  const shop = await prisma.shop.findFirstOrThrow();
  const plan = String(form.get("plan")) as "FREE" | "BASIC" | "PRO";
  await updatePlan(shop.id, plan);
  return json({ ok: true });
}

export default function BillingRoute() {
  const { sub, plans, usage } = useLoaderData<typeof loader>();
  return (
    <AppFrame title="Billing & Plans">
      <Card>
        <Text as="p">Current plan: <Badge>{sub.planCode}</Badge></Text>
        <Text as="p">Usage: {usage.usedProductsCount} products with FAQ enabled</Text>
      </Card>
      <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
        {plans.map((p) => (
          <Card key={p.code}>
            <InlineStack align="space-between">
              <div><Text as="h3" variant="headingMd">{p.name}</Text><Text as="p">${p.monthlyPriceUsd}/month</Text></div>
              <Form method="post"><input type="hidden" name="plan" value={p.code} /><Button submit variant="primary">Select</Button></Form>
            </InlineStack>
          </Card>
        ))}
      </div>
    </AppFrame>
  );
}
