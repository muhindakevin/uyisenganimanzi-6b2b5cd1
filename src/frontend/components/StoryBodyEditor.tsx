import { useEffect, useRef, useState } from "react";
import { ImagePlus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { parseStoryBody, serializeStoryBody, type StoryBodyBlock } from "@/lib/story-body";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import { Label } from "@/frontend/components/ui/label";
import { Textarea } from "@/frontend/components/ui/textarea";

type StoryBodyEditorProps = {
  value: string;
  onChange: (value: string) => void;
  onImageFile: (file: File) => Promise<string>;
};

export function StoryBodyEditor({ value, onChange, onImageFile }: StoryBodyEditorProps) {
  const [blocks, setBlocks] = useState<StoryBodyBlock[]>(() => {
    const parsed = parseStoryBody(value);
    return parsed.length ? parsed : [{ type: "text", text: "" }];
  });
  const [uploading, setUploading] = useState(false);
  const blocksRef = useRef(blocks);
  const lastValue = useRef(value);
  const insertionPoint = useRef(0);
  const addPhotoInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (value === lastValue.current) return;
    const parsed = parseStoryBody(value);
    const next = parsed.length ? parsed : [{ type: "text" as const, text: "" }];
    lastValue.current = value;
    blocksRef.current = next;
    setBlocks(next);
  }, [value]);

  function commit(next: StoryBodyBlock[]) {
    const serialized = serializeStoryBody(next);
    blocksRef.current = next;
    lastValue.current = serialized;
    setBlocks(next);
    onChange(serialized);
  }

  function updateText(index: number, text: string) {
    const next = [...blocksRef.current];
    next[index] = { type: "text", text };
    commit(next);
  }

  function updateAlt(index: number, alt: string) {
    const current = blocksRef.current[index];
    if (current?.type !== "image") return;
    const next = [...blocksRef.current];
    next[index] = { ...current, alt };
    commit(next);
  }

  function addParagraph(index: number) {
    const next = [...blocksRef.current];
    next.splice(index, 0, { type: "text", text: "" });
    commit(next);
  }

  function removePhoto(index: number) {
    commit(blocksRef.current.filter((_, blockIndex) => blockIndex !== index));
  }

  async function addPhoto(file: File) {
    setUploading(true);
    try {
      const src = await onImageFile(file);
      const next = [...blocksRef.current];
      next.splice(insertionPoint.current, 0, { type: "image", src, alt: "" });
      commit(next);
      toast.success("Photo added to the story");
    } catch {
      toast.error("Unable to add this photo. Please try another image.");
    } finally {
      setUploading(false);
    }
  }

  async function replacePhoto(index: number, file: File) {
    setUploading(true);
    try {
      const src = await onImageFile(file);
      const current = blocksRef.current[index];
      if (current?.type !== "image") return;
      const next = [...blocksRef.current];
      next[index] = { ...current, src };
      commit(next);
      toast.success("Story photo replaced");
    } catch {
      toast.error("Unable to replace this photo. Please try another image.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <Label>Full story body</Label>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          Write your story below. Photos appear as pictures here, in the same order visitors will see them—no photo codes.
        </p>
      </div>

      <input
        ref={addPhotoInput}
        type="file"
        accept="image/*"
        className="hidden"
        aria-label="Choose a photo to add to the story"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void addPhoto(file);
          event.target.value = "";
        }}
      />

      {blocks.map((block, index) => (
        <div key={`${block.type}-${index}`} className="space-y-3">
          {block.type === "text" ? (
            <div>
              <Label htmlFor={`story-paragraph-${index}`}>
                Story paragraph {blocks.slice(0, index + 1).filter((item) => item.type === "text").length}
              </Label>
              <Textarea
                id={`story-paragraph-${index}`}
                rows={Math.max(4, Math.min(12, block.text.split("\n").length + 2))}
                value={block.text}
                onChange={(event) => updateText(index, event.target.value)}
                placeholder="Write a paragraph of the story…"
                className="mt-2"
              />
            </div>
          ) : (
            <figure aria-label={block.alt || "Story photo preview"} className="overflow-hidden rounded-xl border border-border bg-muted/30">
              <img src={block.src} alt={block.alt || "Story photo preview"} className="max-h-96 w-full object-contain" />
              <figcaption className="space-y-3 border-t border-border bg-card p-4">
                <div>
                  <Label htmlFor={`story-photo-description-${index}`}>Photo description (optional)</Label>
                  <Input
                    id={`story-photo-description-${index}`}
                    value={block.alt}
                    onChange={(event) => updateAlt(index, event.target.value)}
                    placeholder="Describe this photo"
                    className="mt-2"
                  />
                </div>
                <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                  <div className="min-w-0">
                    <Label htmlFor={`replace-story-photo-${index}`}>Replace photo</Label>
                    <Input
                      id={`replace-story-photo-${index}`}
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      className="mt-2"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) void replacePhoto(index, file);
                        event.target.value = "";
                      }}
                    />
                  </div>
                  <Button type="button" variant="outline" disabled={uploading} onClick={() => removePhoto(index)}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Remove photo
                  </Button>
                </div>
              </figcaption>
            </figure>
          )}

          <div className="flex flex-wrap justify-center gap-2 border-y border-border/70 py-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={uploading}
              onClick={() => {
                insertionPoint.current = index + 1;
                addPhotoInput.current?.click();
              }}
            >
              <ImagePlus className="mr-2 h-4 w-4" />
              {uploading ? "Adding photo…" : "Add photo here"}
            </Button>
            <Button type="button" variant="ghost" size="sm" disabled={uploading} onClick={() => addParagraph(index + 1)}>
              <Plus className="mr-2 h-4 w-4" />
              Add paragraph here
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
