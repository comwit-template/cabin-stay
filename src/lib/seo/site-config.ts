/** 검색 결과와 공유 카드에 쓰는 기본값. 화면마다 다른 값은 buildMetadata({ ... }) 로 바꾼다. */
export const siteConfig = {
  name: "Dew Point",
  title: "Dew Point 듀포인트 | 숲속 오두막 세 채",
  description: "전나무 숲의 검은 오두막 세 채. 묵을 밤을 고르면 다음 날 해 뜨는 시각과 산책을 나설 시각을 알려 드려요.",
  /** 1200×630, public/og.png */
  ogImage: "/og.png",
  locale: "ko_KR",
  lang: "ko",
  /** X(트위터) 계정. @ 를 포함해 적는다. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
