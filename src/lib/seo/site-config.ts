/** 검색 결과와 공유 카드에 쓰는 기본값. 화면마다 다른 값은 buildMetadata({ ... }) 로 바꾼다. */
export const siteConfig = {
  name: "Dew Point",
  title: "Dew Point 듀포인트 | 숲속 오두막 세 채",
  description: "숲속 오두막 세 채의 전망과 숙박 요금을 비교하고, 입실 다음 날 일출과 산책 출발 시각을 확인할 수 있습니다.",
  /** 1200×630, public/og.png */
  ogImage: "/og.png",
  locale: "ko_KR",
  lang: "ko",
  /** X(트위터) 계정. @ 를 포함해 적는다. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
