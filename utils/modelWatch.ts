import type { PostMeta } from "@/utils/posts";

// A Model Watch entry has a title starting "Model Watch" or carries the "Model Watch" tag.
export const isModelWatch = (p: PostMeta) =>
  /^model watch\b/i.test(p.title) || p.tags.some((t) => t.toLowerCase() === "model watch");
