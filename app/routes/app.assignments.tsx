import { json } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { AppFrame } from "~/components/AppFrame";
import { Banner, Button, Card, Checkbox, IndexTable, Select, Text, TextField } from "@shopify/polaris";
import { prisma } from "~/db.server";
import { upsertAssignment } from "~/services/assignment.service.server";
import { getShopPlan } from "~/services/billing.service.server";
import { assertCanEnableProductFAQ } from "~/services/plan-enforcement.service.server";
import { getEnabledProductUsage } from "~/services/usage.service.server";

export async function loader() {
  const shop = await prisma.shop.findFirstOrThrow();
  const [faqs, assignments, planCode, usage] = await Promise.all([
    prisma.fAQItem.findMany({ where: { shopId: shop.id, status: "ACTIVE" } }),
    prisma.productFAQAssignment.findMany({ where: { shopId: shop.id }, include: { faqItem: true } }),
    getShopPlan(shop.id),
    getEnabledProductUsage(shop.id)
  ]);
  return json({ faqs, assignments, planCode, usage });
}

export async function action({ request }: { request: Request }) {
  const form = await request.formData();
  const shop = await prisma.shop.findFirstOrThrow();
  const planCode = await getShopPlan(shop.id);
  const applyToAll = form.get("applyToAll") === "on";
  const productGid = String(form.get("productGid") || "");

  if (!applyToAll && productGid) {
    const enforcement = await assertCanEnableProductFAQ(shop.id, planCode, 1);
    if (!enforcement.allowed) return json({ ok: false, error: enforcement.reason }, { status: 400 });
  }

  await upsertAssignment(shop.id, {
    faqItemId: String(form.get("faqItemId")),
    productGid: productGid || null,
    applyToAll,
    isActive: true,
    sortOrder: Number(form.get("sortOrder") || 0)
  });

  return json({ ok: true });
}

export default function AssignmentsRoute() {
  const data = useLoaderData<typeof loader>();
  return (
    <AppFrame title="Product Assignment">
      {data.planCode !== "PRO" && (
        <Banner title="Plan limits apply" tone="warning">Used products: {data.usage.usedProductsCount}</Banner>
      )}
      <Card>
        <Form method="post">
          <Select label="FAQ item" name="faqItemId" options={data.faqs.map((f) => ({ label: f.question, value: f.id }))} />
          <TextField label="Product GID" name="productGid" autoComplete="off" helpText="Example gid://shopify/Product/123" />
          <Checkbox label="Assign to all products" name="applyToAll" />
          <TextField label="Sort order" name="sortOrder" autoComplete="off" type="number" />
          <div style={{ marginTop: 12 }}><Button submit variant="primary">Assign FAQ</Button></div>
        </Form>
      </Card>
      <div style={{ marginTop: 16 }}>
        <Card>
          <IndexTable selectable={false} itemCount={data.assignments.length} headings={[{ title: "FAQ" }, { title: "Product" }, { title: "Global" }]}> 
            {data.assignments.map((a, idx) => (
              <IndexTable.Row key={a.id} id={a.id} position={idx}>
                <IndexTable.Cell><Text as="span">{a.faqItem.question}</Text></IndexTable.Cell>
                <IndexTable.Cell>{a.productGid || "-"}</IndexTable.Cell>
                <IndexTable.Cell>{a.applyToAll ? "Yes" : "No"}</IndexTable.Cell>
              </IndexTable.Row>
            ))}
          </IndexTable>
        </Card>
      </div>
    </AppFrame>
  );
}
