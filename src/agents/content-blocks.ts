/**
 * xAI server-side tool block types (executed by xAI, not by the client).
 * These should be preserved when processing assistant message content; do not
 * treat them as client tool calls (no toolResult pairing needed).
 */
export const XAI_SERVER_CONTENT_BLOCK_TYPES = [
  "web_search_call",
  "x_search_call",
  "code_interpreter_call",
  "web_search_result",
  "x_search_result",
  "code_interpreter_result",
] as const;

export function isXaiServerContentBlock(block: unknown): boolean {
  if (!block || typeof block !== "object") {
    return false;
  }
  const type = (block as { type?: unknown }).type;
  return (
    typeof type === "string" && (XAI_SERVER_CONTENT_BLOCK_TYPES as readonly string[]).includes(type)
  );
}

export function collectTextContentBlocks(content: unknown): string[] {
  if (!Array.isArray(content)) {
    return [];
  }
  const parts: string[] = [];
  for (const block of content) {
    if (!block || typeof block !== "object") {
      continue;
    }
    const rec = block as { type?: unknown; text?: unknown };
    if (rec.type === "text" && typeof rec.text === "string") {
      parts.push(rec.text);
    }
  }
  return parts;
}
