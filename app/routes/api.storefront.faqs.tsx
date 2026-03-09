import { json } from "@remix-run/node";
import { getStorefrontFaqData } from "~/services/storefront.service.server";

export async function loader({ request }: { request: Request }) {
  const url = new URL(request.url);
  const shop = url.searchParams.get("shop");
  const productGid = url.searchParams.get("productGid");
  if (!shop || !productGid) return json({ error: "Missing params" }, { status: 400 });

  const data = await getStorefrontFaqData(shop, productGid);
  if (!data) return json({ faqs: [] });
  return json(data);
}
