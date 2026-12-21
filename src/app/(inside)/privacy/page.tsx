import { Chapters, Page } from "@/components/inside/Page";
import { headings, privacy } from "@/content/inside-labels";
import { pageMeta } from "@/lib/meta";

const heading = headings.privacy;
export const metadata = pageMeta(heading.label, "/privacy");

export default function PrivacyPage() {
  return (
    <Page heading={heading} variant="privacy-page">
      <Chapters items={privacy} />
    </Page>
  );
}
