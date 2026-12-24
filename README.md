# 르셀라 홈페이지

https://lecella.co.kr 에 배포하는 한 페이지짜리 정적 사이트다. 프레임워크와 외부 패키지를 쓰지 않는다.

## 구조

- `public/index.html`: 페이지 전체(문구, 스타일, 스크립트)
- `public/images/`: 이미지와 첫 화면 영상
- `public/404.html`, `robots.txt`, `sitemap.xml`, `_headers`(보안 헤더)
- `app/`, `next.config.mjs`: Cloudflare가 `next build`로 `out/`을 만들 때 필요한 최소 파일(화면은 `public/index.html`)
- `tests/`: 빌드 결과 검사

## 실행과 검사

Node.js 22.13 이상이 필요하다.

```bash
npm run dev    # http://127.0.0.1:3000
npm run lint
npm test       # 빌드한 뒤 out/ 검사
```

## 배포

`main`에 푸시하면 Cloudflare Pages(프로젝트 `aircleansing`)가 `next build`를 실행하고 `out/`을 배포한다. `main` 푸시는 운영 배포이므로 승인을 받고 한다.

이전 Next.js 사이트는 커밋 `89c9ef6`에 있다.

수정 기준은 [docs/LANDING_PAGE_SPEC.md](docs/LANDING_PAGE_SPEC.md), 검사 절차는 [docs/AGENT_HARNESS.md](docs/AGENT_HARNESS.md)를 본다.
