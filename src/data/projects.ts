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
  imageSrc: string;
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
  coverImage: string;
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
    coverImage: "/images/penbridge-01.webp",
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
        title: "PC ↔ 태블릿 120Hz 액정 타블렛 연동",
        caption: "Windows 확장 화면을 태블릿으로 실시간 전송하고 스타일러스 필압·호버를 1:1 반영",
        aspect: "16/10",
        imageSrc: "/images/penbridge-01.webp",
        variant: 1,
      },
      {
        figure: "02",
        title: "태블릿 플로팅 HUD & 1.47MB 트레이 호스트",
        caption: "120fps 상태·모니터 전환·제스처 HUD와 Windows 트레이 설정 UI",
        aspect: "16/10",
        imageSrc: "/images/penbridge-02.webp",
        variant: 2,
      },
      {
        figure: "03",
        title: "iPad · 브라우저 무설치 QR 연결",
        caption: "별도 앱 설치 없이 내장 오프라인 QR 스캔만으로 Safari 120Hz 즉시 연결",
        aspect: "16/10",
        imageSrc: "/images/penbridge-03.webp",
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
    coverImage: "/images/yeobaek-02.webp",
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
        title: "캘린더 & 연동 기록",
        caption: "날짜별 기록과 일정을 한눈에 모아 보는 라이트 페이퍼 월간 뷰",
        aspect: "16/10",
        imageSrc: "/images/yeobaek-02.webp",
        variant: 1,
      },
      {
        figure: "02",
        title: "방해 없는 글쓰기 에디터",
        caption: "하얀 여백 위 인라인 체크리스트와 @날짜 트리거 기록 화면",
        aspect: "16/10",
        imageSrc: "/images/yeobaek-01.webp",
        variant: 2,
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
    summary: "한 줄 자연어 입력 · 달력 중심 3초 가계부",
    role: "기획 · 디자인 · 구현",
    year: "2026",
    shipFormat: "Live PWA · Drive Sync",
    aspect: "16/10",
    plateTheme: "sem",
    coverCaption: "‘어제 초밥 1.8만’ 3초 자동 분류 · 달력 메인 · 4종 색감 · 월간 PDF",
    coverImage: "/images/sem-01.webp",
    problem:
      "날짜와 항목을 일일이 고르는 입력 마찰을 줄였습니다. ‘어제 초밥 1.8만’처럼 한 줄만 적으면 자동 분류되어 달력 메인 화면과 월간 재무 리포트(A4 PDF · PNG)까지 정리됩니다.",
    contributions: [
      "0ms 구어체 한 줄 입력 파서, 모바일 하단 엄지 독 및 고정비·구독 자동 반복",
      "달력 메인 2단 레이아웃, 4종 솔리드 매트 색감 프리셋 및 4종 월간 리포트(A4 PDF·PNG·CSV·MD)",
      "로컬 IndexedDB 저장 + Google Drive Refresh Token 무중단 자동 동기화 네이티브 PWA",
    ],
    screens: [
      {
        figure: "01",
        title: "달력 메인 & 1+3 요약 벤토",
        caption: "카테고리 스펙트럼 요약, 7열 무잘림 소비 캘린더와 선택일 내역·월간 분석 전환",
        aspect: "16/10",
        imageSrc: "/images/sem-01.webp",
        variant: 1,
      },
      {
        figure: "02",
        title: "소비 캘린더 & 월간 재무 리포트",
        caption: "4종 솔리드 매트 색감 프리셋과 시간순 거래 내역·벡터 차트가 담긴 A4 PDF 리포트",
        aspect: "16/10",
        imageSrc: "/images/sem-02.webp",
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
    aspect: "16/10",
    plateTheme: "chan",
    coverCaption: "‘우유 5일’ 한 줄 등록 & 냉장고–장보기 순환",
    coverImage: "/images/chan-01.webp",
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
        title: "냉장고 & 장보기 연동",
        caption: "소비기한 임박순 식재료 목록과 장보기 체크리스트 모바일 뷰",
        aspect: "16/10",
        imageSrc: "/images/chan-01.webp",
        variant: 1,
      },
      {
        figure: "02",
        title: "월간 식재료 소비 리포트",
        caption: "소비 달성률·폐기 내역 집계와 실시간 재고 화면 연동",
        aspect: "16/10",
        imageSrc: "/images/chan-02.webp",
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
    aspect: "16/10",
    plateTheme: "receipt",
    coverCaption: "환경음 믹싱 · 집중 타이머 · 영수증 출력",
    coverImage: "/images/receipt-01.webp",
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
        title: "집중 목표 & 80mm 감열지 영수증",
        caption: "오늘의 목표와 영감을 입력해 감열지 영수증으로 즉시 출력·저장",
        aspect: "16/10",
        imageSrc: "/images/receipt-01.webp",
        variant: 1,
      },
      {
        figure: "02",
        title: "카페 편지 (Café Letter)",
        caption: "짧은 안부와 기록을 감열지 편지 포맷으로 출력해 PNG로 간직",
        aspect: "16/10",
        imageSrc: "/images/receipt-02.webp",
        variant: 2,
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
    coverImage: "/images/bowone-01.webp",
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
        caption: "대표 작업물이 화면 전체를 채우는 진입 화면",
        aspect: "16/10",
        imageSrc: "/images/bowone-01.webp",
        variant: 1,
      },
      {
        figure: "02",
        title: "분야별 작품 아카이브",
        caption: "분야 인덱스·세부 필터·검색이 연동된 포트폴리오 목록",
        aspect: "16/10",
        imageSrc: "/images/bowone-02.webp",
        variant: 2,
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
    coverImage: "/images/archive-cat-01.webp",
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
        title: "대화형 출처 검색",
        caption: "일상 질문으로 과거 채널 기록을 찾고 원본 출처까지 제시",
        aspect: "16/10",
        imageSrc: "/images/archive-cat-01.webp",
        variant: 1,
      },
      {
        figure: "02",
        title: "채널 자동 인덱싱",
        caption: "메시지·링크를 별도 정리 없이 영구 아카이브로 축적",
        aspect: "16/10",
        imageSrc: "/images/archive-cat-02.webp",
        variant: 2,
      },
    ],
    demoUrl: "https://github.com/Default-Plus/archive-cat-rag",
    demoLabel: "GitHub",
    archiveUrl: "https://default-plus.vercel.app/projects/archive-cat",
  },
];
