import { json } from "@remix-run/node";
import { prisma } from "~/db.server";

export async function loader({ request }: { request: Request }) {
  const shop = await prisma.shop.findFirstOrThrow();
  const faqs = await prisma.fAQItem.findMany({ where: { shopId: shop.id } });
  const url = new URL(request.url);
  if (url.searchParams.get("export") === "1") return json({ faqs });
  return json({ faqs });
}
