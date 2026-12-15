export type StoryBodyBlock =
  | { type: "text"; text: string }
  | { type: "image"; src: string; alt: string };

const STORY_IMAGE_PATTERN = /!\[([^\]\n]*)\]\((data:image\/[^\s)]+|https?:\/\/[^\s)]+|\/[^\s)]+)\)/g;

function appendTextBlocks(blocks: StoryBodyBlock[], text: string) {
  for (const paragraph of text.split(/\n{2,}/)) {
    const value = paragraph.trim();
    if (value) blocks.push({ type: "text", text: value });
  }
}

export function parseStoryBody(value: string): StoryBodyBlock[] {
  const blocks: StoryBodyBlock[] = [];
  let cursor = 0;

  for (const match of value.matchAll(STORY_IMAGE_PATTERN)) {
    const index = match.index ?? cursor;
    const src = match[2];
    appendTextBlocks(blocks, value.slice(cursor, index));
    if (src) blocks.push({ type: "image", src, alt: match[1] || "" });
    cursor = index + match[0].length;
  }

  appendTextBlocks(blocks, value.slice(cursor));
  return blocks;
}

export function serializeStoryBody(blocks: StoryBodyBlock[]): string {
  return blocks
    .map((block) => {
      if (block.type === "text") return block.text.trim();
      const alt = block.alt.replace(/[[\]\n\r]/g, " ").trim() || "Story photo";
      return `![${alt}](${block.src})`;
    })
    .filter(Boolean)
    .join("\n\n");
}
