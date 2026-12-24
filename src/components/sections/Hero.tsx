"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = 0.5;
    v.currentTime = 0.1;
    const handleTimeUpdate = () => {
      if (v.duration && v.currentTime >= v.duration - 0.3) {
        v.currentTime = 0.1;
      }
    };
    v.addEventListener("timeupdate", handleTimeUpdate);
    return () => v.removeEventListener("timeupdate", handleTimeUpdate);
  }, []);

  return (
    <section className="flex flex-col items-center md:mt-16">
      {/* 배경 영상 히어로 */}
      <div className="relative w-full h-[55vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
        {/* 영상이 준비될 때까지 첫 장면 사진(poster)을 바로 보여 준다 — 빈 화면·shimmer 대기 없음 */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          poster="/images/shared/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          {/* 모바일은 720p(약 0.7MB), 그 외는 1080p(약 1.5MB) */}
          <source src="/videos/hero-720.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="relative w-full max-w-5xl pl-6 pr-12 pt-16 pb-20 flex flex-col items-start z-10">
          {/* H1 은 무엇을 하는 곳인지, 슬로건은 그 아래 부제로 둔다 (검색 결과·AI 답변이 페이지 주제를 읽는 기준) */}
          <h1 className="text-sm md:text-base font-semibold text-white/90 mb-3 tracking-wide [text-shadow:_0_2px_6px_rgba(0,0,0,0.5)]">
            군포 당동 아동청소년발달연구소 누리봄
          </h1>
          {/* 휴대폰에서는 구절 단위로 줄을 바꾼다 (단어 중간 줄바꿈 방지) */}
          <p className="text-xl md:text-3xl font-bold text-white leading-snug text-left break-keep [text-shadow:_0_2px_6px_rgba(0,0,0,0.5),_0_4px_12px_rgba(0,0,0,0.3)]">
            아이의 <span className="font-extrabold text-[1.65rem] md:text-4xl drop-shadow-lg">성장</span>을 지켜보는<br className="md:hidden" /> <span className="font-extrabold text-[1.65rem] md:text-4xl drop-shadow-lg">부모의 마음</span>으로<br />
            아이의 손을 잡고,<br className="md:hidden" /> 성장의 길을 <span className="font-extrabold text-[1.65rem] md:text-4xl drop-shadow-lg">함께</span>합니다.
          </p>
        </div>
      </div>
    </section>
  );
}
