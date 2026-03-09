import { Outlet, Link } from "@remix-run/react";
import { AppProvider, Frame, Navigation } from "@shopify/polaris";

export default function AppLayout() {
  return (
    <AppProvider i18n={{}}>
      <Frame>
        <Navigation location="/app">
          <Navigation.Section
            items={[
              { label: "Dashboard", url: "/app" },
              { label: "FAQ Library", url: "/app/faqs" },
              { label: "Product Assignment", url: "/app/assignments" },
              { label: "Customization", url: "/app/customization" },
              { label: "Billing", url: "/app/billing" },
              { label: "Settings", url: "/app/settings" }
            ]}
          />
        </Navigation>
        <Outlet />
      </Frame>
    </AppProvider>
  );
}
