import { json } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { AppFrame } from "~/components/AppFrame";
import { Button, Card, Checkbox, TextField } from "@shopify/polaris";
import { prisma } from "~/db.server";
import { updateSettings } from "~/services/settings.service.server";

export async function loader() {
  const shop = await prisma.shop.findFirstOrThrow();
  const settings = await prisma.shopSettings.findUniqueOrThrow({ where: { shopId: shop.id } });
  return json({ settings });
}

export async function action({ request }: { request: Request }) {
  const form = await request.formData();
  const shop = await prisma.shop.findFirstOrThrow();
  await updateSettings(shop.id, {
    headingText: String(form.get("headingText")),
    textColor: String(form.get("textColor")),
    backgroundColor: String(form.get("backgroundColor")),
    borderColor: String(form.get("borderColor")),
    questionFontSize: Number(form.get("questionFontSize") || 16),
    answerFontSize: Number(form.get("answerFontSize") || 15),
    cornerRadius: Number(form.get("cornerRadius") || 8),
    allowMultipleOpen: form.get("allowMultipleOpen") === "on",
    openFirstItemByDefault: form.get("openFirstItemByDefault") === "on",
    showBranding: form.get("showBranding") === "on"
  });
  return json({ ok: true });
}

export default function CustomizationRoute() {
  const { settings } = useLoaderData<typeof loader>();
  return (
    <AppFrame title="Customization">
      <Card>
        <Form method="post">
          <TextField label="Heading text" name="headingText" defaultValue={settings.headingText} autoComplete="off" />
          <TextField label="Text color" name="textColor" defaultValue={settings.textColor} autoComplete="off" />
          <TextField label="Background color" name="backgroundColor" defaultValue={settings.backgroundColor} autoComplete="off" />
          <TextField label="Border color" name="borderColor" defaultValue={settings.borderColor} autoComplete="off" />
          <TextField label="Question font size" name="questionFontSize" type="number" defaultValue={String(settings.questionFontSize)} autoComplete="off" />
          <TextField label="Answer font size" name="answerFontSize" type="number" defaultValue={String(settings.answerFontSize)} autoComplete="off" />
          <TextField label="Corner radius" name="cornerRadius" type="number" defaultValue={String(settings.cornerRadius)} autoComplete="off" />
          <Checkbox label="Allow multiple open" name="allowMultipleOpen" defaultChecked={settings.allowMultipleOpen} />
          <Checkbox label="Open first item by default" name="openFirstItemByDefault" defaultChecked={settings.openFirstItemByDefault} />
          <Checkbox label="Show branding (free plan forced on)" name="showBranding" defaultChecked={settings.showBranding} />
          <div style={{ marginTop: 12 }}><Button submit variant="primary">Save customization</Button></div>
        </Form>
      </Card>
    </AppFrame>
  );
}
