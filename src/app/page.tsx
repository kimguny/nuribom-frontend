import Hero from "@/components/sections/Hero";
import HomeIntro from "@/components/sections/HomeIntro";
import HomePrograms from "@/components/sections/HomePrograms";
import HomeTour from "@/components/sections/HomeTour";
import Contact from "@/components/sections/Contact";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(PAGE_SEO["home"]);

export default function Home() {
  return (
    <main>
      <Hero />
      <HomeIntro />
      <HomePrograms />
      <HomeTour />
      <Contact />
    </main>
  );
}
