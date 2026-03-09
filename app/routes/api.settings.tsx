import { json } from "@remix-run/node";
import { prisma } from "~/db.server";

export async function loader() {
  const shop = await prisma.shop.findFirstOrThrow();
  const settings = await prisma.shopSettings.findUnique({ where: { shopId: shop.id } });
  return json({ settings });
}
