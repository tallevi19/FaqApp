import type { ActionFunctionArgs } from "@remix-run/node";
import { authenticate } from "~/shopify.server";
import { prisma } from "~/db.server";

export async function action({ request }: ActionFunctionArgs) {
  const { topic, shop } = await authenticate.webhook(request);
  if (topic !== "APP_UNINSTALLED") return new Response();
  await prisma.shop.updateMany({ where: { shopDomain: shop }, data: { uninstalledAt: new Date(), appEnabled: false } });
  return new Response();
}
