import { describe, expect, it } from "vitest";
import { parseStoryBody, serializeStoryBody } from "@/lib/story-body";

describe("story body photos", () => {
  it("turns an uploaded photo marker into an image block instead of story text", () => {
    const image = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBD";
    const blocks = parseStoryBody(`First paragraph.\n\n![Story photo](${image})\n\nSecond paragraph.`);

    expect(blocks).toEqual([
      { type: "text", text: "First paragraph." },
      { type: "image", src: image, alt: "Story photo" },
      { type: "text", text: "Second paragraph." },
    ]);
    expect(blocks.some((block) => block.type === "text" && block.text.includes("base64"))).toBe(false);
  });

  it("keeps an added photo between the intended paragraphs when saved", () => {
    const image = "data:image/png;base64,iVBORw0KGgo=";
    const saved = serializeStoryBody([
      { type: "text", text: "Before the photo." },
      { type: "image", src: image, alt: "Children learning" },
      { type: "text", text: "After the photo." },
    ]);

    expect(saved).toBe(`Before the photo.\n\n![Children learning](${image})\n\nAfter the photo.`);
    expect(parseStoryBody(saved)[1]).toEqual({ type: "image", src: image, alt: "Children learning" });
  });

  it("recognises older photos that were inserted beside text without blank lines", () => {
    const blocks = parseStoryBody("Before![Old photo](https://example.org/photo.jpg)After");

    expect(blocks).toEqual([
      { type: "text", text: "Before" },
      { type: "image", src: "https://example.org/photo.jpg", alt: "Old photo" },
      { type: "text", text: "After" },
    ]);
  });
});
