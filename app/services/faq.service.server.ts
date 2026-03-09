import { FAQStatus } from "@prisma/client";
import { prisma } from "~/db.server";
import { sanitizeAnswerHtml } from "~/lib/sanitize.server";
import type { FAQInput } from "~/types/faq";

export async function listFaqs(shopId: string, query?: string) {
  return prisma.fAQItem.findMany({
    where: {
      shopId,
      ...(query
        ? {
            OR: [
              { question: { contains: query } },
              { internalTag: { contains: query } }
            ]
          }
        : {})
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }]
  });
}

export async function createFaq(shopId: string, input: FAQInput) {
  return prisma.fAQItem.create({
    data: {
      shopId,
      ...input,
      status: input.status as FAQStatus,
      answerHtml: sanitizeAnswerHtml(input.answerHtml)
    }
  });
}

export async function updateFaq(shopId: string, faqId: string, input: FAQInput) {
  return prisma.fAQItem.update({
    where: { id: faqId, shopId },
    data: { ...input, status: input.status as FAQStatus, answerHtml: sanitizeAnswerHtml(input.answerHtml) }
  });
}

export async function deleteFaq(shopId: string, faqId: string) {
  return prisma.fAQItem.delete({ where: { id: faqId, shopId } });
}
