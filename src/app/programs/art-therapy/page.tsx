import { PROGRAMS } from "@/constants/programs";
import ProgramDetailPage from "@/components/pages/ProgramDetailPage";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(PAGE_SEO["art-therapy"]);

export default function Page() {
  const program = PROGRAMS.find((p) => p.slug === "art-therapy")!;
  return <ProgramDetailPage program={program} />;
}
