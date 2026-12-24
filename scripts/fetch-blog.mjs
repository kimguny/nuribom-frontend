// 네이버 블로그(nuribom4242)의 공개 글을 전부 받아 .blog-cache/ 에 텍스트로 저장한다.
// 사용: node scripts/fetch-blog.mjs   (의존성 없음, Node 18+)
// 결과:
//   .blog-cache/index.json        글 목록 [{ logNo, categoryNo, categoryName, title, date, url, file, chars, images }]
//   .blog-cache/posts/<logNo>.txt 본문 텍스트 (첫 줄: 제목 / 날짜 / 카테고리)
// 글자 없이 사진만 있는 글은 chars 가 작고 images 가 크다 — 사진 속 글자는 읽지 못한다.
import { mkdir, writeFile } from "node:fs/promises";

const BLOG_ID = "nuribom4242";
const OUT = new URL("../.blog-cache/", import.meta.url);
const HEADERS = {
  "User-Agent": "Mozilla/5.0",
  Referer: `https://m.blog.naver.com/${BLOG_ID}`,
};

async function getJson(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function listPosts() {
  const cats = await getJson(`https://m.blog.naver.com/api/blogs/${BLOG_ID}/category-list`);
  const catName = Object.fromEntries(
    cats.result.mylogCategoryList.map((c) => [c.categoryNo, c.categoryName])
  );
  const items = [];
  for (let page = 1; ; page++) {
    const data = await getJson(
      `https://m.blog.naver.com/api/blogs/${BLOG_ID}/post-list?categoryNo=0&itemCount=30&page=${page}`
    );
    const pageItems = data.result.items ?? [];
    if (pageItems.length === 0) break;
    items.push(...pageItems);
  }
  return items.map((it) => ({
    logNo: String(it.logNo),
    categoryNo: it.categoryNo,
    categoryName: catName[it.categoryNo] ?? "",
    title: it.titleWithInspectMessage ?? it.title,
    date: new Date(it.addDate).toISOString().slice(0, 10),
    url: `https://blog.naver.com/${BLOG_ID}/${it.logNo}`,
  }));
}

// 스마트에디터 본문(se-main-container)만 남기고 태그를 걷어 낸다.
function extractText(html) {
  const start = html.indexOf("se-main-container");
  let body = start >= 0 ? html.slice(start) : html;
  const end = body.indexOf("post_footer_contents");
  if (end > 0) body = body.slice(0, end);
  const images = (body.match(/class="se-image/g) ?? []).length;
  const text = body
    .replace(/^[^>]*>/, "")
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "")
    .replace(/<(br|\/p|\/div|\/li)[^>]*>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
    .replace(/[ \t\u200b\u00a0]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
  return { text, images };
}

async function main() {
  await mkdir(new URL("posts/", OUT), { recursive: true });
  const posts = await listPosts();
  for (const post of posts) {
    const res = await fetch(
      `https://blog.naver.com/PostView.naver?blogId=${BLOG_ID}&logNo=${post.logNo}&redirect=Dlog&widgetTypeCall=true&directAccess=false`,
      { headers: HEADERS }
    );
    const { text, images } = extractText(await res.text());
    post.file = `posts/${post.logNo}.txt`;
    post.chars = text.length;
    post.images = images;
    await writeFile(
      new URL(post.file, OUT),
      `${post.title}\n${post.date} / ${post.categoryName} / ${post.url}\n\n${text}\n`
    );
  }
  await writeFile(new URL("index.json", OUT), JSON.stringify(posts, null, 2));
  const imageOnly = posts.filter((p) => p.chars < 200).length;
  console.log(`✓ ${posts.length}개 글 저장 (.blog-cache/) — 글자 거의 없는 사진 위주 글 ${imageOnly}개`);
}

main().catch((err) => {
  console.error("✗", err.message);
  process.exit(1);
});
