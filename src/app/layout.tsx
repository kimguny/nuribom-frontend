import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/constants/site";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const viewport: Viewport = {
  themeColor: "#6b9e5a",
};

export const metadata: Metadata = {
  ...pageMetadata(PAGE_SEO.home),
  metadataBase: new URL(SITE.url),
  // 파비콘은 src/app/icon.svg(탭) · apple-icon.png(아이폰 홈 화면) 파일로 자동 연결된다.
  // 검색엔진 소유확인 태그 — 지우면 서치콘솔·서치어드바이저 소유권이 풀린다.
  verification: {
    google: "qgLWwQYhZThHCGRibTYVHySJLNeoIWl8Ti0vHJmxaKM",
    other: { "naver-site-verification": "f71b0bd3da066f381a9cdc95cfda0c2b3b91561f" },
  },
};

// 화면(오시는 길·푸터)에 적힌 사실과 같은 값만 넣는다. 일요일·공휴일 운영은 확인 전이라 뺐다.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}${SITE.logo}`,
  image: `${SITE.url}/images/tour/01.jpeg`,
  telephone: "+82-31-454-9999",
  foundingDate: SITE.foundingDate,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    addressCountry: "KR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: SITE.areaServed,
  // 플레이스·구글 비즈니스 프로필·카카오톡 채널 등록 후 주소를 추가한다.
  sameAs: [SITE.blog],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: "ko-KR",
  publisher: { "@id": `${SITE.url}/#business` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        {/* 한글 글꼴 2MB 통째 대신 화면에 쓰인 글자 묶음만 받는 dynamic-subset 판 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([localBusinessJsonLd, websiteJsonLd]) }}
        />
        <Header />
        <div className="flex flex-col min-h-screen">
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
