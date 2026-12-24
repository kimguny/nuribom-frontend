# 누리봄 아동청소년발달연구소 홈페이지

Next.js 16(App Router) + Tailwind v4, `output: "export"` 정적 사이트. 대표 주소 **https://nuribom.net** (www 도 같은 화면, 서로 넘기지 않음 — 사업주 결정 2026-12-20).

- 개발: `pnpm dev` / 빌드 확인: `pnpm lint && pnpm build` (결과 `out/`)
- 화면 문구·데이터는 컴포넌트가 아니라 아래 파일에 모여 있다.

| 내용 | 파일 |
|---|---|
| 센터 기본 정보(상호·주소·전화·블로그) — 화면·구조화 데이터 공용 | `src/constants/site.ts` |
| 페이지별 검색 제목·설명·OG, 사이트맵 목록 | `src/lib/seo.ts` (`PAGE_SEO`) |
| 사이트맵 수정일 | `src/app/sitemap.ts` (`LAST_MODIFIED`) |
| 치료진 | `src/constants/therapists.ts` |
| 치료 프로그램 | `src/constants/programs.ts`, 관련 링크는 `src/components/pages/ProgramDetailPage.tsx` (`RELATED_LINKS`) |
| 검사 프로그램 | `src/components/pages/AssessmentPage.tsx` |
| 바우처 3종 | `src/components/pages/{Child,Family,Vision}VoucherPage.tsx` |
| 운영시간 | `src/components/sections/Contact.tsx`, `src/components/pages/DirectionsPage.tsx` (주차 문구는 `site.ts`) |
| 메뉴 | `src/constants/nav.ts` |

## "네이버 블로그 보고 홈페이지 업데이트해 줘" 요청을 받으면

센터는 네이버 블로그(https://blog.naver.com/nuribom4242)를 주로 관리한다. 블로그를 읽어 홈페이지를 맞추는 순서:

1. `node scripts/fetch-blog.mjs` — 공개 글 전체를 `.blog-cache/`(git 제외)에 받는다. `index.json` 에 목록, `posts/<logNo>.txt` 에 본문.
   - 글 날짜는 **처음 올린 날**이다. 네이버는 수정일을 공개하지 않으므로 받은 시점의 본문이 최신이다.
   - `chars` 가 작고 `images` 가 큰 글은 내용이 사진 안에 있다. 필요하면 사진을 직접 열어 본다.
2. 블로그 카테고리 → 홈페이지 대응
   - 놀이·언어·미술·인지치료 카테고리의 "선생님을 소개합니다" 글 → `therapists.ts`
   - ♣누리봄프로그램안내(검사·프로그램 소개) → `AssessmentPage.tsx`, `programs.ts`
   - ♣누리봄소식의 "지역사회서비스 이용자 모집" 글(연 2회, 1월·6월경) → 바우처 페이지의 연도·신청기간·비용표
   - 누리봄소개(협약·연혁) → `AboutPage.tsx`
   - 글 끝 서명의 주소 → `site.ts`
   - 휴무·이벤트 공지는 홈페이지에 옮기지 않는다(지난 공지가 남기 쉬움).
3. 홈페이지와 다른 점을 표로 정리해 **먼저 보여 주고**, 확인받은 것만 고친다.
4. 고친 뒤 `pnpm lint && pnpm build`, 바뀐 페이지가 있으면 `sitemap.ts` 의 `LAST_MODIFIED` 를 오늘로.

### 블로그를 그대로 믿으면 안 되는 것
- **치료진 명단**: 블로그 소개 글이 실제와 다를 때가 있다(2026-12 기준: 김미라 선생님은 퇴사했지만 블로그에 남아 있고, 엄혜린·노현영·이은솔 선생님은 근무 중이지만 소개 글에 없다). 사람을 넣거나 뺄 때는 반드시 센터에 확인한다.
- **주차**: 블로그 문구를 따른다(사업주 결정 2026-12-25). 값은 `site.ts` 의 `parking`.
- **운영시간**: 블로그에 없다. 센터 확인 없이 바꾸지 않는다.
- **바우처 금액**: 해마다·지자체마다 바뀐다. 그해 군포시 공고 글의 숫자만 쓰고, 연도를 함께 적는다.

### 쓰는 원칙 (AEO·SEO 보고서, 2026-12)
- 블로그 글을 통째로 복사하지 않는다. 홈페이지에는 사실(자격·대상·절차·금액)을 정리해 넣고, 길게 설명한 글은 블로그 링크로 보낸다.
- 같은 것은 같은 이름으로(예: 주소는 `site.ts` 값만 쓴다). 효과 보장 표현("완치", "100%")은 쓰지 않는다.
- 아이를 알아볼 수 있는 정보·사진은 넣지 않는다.

## 지우면 안 되는 것
- `src/app/layout.tsx` 의 `verification`(구글 서치콘솔·네이버 서치어드바이저 소유확인). 지우면 소유권이 풀린다.
- `src/app/robots.ts`, `src/app/sitemap.ts` — 두 검색엔진에 제출돼 있다.

## 이미지·영상
- 정적 내보내기라 이미지 최적화 서버가 없다. 올리기 전에 줄인다: 사진은 가로 1200~1920px, JPEG 품질 60~72 (`sips -Z 1200 -s formatOptions 62 in.jpg --out out.jpg`).
- 첫 화면 영상은 `public/videos/hero.mp4`(1080p)·`hero-720.mp4`(모바일)와 첫 장면 사진 `public/images/shared/hero-poster.jpg`. 영상을 바꾸면 세 개를 함께 만든다:
  `ffmpeg -i src.mp4 -an -vf scale=1920:-2 -c:v libx264 -crf 26 -pix_fmt yuv420p -movflags +faststart hero.mp4`

## 배포
- main 에 push 해도 사이트는 바뀌지 않는다. 배포 방법은 `CLAUDE.local.md`(이 컴퓨터에만 있음, git 제외)를 본다. 배포는 사업주 승인 뒤에만.
