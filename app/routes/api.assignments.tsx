import { json } from "@remix-run/node";
import { prisma } from "~/db.server";

export async function loader() {
  const shop = await prisma.shop.findFirstOrThrow();
  const assignments = await prisma.productFAQAssignment.findMany({ where: { shopId: shop.id } });
  return json({ assignments });
}
