import { CreationList } from "@/components/inside/CreationList";
import { Empty, Page } from "@/components/inside/Page";
import { creations } from "@/content/creations";
import { headings } from "@/content/inside-labels";
import { pageMeta } from "@/lib/meta";

const heading = headings.creations;
export const metadata = pageMeta(heading.label, "/creations", heading.summary);

export default function CreationsPage() {
  return (
    <Page heading={heading} variant="creation-page">
      {creations.length ? <CreationList /> : <Empty />}
    </Page>
  );
}
