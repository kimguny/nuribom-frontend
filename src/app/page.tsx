import Hero from "@/components/sections/Hero";
import HomeIntro from "@/components/sections/HomeIntro";
import HomePrograms from "@/components/sections/HomePrograms";
import HomeTour from "@/components/sections/HomeTour";
import Contact from "@/components/sections/Contact";
import { preload } from "react-dom";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(PAGE_SEO["home"]);

export default function Home() {
  // 첫 화면 영상의 첫 장면 사진을 가장 먼저 받도록 한다 (LCP)
  preload("/images/shared/hero-poster.jpg", { as: "image", fetchPriority: "high" });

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
