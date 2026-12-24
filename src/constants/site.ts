// 사이트·플레이스·구조화 데이터에 똑같이 쓰는 센터 기본 정보(NAP).
// 값을 바꾸면 화면 문구와 구조화 데이터가 함께 바뀌도록 여기서만 관리한다.
export const SITE = {
  url: "https://nuribom.net",
  name: "누리봄 아동청소년발달연구소",
  logo: "/images/shared/logo.jpg",
  ogImage: "/og/og-default.jpg",
  phone: "031-454-9999",
  mobile: "010-4229-9994",
  // 도로명 주소 확인 전까지 지번 주소를 쓴다.
  address: {
    region: "경기도",
    locality: "군포시",
    street: "당동 971-2 4층",
  },
  foundingDate: "2016-08",
  areaServed: ["군포시", "안양시", "의왕시"],
  blog: "https://blog.naver.com/nuribom4242",
} as const;
