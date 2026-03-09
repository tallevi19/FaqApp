import { Link } from "@remix-run/react";
import { AppFrame } from "~/components/AppFrame";
import { Button, Card, List, Text } from "@shopify/polaris";

export default function OnboardingRoute() {
  return (
    <AppFrame title="Welcome to Product FAQ Pro">
      <Card>
        <Text as="h2" variant="headingLg">Set up in 3 steps</Text>
        <List>
          <List.Item>Create FAQ items.</List.Item>
          <List.Item>Assign them to products.</List.Item>
          <List.Item>Add the FAQ app block in the theme editor.</List.Item>
        </List>
        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <Link to="/app/faqs"><Button variant="primary">Create sample FAQs</Button></Link>
          <a href="/admin/themes/current/editor?context=apps" target="_blank" rel="noreferrer"><Button>Open Theme Editor</Button></a>
        </div>
      </Card>
    </AppFrame>
  );
}
