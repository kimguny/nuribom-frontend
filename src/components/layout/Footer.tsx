import Link from "next/link";
import { NAV_ITEMS } from "@/constants/nav";
import { SITE } from "@/constants/site";

// 메뉴가 닫혀 있어도 모든 페이지 링크가 HTML 에 남도록 푸터에 전체 링크를 둔다.
const FOOTER_LINKS = NAV_ITEMS.flatMap((item) =>
  "children" in item && item.children ? item.children : [item]
);

export default function Footer() {
  return (
    <footer className="bg-[#5a7a48] text-[#e8f5ee] py-10 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <nav aria-label="사이트 전체 메뉴" className="mb-6">
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-[#e8f5ee]/80">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={SITE.blog} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                네이버 블로그
              </a>
            </li>
          </ul>
        </nav>
        <p className="font-bold text-lg mb-1">{SITE.name}</p>
        <p className="text-sm text-[#8ec4aa]">
          경기도 군포시 당동 971-2번지 4층 | {SITE.phone}
        </p>
        <p className="text-xs text-[#6a9e88] mt-4">
          © 2016–{new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
