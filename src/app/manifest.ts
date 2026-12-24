import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

export const dynamic = "force-static";

// 휴대폰에서 "홈 화면에 추가" 할 때 쓰는 이름·아이콘·색
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "누리봄",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#6b9e5a",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
