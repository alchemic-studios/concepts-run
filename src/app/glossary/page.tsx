import { getGlossary } from "@concepts-run/kit";
import { GlossaryView } from "@concepts-run/kit/ui";

export const metadata = {
  title: "Glossary",
  description: "Look up terms across robotics, AI and agentic systems.",
};

export default function GlossaryPage() {
  return (
    <GlossaryView
      entries={getGlossary("hub")}
      description={metadata.description}
    />
  );
}
