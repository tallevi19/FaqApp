import { Card, List, Text } from "@shopify/polaris";

export function OnboardingChecklist() {
  return (
    <Card>
      <Text as="h3" variant="headingMd">Getting started</Text>
      <List>
        <List.Item>Create your FAQ items in FAQ Library.</List.Item>
        <List.Item>Assign FAQs to products or all products.</List.Item>
        <List.Item>Add the app block to your product template in theme editor.</List.Item>
      </List>
    </Card>
  );
}
