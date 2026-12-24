import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

// 정적 내보내기(output: "export")에서 out/robots.txt 로 만들어지도록 한다.
export const dynamic = "force-static";

// 검색·AI 답변 크롤러(Googlebot, Yeti, Bingbot, OAI-SearchBot 등)를 막지 않는다.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
