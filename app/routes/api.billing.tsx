import { json } from "@remix-run/node";
import { prisma } from "~/db.server";

export async function loader() {
  const shop = await prisma.shop.findFirstOrThrow();
  const subscription = await prisma.subscription.findUnique({ where: { shopId: shop.id } });
  return json({ subscription });
}
