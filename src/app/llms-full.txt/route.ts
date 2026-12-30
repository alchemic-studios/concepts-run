import { glossaryText } from "@concepts-run/kit";
import { buildLlmsFullTxt } from "@concepts-run/kit/agent";
import { getPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const EMPTY_RESOURCES = { title: "Resources", description: "", categories: [] };

export function GET() {
  const body = buildLlmsFullTxt("hub", SITE_URL, getPosts(), EMPTY_RESOURCES);
  return new Response(body + "\n\n" + glossaryText("hub") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
