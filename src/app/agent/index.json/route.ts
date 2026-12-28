import { buildAgentSiteIndex } from "@concepts-run/kit/agent";
import { getPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const EMPTY_RESOURCES = { title: "Resources", description: "", categories: [] };

export function GET() {
  const payload = buildAgentSiteIndex(
    "hub",
    SITE_URL,
    getPosts(),
    EMPTY_RESOURCES
  );
  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
