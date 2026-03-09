export function sanitizeAnswerHtml(input: string) {
  return input
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/on\w+=\"[^\"]*\"/gi, "");
}
