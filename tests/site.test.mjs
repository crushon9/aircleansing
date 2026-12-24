import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const out = (path) => new URL(`../out/${path}`, import.meta.url);
const html = await readFile(out("index.html"), "utf8");

test("검색과 공유에 필요한 정보가 있다", () => {
  assert.match(html, /<html lang="ko">/);
  assert.match(html, /<title>르셀라 Lecella \| 에어클렌징 비타 피톤치드 탈취제 500ml<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/lecella\.co\.kr\/">/);
  assert.match(html, /og:image" content="https:\/\/lecella\.co\.kr\/images\/og\.jpg"/);
});

test("제품 신고번호, 사업자 정보, 구매 링크가 있다", () => {
  for (const text of ["GB26-13-0018", "164-87-03471", "제2026-경기파주-2694호", "1666-8258"]) assert.ok(html.includes(text), text);
  const buttons = html.match(/<a class="btn" href="[^"]+"/g);
  assert.equal(buttons.length, 3);
  for (const button of buttons) assert.ok(button.includes("https://www.coupang.com/vp/products/9743934178"), button);
});

test("페이지 안 링크와 파일이 모두 있다", async () => {
  for (const [, id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes(`id="${id}"`), `#${id}`);
  const files = [...html.matchAll(/(?:src|srcset|poster|href)="((?:images\/|favicon)[^"$]+)"/g)].map((m) => m[1]);
  assert.equal(files.filter((f) => f.startsWith("images/use-")).length, 5);
  await Promise.all([...files, "images/og.jpg", "404.html", "robots.txt", "sitemap.xml"].map((f) => access(out(f))));
});

test("보안 헤더를 유지한다", async () => {
  const headers = await readFile(out("_headers"), "utf8");
  assert.match(headers, /X-Content-Type-Options:\s*nosniff/i);
  assert.match(headers, /X-Frame-Options:\s*DENY/i);
  assert.match(headers, /frame-ancestors\s+'none'/i);
});

test("문의 양식에 접수 키와 개인정보 안내가 있다", async () => {
  assert.match(html, /name="access_key" value="[0-9a-f-]{36}"/);
  await access(out("privacy.html"));
});
