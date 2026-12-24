// 사이트·플레이스·구조화 데이터에 똑같이 쓰는 센터 기본 정보(NAP).
// 값을 바꾸면 화면 문구와 구조화 데이터가 함께 바뀌도록 여기서만 관리한다.
export const SITE = {
  url: "https://nuribom.net",
  name: "누리봄 아동청소년발달연구소",
  logo: "/images/shared/logo.jpg",
  ogImage: "/og/og-default.jpg",
  phone: "031-454-9999",
  mobile: "010-4229-9994",
  // 도로명 주소는 네이버 블로그 글 하단의 공식 주소(2026-12 기준)를 따른다.
  address: {
    region: "경기도",
    locality: "군포시",
    street: "용호1로16번길 1 4층 401호",
    full: "경기도 군포시 용호1로16번길 1, 4층 401호",
    lot: "당동 971-2",
    landmark: "당동중학교 맞은편 굿모닝 한의원 건물 4층",
  },
  // 주차 안내 — 네이버 블로그 글(2023-09-05) 문구 기준. 홈·오시는 길 공용
  parking: "건물 뒤 공영주차장 이용 가능합니다.",
  foundingDate: "2016-08",
  areaServed: ["군포시", "안양시", "의왕시"],
  blog: "https://blog.naver.com/nuribom4242",
} as const;
