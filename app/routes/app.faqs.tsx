import { json } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { AppFrame } from "~/components/AppFrame";
import { Card, TextField, Button, Select, IndexTable, Text } from "@shopify/polaris";
import { prisma } from "~/db.server";
import { createFaq, deleteFaq } from "~/services/faq.service.server";

export async function loader() {
  const shop = await prisma.shop.findFirstOrThrow();
  const faqs = await prisma.fAQItem.findMany({ where: { shopId: shop.id }, orderBy: { createdAt: "desc" } });
  return json({ faqs });
}

export async function action({ request }: { request: Request }) {
  const form = await request.formData();
  const intent = String(form.get("intent"));
  const shop = await prisma.shop.findFirstOrThrow();

  if (intent === "create") {
    await createFaq(shop.id, {
      question: String(form.get("question")),
      answerHtml: String(form.get("answerHtml")),
      status: String(form.get("status")) as "DRAFT" | "ACTIVE"
    });
  }
  if (intent === "delete") {
    await deleteFaq(shop.id, String(form.get("faqId")));
  }

  return json({ ok: true });
}

export default function FAQRoute() {
  const { faqs } = useLoaderData<typeof loader>();
  return (
    <AppFrame title="FAQ Library">
      <Card>
        <Form method="post">
          <input type="hidden" name="intent" value="create" />
          <TextField label="Question" name="question" autoComplete="off" />
          <TextField label="Answer (HTML)" name="answerHtml" multiline={4} autoComplete="off" />
          <Select label="Status" name="status" options={[{ label: "Active", value: "ACTIVE" }, { label: "Draft", value: "DRAFT" }]} />
          <div style={{ marginTop: 12 }}><Button submit variant="primary">Create FAQ</Button></div>
        </Form>
      </Card>
      <div style={{ marginTop: 16 }}>
        <Card>
          <IndexTable
            itemCount={faqs.length}
            headings={[{ title: "Question" }, { title: "Status" }, { title: "Action" }]}
            selectable={false}
          >
            {faqs.map((faq, idx) => (
              <IndexTable.Row id={faq.id} key={faq.id} position={idx}>
                <IndexTable.Cell><Text as="span">{faq.question}</Text></IndexTable.Cell>
                <IndexTable.Cell>{faq.status}</IndexTable.Cell>
                <IndexTable.Cell>
                  <Form method="post">
                    <input type="hidden" name="intent" value="delete" />
                    <input type="hidden" name="faqId" value={faq.id} />
                    <Button submit tone="critical">Delete</Button>
                  </Form>
                </IndexTable.Cell>
              </IndexTable.Row>
            ))}
          </IndexTable>
        </Card>
      </div>
    </AppFrame>
  );
}
