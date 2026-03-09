import { AppFrame } from "~/components/AppFrame";
import { Card, Text } from "@shopify/polaris";

export default function AnalyticsPlaceholder() {
  return (
    <AppFrame title="Analytics (Coming soon)">
      <Card><Text as="p">Analytics schema placeholders are ready for future release.</Text></Card>
    </AppFrame>
  );
}
