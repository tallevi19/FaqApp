import { json } from "@remix-run/node";
import { AppFrame } from "~/components/AppFrame";
import { Button, Card, Text } from "@shopify/polaris";
import { prisma } from "~/db.server";

export async function loader() {
  const shop = await prisma.shop.findFirstOrThrow();
  const faqs = await prisma.fAQItem.findMany({ where: { shopId: shop.id } });
  return json({ faqs });
}

export default function ImportExportRoute() {
  return (
    <AppFrame title="Import / Export FAQs">
      <Card>
        <Text as="p">Export currently available. Import can be added with validation in next iteration.</Text>
        <Button url="/app/api/faqs?export=1">Export JSON</Button>
      </Card>
    </AppFrame>
  );
}
