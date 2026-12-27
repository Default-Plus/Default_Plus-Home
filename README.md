<p align="center">
  <img src="public/og-image-v2.png" alt="Default_Plus Portfolio" width="100%" />
</p>

# Default_Plus — Home

**Default_Plus** 메인 포트폴리오 웹사이트입니다.  
개발자용 기술 아카이브([default-plus.vercel.app](https://default-plus.vercel.app/))와 분리해, 첫 화면의 시각적 인상과 작업물 중심의 간결한 탐색에 집중했습니다.

- **Live:** https://default-plus-home.vercel.app/
- **Technical Archive:** https://default-plus.vercel.app/

---

## 주요 특징

- **100dvh 4코너 공간 프레임:** `Home` · `Works` · `About` · `Contact` 전환 구조, `#works/<slug>` 개별 프로젝트 딥링크, 데스크탑 휠 및 `Esc` 단축키 지원.
- **Native WebGL1 GLSL 3D 옵시디언 프리즘:** 별도 3D 라이브러리 없이 커스텀 레이마칭 셰이더로 구현. 관성 있는 클릭·터치 드래그 회전, 백그라운드/일시정지 시 GPU 절전, WebGL 미지원 폴백 포함.
- **통일된 스튜디오 쇼케이스 & 케이스 스터디 모달:** 7개 프로젝트(`PenBridge`, `여백`, `셈`, `찬`, `Cafe De Receipt`, `BOWONE Portfolio`, `ARCHIVE_CAT`)의 `16:10` WebP 스튜디오 이미지, 연속 스크롤 모달, 클릭 라이트박스 확대 지원.

---

## 기술 스택

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion
- **3D Visual:** Native WebGL1 + GLSL Raymarching (`ObsidianPrismCanvas.tsx`)
- **Deploy:** Vercel

---

## 로컬 실행

```bash
npm install
npm run dev
```

## 콘텐츠 관리

- **연락처 · 소개:** [`src/data/site.ts`](src/data/site.ts)
- **프로젝트 목록 · 스크린샷:** [`src/data/projects.ts`](src/data/projects.ts) · `public/images/*.webp`
