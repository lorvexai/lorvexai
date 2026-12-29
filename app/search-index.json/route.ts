import { buildSearchIndex } from "@/utils/search";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex());
}
