import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";
import { PAGE_SEO } from "@/lib/seo";

export const dynamic = "force-static";

// lastmod 는 빌드 시각이 아니라 실제 내용을 고친 날짜로 적는다. 페이지 내용을 바꾸면 함께 갱신한다.
const LAST_MODIFIED = new Date("2026-12-25");

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGE_SEO).map(({ path }) => ({
    url: path === "/" ? SITE.url : `${SITE.url}${path}`,
    lastModified: LAST_MODIFIED,
  }));
}
