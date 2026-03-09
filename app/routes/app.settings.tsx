import { json } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { AppFrame } from "~/components/AppFrame";
import { Button, Card, Checkbox, TextField } from "@shopify/polaris";
import { prisma } from "~/db.server";

export async function loader() {
  const shop = await prisma.shop.findFirstOrThrow();
  return json({ shop });
}

export async function action({ request }: { request: Request }) {
  const form = await request.formData();
  const shop = await prisma.shop.findFirstOrThrow();
  await prisma.shop.update({
    where: { id: shop.id },
    data: {
      supportEmail: String(form.get("supportEmail")),
      appEnabled: form.get("appEnabled") === "on"
    }
  });
  return json({ ok: true });
}

export default function SettingsRoute() {
  const { shop } = useLoaderData<typeof loader>();
  return (
    <AppFrame title="Settings">
      <Card>
        <Form method="post">
          <TextField label="Support email" name="supportEmail" defaultValue={shop.supportEmail ?? ""} autoComplete="off" />
          <Checkbox label="App enabled" name="appEnabled" defaultChecked={shop.appEnabled} />
          <div style={{ marginTop: 12 }}><Button submit variant="primary">Save settings</Button></div>
        </Form>
      </Card>
    </AppFrame>
  );
}
