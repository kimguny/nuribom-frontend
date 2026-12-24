import type { Metadata } from "next";
import { SITE } from "@/constants/site";

type PageSeo = {
  path: string;
  title: string;
  description: string;
  image?: string;
};

// 페이지마다 고유 title·description·canonical·OG 를 만든다.
// 페이지의 openGraph 는 layout 값을 통째로 덮어쓰므로 공통 항목도 여기서 다시 채운다.
export function pageMetadata({ path, title, description, image = SITE.ogImage }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE.name,
      url: path,
      title,
      description,
      // 크기를 아는 기본 공유 이미지(1200×630)에만 width·height 를 적는다.
      images: [image === SITE.ogImage ? { url: image, width: 1200, height: 630 } : { url: image }],
    },
  };
}

// 전체 사이트에서 같은 목록을 쓰도록 sitemap 과 메타데이터가 이 표를 공유한다.
export const PAGE_SEO = {
  home: {
    path: "/",
    title: "군포 아동발달센터 누리봄 | 언어치료·놀이치료·심리검사",
    description:
      "2016년 개소한 군포 당동 아동청소년발달연구소. 언어치료, 놀이·미술치료, 인지학습, 사회성 그룹치료와 언어·지능·종합심리검사를 진행합니다. 초기상담 무료.",
  },
  about: {
    path: "/about",
    title: "인사말·연구소 소개 | 누리봄 아동청소년발달연구소",
    description: "2016년 8월 군포 당동에 문을 연 누리봄 아동청소년발달연구소의 운영 철학과 엄은영 소장 인사말.",
  },
  therapists: {
    path: "/therapists",
    title: "치료진 소개 (임상심리사·언어재활사) | 누리봄",
    description: "임상심리사, 언어재활사, 놀이·미술치료 전문가 등 누리봄 치료진의 학력·자격·경력을 확인하세요.",
  },
  process: {
    path: "/process",
    title: "상담·치료 진행 절차 (초기상담 무료) | 누리봄",
    description: "전화 예약 → 무료 초기상담 → 평가·계획 수립 → 치료 → 사후평가 → 종결까지 누리봄의 6단계 진행 절차.",
  },
  directions: {
    path: "/directions",
    title: "오시는 길·주차 (군포 당동중 맞은편) | 누리봄",
    description: "경기도 군포시 용호1로16번길 1 4층(당동중학교 맞은편). 주차 안내와 운영시간(평일 10~20시, 토 9~17시)을 안내합니다.",
  },
  tour: {
    path: "/tour",
    title: "센터 둘러보기 (치료실 사진) | 누리봄",
    description: "60평 규모 누리봄의 놀이치료실, 모래놀이치료실, 언어·인지치료실, 미술치료실, 대기실 사진.",
  },
  assessment: {
    path: "/assessment",
    title: "아동 심리검사·언어평가·지능검사 | 군포 누리봄",
    description: "언어평가, 놀이평가, 웩슬러 지능검사, 한국어읽기검사(KOLRA·난독증), 종합주의력검사(CAT), 발달평가, 종합심리검사. 검사가 필요한 아동과 바우처 신청용 평가를 안내합니다.",
  },
  programs: {
    path: "/programs",
    title: "치료 프로그램 전체 | 군포 누리봄 아동발달센터",
    description: "언어치료, 놀이치료, 미술치료, 인지학습, 사회성 그룹치료 5개 프로그램의 대상과 진행 방식을 한눈에 비교하세요.",
  },
  "speech-therapy": {
    path: "/programs/speech-therapy",
    title: "언어치료 (말 늦음·발음·말더듬) | 군포 누리봄",
    description: "또래보다 말이 늦거나 발음이 부정확한 아이를 위한 언어치료. 언어재활사가 평가 후 진행하며 부모교육을 함께 합니다.",
    image: "/images/programs/language-therapy-room-1.jpg",
  },
  "play-therapy": {
    path: "/programs/play-therapy",
    title: "놀이치료 (정서·불안·행동 문제) | 군포 누리봄",
    description: "불안, 위축, 공격성 등 정서·행동 어려움을 놀이로 다루는 아동 놀이치료. 놀이치료실과 모래놀이치료실을 갖추고 있습니다.",
    image: "/images/programs/play-therapy-room-1.jpg",
  },
  "art-therapy": {
    path: "/programs/art-therapy",
    title: "아동·청소년 미술치료 | 군포 누리봄",
    description: "말로 표현하기 어려운 감정을 그림과 만들기로 표현하도록 돕는 미술치료. 대상과 진행 방식을 안내합니다.",
    image: "/images/programs/art-therapy-room-1.jpg",
  },
  cognitive: {
    path: "/programs/cognitive",
    title: "인지학습치료 (주의집중·학습) | 군포 누리봄",
    description: "주의집중, 기억력, 문제해결력, 학습동기를 키우는 인지학습 프로그램. 기초학습 개념 습득이 늦은 아동을 돕습니다.",
    image: "/images/programs/cognitive-therapy-room-1.jpg",
  },
  "social-group": {
    path: "/programs/social-group",
    title: "사회성 그룹치료 (또래관계) | 군포 누리봄",
    description: "소그룹에서 대화, 감정조절, 친구 사귀기를 연습하는 사회성 그룹치료. 대상 아동과 진행 방식을 안내합니다.",
  },
  "voucher-child": {
    path: "/voucher/child",
    title: "우리아이심리지원서비스 바우처 (군포) | 누리봄",
    description: "군포시 우리아이심리지원서비스 제공기관. 2026년 지원 자격, 등급별 본인부담금, 필요 서류, 우선순위를 정리했습니다.",
  },
  "voucher-family": {
    path: "/voucher/family",
    title: "우리가족통합심리지원서비스 (군포) | 누리봄",
    description: "만 24세 이하 자녀가 있는 가정의 심리검사·상담 바우처. 지원 대상, 제출서류, 등급별 본인부담금 안내.",
  },
  "voucher-vision": {
    path: "/voucher/vision",
    title: "아동비전형성지원서비스 (만 7~15세) | 누리봄",
    description: "중위소득 140% 이하 가정의 만 7~15세 그룹 프로그램 바우처. 신청서만으로 신청 가능, 등급별 비용 안내.",
  },
} satisfies Record<string, PageSeo>;
