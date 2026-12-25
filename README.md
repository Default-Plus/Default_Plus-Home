# default-plus-home

**Default_Plus** 메인 포트폴리오 (`100dvh` 4코너 공간 프레임 + 실시간 WebGL GLSL 3D 옵시디언 유리 프리즘).  
개발자용 기술 아카이브(`https://default-plus.vercel.app/`)는 별도로 유지하며, 이 사이트는 첫인상과 작업물 전시 중심으로 구성했습니다.

## 실행 방법

```bash
npm install
npm run dev
```

## 콘텐츠 교체 가이드

1. **연락처 수정**: `src/data/site.ts`에서 이메일(`default_plus@naver.com`), GitHub, Discord 정보 관리
2. **실제 스크린샷 적용**: `public/images/`에 이미지를 추가하고 `src/data/projects.ts`의 `coverImage` 및 `screens[].imageSrc` 경로를 채우면 프리뷰 도판에서 실제 이미지(`next/image`)로 자동 전환됩니다.
