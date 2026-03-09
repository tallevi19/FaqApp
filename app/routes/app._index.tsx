import { json } from "@remix-run/node";
import { useLoaderData, Link } from "@remix-run/react";
import { Card, Grid, Text, Button } from "@shopify/polaris";
import { AppFrame } from "~/components/AppFrame";
import { OnboardingChecklist } from "~/components/OnboardingChecklist";
import { prisma } from "~/db.server";

export async function loader() {
  const shop = await prisma.shop.findFirst();
  if (!shop) return json({ plan: "FREE", faqCount: 0, productsUsingFaq: 0 });

  const [sub, faqCount, productRows] = await Promise.all([
    prisma.subscription.findUnique({ where: { shopId: shop.id } }),
    prisma.fAQItem.count({ where: { shopId: shop.id } }),
    prisma.productFAQAssignment.findMany({ where: { shopId: shop.id, isActive: true }, select: { productGid: true } })
  ]);

  return json({
    plan: sub?.planCode ?? "FREE",
    faqCount,
    productsUsingFaq: new Set(productRows.map((p) => p.productGid).filter(Boolean)).size
  });
}

export default function Dashboard() {
  const data = useLoaderData<typeof loader>();
  return (
    <AppFrame title="Dashboard">
      <Grid>
        <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 4, xl: 4 }}><Card><Text as="p">Current Plan: {data.plan}</Text></Card></Grid.Cell>
        <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 4, xl: 4 }}><Card><Text as="p">Total FAQs: {data.faqCount}</Text></Card></Grid.Cell>
        <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 4, xl: 4 }}><Card><Text as="p">Products using FAQ: {data.productsUsingFaq}</Text></Card></Grid.Cell>
      </Grid>
      <div style={{ marginTop: 16 }}><OnboardingChecklist /></div>
      <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
        <Link to="/app/faqs"><Button>Manage FAQs</Button></Link>
        <Link to="/app/assignments"><Button>Assign to products</Button></Link>
      </div>
    </AppFrame>
  );
}
