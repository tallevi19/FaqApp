import { Page, Card, Layout, Text } from "@shopify/polaris";
import type { ReactNode } from "react";

export function AppFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Page title={title}>
      <Layout>
        <Layout.Section>
          <Card>
            <Text as="p" variant="bodyMd">Manage Product FAQ Pro settings and content.</Text>
          </Card>
        </Layout.Section>
        <Layout.Section>{children}</Layout.Section>
      </Layout>
    </Page>
  );
}
