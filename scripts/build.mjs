// site/ 폴더를 그대로 out/으로 복사한다. Cloudflare Pages는 out/을 배포한다.
import { cp, rm } from "node:fs/promises";

const root = new URL("../", import.meta.url);
await rm(new URL("out/", root), { recursive: true, force: true });
await cp(new URL("site/", root), new URL("out/", root), { recursive: true });
console.log("site/ -> out/ 완료");
