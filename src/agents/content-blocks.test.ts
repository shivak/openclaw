import { describe, expect, it } from "vitest";
import { collectTextContentBlocks, isXaiServerContentBlock } from "./content-blocks.js";

describe("isXaiServerContentBlock", () => {
  it("returns true for xAI server tool call and result types", () => {
    expect(isXaiServerContentBlock({ type: "web_search_call" })).toBe(true);
    expect(isXaiServerContentBlock({ type: "web_search_result" })).toBe(true);
    expect(isXaiServerContentBlock({ type: "x_search_call" })).toBe(true);
    expect(isXaiServerContentBlock({ type: "x_search_result" })).toBe(true);
    expect(isXaiServerContentBlock({ type: "code_interpreter_call" })).toBe(true);
    expect(isXaiServerContentBlock({ type: "code_interpreter_result" })).toBe(true);
  });

  it("returns false for text, toolCall, and invalid blocks", () => {
    expect(isXaiServerContentBlock({ type: "text", text: "hi" })).toBe(false);
    expect(isXaiServerContentBlock({ type: "toolCall", id: "1", name: "read" })).toBe(false);
    expect(isXaiServerContentBlock(null)).toBe(false);
    expect(isXaiServerContentBlock({})).toBe(false);
  });
});

describe("collectTextContentBlocks", () => {
  it("collects text content blocks in order", () => {
    const blocks = [
      { type: "text", text: "first" },
      { type: "image", data: "abc" },
      { type: "text", text: "second" },
    ];

    expect(collectTextContentBlocks(blocks)).toEqual(["first", "second"]);
  });

  it("ignores invalid entries and non-arrays", () => {
    expect(collectTextContentBlocks(null)).toEqual([]);
    expect(collectTextContentBlocks([{ type: "text", text: 1 }, undefined, "x"])).toEqual([]);
  });
});
