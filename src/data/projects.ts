export type AspectRatioKey = "16/10" | "4/5" | "16/9";

export type PlateTheme =
  | "penbridge"
  | "yeobaek"
  | "sem"
  | "chan"
  | "receipt"
  | "bowone"
  | "archive";

export type ProjectGroup = "trilogy" | "craft";

export interface ProjectScreen {
  figure: string;
  title: string;
  caption: string;
  aspect: AspectRatioKey;
  /** 실제 스크린샷 준비 후 `/images/yeobaek-01.png` 형태로 채우면 자동 전환됩니다. */
  imageSrc?: string;
  variant: 1 | 2 | 3;
}

export interface ProjectItem {
  id: string;
  index: string;
  group: ProjectGroup;
  title: string;
  titleEn: string;
  summary: string;
  role: string;
  year: string;
  shipFormat: string;
  aspect: AspectRatioKey;
  plateTheme: PlateTheme;
  coverCaption: string;
  /** 실제 대표 스크린샷 준비 후 `/images/cover-yeobaek.png` 형태로 채우면 자동 전환됩니다. */
  coverImage?: string;
  problem: string;
  contributions: string[];
  screens: ProjectScreen[];
  demoUrl?: string;
  demoLabel: string;
  archiveUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "penbridge",
    index: "01",
    group: "craft",
    title: "PenBridge",
    titleEn: "120Hz Tablet Bridge",
    summary: "아이패드·갤럭시탭을 120Hz 액정 타블렛·서브모니터로 전환",
    role: "기획 · 디자인 · 구현",
    year: "2026",
    shipFormat: "Windows · Android · iPad PWA",
    aspect: "16/10",
    plateTheme: "penbridge",
    coverCaption: "120Hz 저지연 스트리밍 · 필압·틸트 · QR 무설치 연동",
    problem:
      "태블릿을 PC의 액정 타블렛 겸 보조모니터로 쓰기 위해 만든 1.47MB 초경량 브리지입니다. 별도 앱 설치 없이 iPad QR 스캔이나 USB 연결만으로 120Hz 화면과 펜 필압·틸트가 바로 동작합니다.",
    contributions: [
      "120Hz 저지연 화면 전송 및 필압·틸트·멀티터치 제스처 구현",
      "앱 설치 없는 iPad QR 웹 연동 및 Android 3단계 자동 연결",
      "1.47MB Windows 트레이 앱 설계 및 크로스플랫폼 배포",
    ],
    screens: [
      {
        figure: "01",
        title: "120Hz 서브모니터",
        caption: "PC 화면을 태블릿으로 지연 없이 확장",
        aspect: "16/10",
        variant: 1,
      },
      {
        figure: "02",
        title: "필압·틸트 & 제스처",
        caption: "Apple Pencil·S Pen 필압 및 핀치 줌·실행취소",
        aspect: "16/10",
        variant: 2,
      },
      {
        figure: "03",
        title: "QR 무설치 연결",
        caption: "트레이 앱 QR 스캔 한 번으로 즉시 연결",
        aspect: "16/10",
        variant: 3,
      },
    ],
    demoUrl: "https://github.com/Default-Plus/PenBridge",
    demoLabel: "GitHub",
    archiveUrl: "https://default-plus.vercel.app/projects/penbridge",
  },
  {
    id: "yeobaek",
    index: "02",
    group: "trilogy",
    title: "여백",
    titleEn: "Yeobaek",
    summary: "구글 드라이브 기반 개인 메모·캘린더·투두",
    role: "기획 · 디자인 · 구현",
    year: "2026",
    shipFormat: "Web · Win (.exe) · Android (.apk)",
    aspect: "16/10",
    plateTheme: "yeobaek",
    coverCaption: "메모 · 캘린더 · 투두 · 구글 드라이브 동기화",
    problem:
      "앱마다 흩어진 메모·일정·할 일을 하나로 묶었습니다. 회원가입과 구독 없이 오프라인에서 즉시 열리고, 내 구글 드라이브로 동기화됩니다.",
    contributions: [
      "메모·캘린더·할 일 통합 정보 구조 설계",
      "@오늘·@내일 날짜 트리거 및 인라인 체크리스트 UX",
      "구글 드라이브 동기화 및 Web · Windows(.exe) · Android(.apk) 배포",
    ],
    screens: [
      {
        figure: "01",
        title: "노트 & 체크리스트",
        caption: "글쓰기 화면과 인라인 할 일 관리",
        aspect: "16/10",
        variant: 1,
      },
      {
        figure: "02",
        title: "@날짜 감지 & 캘린더",
        caption: "문장 속 날짜 태그 자동 일정 연동",
        aspect: "16/10",
        variant: 2,
      },
      {
        figure: "03",
        title: "멀티 플랫폼 동기화",
        caption: "웹·데스크탑·모바일 간 구글 드라이브 동기화",
        aspect: "16/10",
        variant: 3,
      },
    ],
    demoUrl: "https://yeobaek-theta.vercel.app",
    demoLabel: "Live",
    archiveUrl: "https://default-plus.vercel.app/projects/yeobaek",
  },
  {
    id: "sem",
    index: "03",
    group: "trilogy",
    title: "셈",
    titleEn: "Sem",
    summary: "한 줄 자연어 입력 3초 가계부",
    role: "기획 · 디자인 · 구현",
    year: "2026",
    shipFormat: "Live PWA · Drive Sync",
    aspect: "4/5",
    plateTheme: "sem",
    coverCaption: "‘어제 초밥 1.8만’ 한 줄 자동 분류 & 소비 캘린더",
    problem:
      "날짜와 항목을 일일이 고르는 입력 과정을 줄였습니다. ‘어제 초밥 1.8만’처럼 한 줄만 적으면 자동 분류되어 소비 캘린더에 정리됩니다.",
    contributions: [
      "구어체 한 줄 입력 파서 (구분·금액·날짜·분류 자동 추출)",
      "월간 지출 요약 및 소비 캘린더 UI 설계",
      "로그인 없는 로컬 저장 + 선택형 구글 드라이브 동기화 PWA",
    ],
    screens: [
      {
        figure: "01",
        title: "한 줄 빠른 입력",
        caption: "단축키 `/`로 열어 문장 한 줄로 지출·수입 기록",
        aspect: "16/10",
        variant: 1,
      },
      {
        figure: "02",
        title: "소비 캘린더",
        caption: "일별 흐름·무지출 데이·잔여 예산 요약",
        aspect: "16/10",
        variant: 2,
      },
    ],
    demoUrl: "https://sem-ledger.vercel.app",
    demoLabel: "Live",
    archiveUrl: "https://default-plus.vercel.app/projects/sem-ledger",
  },
  {
    id: "chan",
    index: "04",
    group: "trilogy",
    title: "찬",
    titleEn: "Chan",
    summary: "1인 가구용 한 줄 냉장고·소비기한 관리",
    role: "기획 · 디자인 · 구현",
    year: "2026",
    shipFormat: "Mobile PWA · .ics",
    aspect: "16/9",
    plateTheme: "chan",
    coverCaption: "‘우유 5일’ 한 줄 등록 & 냉장고–장보기 순환",
    problem:
      "냉장고 속 식재료 폐기와 장보기 누락을 줄이기 위한 도구입니다. ‘우유 5일’처럼 한 줄로 등록하고, 다 먹은 재료는 바로 장보기 목록으로 넘깁니다.",
    contributions: [
      "재료명·보관위치·수량·소비기한 한 줄 파싱 설계",
      "소비 처리 → 장보기 → 냉장고 일괄 등록 순환 흐름",
      "임박 재료 캘린더 알림(.ics) 내보내기 및 모바일 PWA",
    ],
    screens: [
      {
        figure: "01",
        title: "임박 재료 보드",
        caption: "냉장·냉동·실온 탭 및 D-3 임박 필터",
        aspect: "16/10",
        variant: 1,
      },
      {
        figure: "02",
        title: "장보기 순환 리스트",
        caption: "소비된 재료 장보기 연동 및 일괄 재등록",
        aspect: "16/10",
        variant: 2,
      },
    ],
    demoUrl: "https://chan-fridge.vercel.app",
    demoLabel: "Live",
    archiveUrl: "https://default-plus.vercel.app/projects/chan-fridge",
  },
  {
    id: "cafe-de-receipt",
    index: "05",
    group: "craft",
    title: "Cafe De Receipt",
    titleEn: "Ambient Focus",
    summary: "카페 사운드 믹서 & 집중 영수증",
    role: "디자인 · 구현",
    year: "2025",
    shipFormat: "Live Web",
    aspect: "4/5",
    plateTheme: "receipt",
    coverCaption: "환경음 믹싱 · 집중 타이머 · 영수증 출력",
    problem:
      "카페 환경음을 직접 섞어 들으며 집중하고, 세션이 끝나면 그 시간을 한 장의 영수증 이미지로 남기는 독립형 웹입니다.",
    contributions: [
      "비·커피머신·공간 소음 조절 인터페이스 디자인",
      "집중 종료 시 영수증 출력 연출 및 문구 구성",
      "별도 로그인·서버 없는 클라이언트 완결형 웹 구현",
    ],
    screens: [
      {
        figure: "01",
        title: "사운드 믹서",
        caption: "여러 카페 환경음 조합 인터페이스",
        aspect: "16/10",
        variant: 1,
      },
      {
        figure: "02",
        title: "집중 타이머",
        caption: "작업 방해를 최소화한 타이머 화면",
        aspect: "16/10",
        variant: 2,
      },
      {
        figure: "03",
        title: "영수증 출력",
        caption: "집중 시간과 짧은 문장을 영수증으로 저장",
        aspect: "4/5",
        variant: 3,
      },
    ],
    demoUrl: "https://cafe-de-receipt.vercel.app",
    demoLabel: "Live",
    archiveUrl: "https://default-plus.vercel.app/projects/cafe-de-receipt",
  },
  {
    id: "bowone-portfolio",
    index: "06",
    group: "craft",
    title: "BOWONE Portfolio",
    titleEn: "Artist Portfolio",
    summary: "3D 아티스트 포트폴리오 리빌딩",
    role: "기획 · 디자인 · 구현",
    year: "2025",
    shipFormat: "Live Site",
    aspect: "16/10",
    plateTheme: "bowone",
    coverCaption: "작품 중심 미니멀 전시 레이아웃 리뉴얼",
    problem:
      "3D 작업물이 기존 틀에 가려지지 않도록 장식을 비우고, 작품의 비율과 탐색 흐름 중심으로 전면 리뉴얼했습니다.",
    contributions: [
      "작품 중심 미니멀 전시 레이아웃 및 색감 조율",
      "목록에서 개별 감상 뷰까지 이어지는 동선 재설계",
      "데스크탑·모바일 비율 유지 반응형 구현 및 배포",
    ],
    screens: [
      {
        figure: "01",
        title: "전시 메인",
        caption: "대표 작업물 중심 진입 화면",
        aspect: "16/10",
        variant: 1,
      },
      {
        figure: "02",
        title: "작품 아카이브",
        caption: "작업 비율에 맞춘 갤러리 그리드",
        aspect: "16/10",
        variant: 2,
      },
      {
        figure: "03",
        title: "개별 작품 뷰",
        caption: "큰 이미지와 짧은 캡션 중심 상세 페이지",
        aspect: "16/10",
        variant: 3,
      },
    ],
    demoUrl: "https://portfolio-bowone.vercel.app",
    demoLabel: "Live",
    archiveUrl: "https://default-plus.vercel.app/projects/bowone-portfolio",
  },
  {
    id: "archive-cat",
    index: "07",
    group: "craft",
    title: "ARCHIVE_CAT",
    titleEn: "Archive Bot",
    summary: "디스코드 대화·자료 검색 AI 봇",
    role: "기획 · 개발",
    year: "2025",
    shipFormat: "Discord Bot",
    aspect: "16/10",
    plateTheme: "archive",
    coverCaption: "채널 기록 맥락 검색 & 원본 출처 제시",
    problem:
      "메신저 채널에 묻힌 링크와 논의를 일상 문장으로 질문해 원래 출처와 함께 다시 찾는 검색 봇입니다.",
    contributions: [
      "별도 분류 없이 대화·링크가 축적되는 아카이빙 흐름 기획",
      "키워드가 정확하지 않아도 맥락으로 찾는 질의응답 설계",
      "원본 메시지 출처를 함께 제시하는 응답 구조 구현",
    ],
    screens: [
      {
        figure: "01",
        title: "맥락 질의응답",
        caption: "질문 기반 과거 기록 요약 및 출처 안내",
        aspect: "16/10",
        variant: 1,
      },
      {
        figure: "02",
        title: "자동 기록 축적",
        caption: "채널 링크·메모 자동 인덱싱 구조",
        aspect: "16/10",
        variant: 2,
      },
    ],
    demoUrl: "https://github.com/Default-Plus/archive-cat-rag",
    demoLabel: "GitHub",
    archiveUrl: "https://default-plus.vercel.app/projects/archive-cat",
  },
];
