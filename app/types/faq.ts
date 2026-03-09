export type FAQInput = {
  question: string;
  answerHtml: string;
  status: "DRAFT" | "ACTIVE";
  sortOrder?: number;
  internalTag?: string;
};
