export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  scope: string;
}

export const SITE_CONFIG = {
  brand: "Default_Plus",
  tagline: "쓰고, 디자인하고, 구현합니다.",
  location: "SEOUL / KR",
  year: "2026",
  email: "default_plus@naver.com",
  githubHandle: "@DEFAULT_PLUS",
  githubUrl: "https://github.com/Default-Plus",
  discordHandle: "@DEFAULT_PLUS",
  archiveUrl: "https://default-plus.vercel.app/",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Web & UI",
    description: "브랜드 사이트, 포트폴리오, 반응형 웹 기획 및 구현.",
    scope: "Web · Portfolio",
  },
  {
    number: "02",
    title: "Practical AI",
    description: "기록·정리·검색의 번거로움을 줄이는 작은 웹 도구와 AI.",
    scope: "Tools · AI",
  },
  {
    number: "03",
    title: "Writing & Direction",
    description: "복잡한 기능을 짧고 명확하게 정리하는 구조와 문구.",
    scope: "Structure · Copy",
  },
];
