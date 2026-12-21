import { Page, Empty } from "@/components/inside/Page";
import { Credentials } from "@/components/inside/Credentials";
import { certifications } from "@/content/certifications";
import { headings } from "@/content/inside-labels";
import { pageMeta } from "@/lib/meta";

const heading = headings.certifications;
export const metadata = pageMeta(heading.label, "/certifications", heading.summary);

export default function EducationAndCredentialsPage() {
  return (
    <Page
      variant="credentials"
      heading={{ ...heading, summary: certifications.length ? heading.summary : "" }}
    >
      {certifications.length ? <Credentials records={certifications} /> : <Empty />}
    </Page>
  );
}
