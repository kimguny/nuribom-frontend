"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/constants/site";
import type { KakaoPlaceResult } from "@/types/kakao";
import "@/types/kakao";

export default function KakaoMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);
  // 카카오 앱 키에 이 도메인이 등록돼 있지 않거나 차단되면 지도 대신 안내를 보여 준다.
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;

    const script = document.createElement("script");
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=930983315c5ab82403514bc85728fa01&libraries=services&autoload=false`;
    script.onerror = () => setFailed(true);
    script.onload = () => {
      if (!window.kakao?.maps) return setFailed(true);
      window.kakao.maps.load(() => {
        if (!mapRef.current) return;

        const map = new window.kakao.maps.Map(mapRef.current, {
          center: new window.kakao.maps.LatLng(37.3947, 126.9566),
          level: 3,
        });

        const ps = new window.kakao.maps.services.Places();
        ps.keywordSearch("누리봄아동청소년발달연구소", (data: KakaoPlaceResult[], status: string) => {
          if (status === window.kakao.maps.services.Status.OK) {
            const coords = new window.kakao.maps.LatLng(Number(data[0].y), Number(data[0].x));
            map.setCenter(coords);

            const marker = new window.kakao.maps.Marker({ map, position: coords });

            const infowindow = new window.kakao.maps.InfoWindow({
              content: '<div style="padding:6px 10px;font-size:13px;font-weight:600;">누리봄아동청소년발달연구소</div>',
            });
            infowindow.open(map, marker);
          }
        });
      });
    };
    document.head.appendChild(script);
  }, []);

  const query = encodeURIComponent("누리봄아동청소년발달연구소");
  return (
    <div className="flex flex-col h-full gap-3">
      <div className="relative flex-1 min-h-0 bg-gray-100">
        <div ref={mapRef} className="absolute inset-0" />
        {failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-sm text-gray-900">
            <p className="font-semibold">지도를 불러오지 못했습니다.</p>
            <p>{SITE.address.full}</p>
            <p className="text-gray-600">({SITE.address.landmark})</p>
          </div>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm font-medium">
        <a
          href={`https://map.naver.com/p/search/${query}`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 text-center text-white bg-[#03a94d] hover:opacity-90"
        >
          네이버 지도로 보기
        </a>
        <a
          href={`https://map.kakao.com/link/search/${query}`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 text-center text-gray-900 bg-[#fee500] hover:opacity-90"
        >
          카카오맵으로 보기
        </a>
      </div>
    </div>
  );
}
