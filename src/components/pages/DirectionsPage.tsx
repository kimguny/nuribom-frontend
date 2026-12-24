import KakaoMap from "@/components/KakaoMap";
import { SITE } from "@/constants/site";

export default function DirectionsPage() {
  return (
    <main className="pt-16 min-h-screen">
      {/* 상단 배너 */}
      <div
        className="relative h-44 md:h-72 md:pt-16 flex flex-col items-center justify-center"
        style={{
          backgroundImage: "url('/images/shared/about-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-wide">오시는 길</h1>
          <p className="text-white/85 text-xs mt-2 tracking-widest">DIRECTIONS</p>
        </div>
      </div>

      {/* 콘텐츠 */}
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-8 py-12">
          <div className="space-y-5 text-gray-900 mb-10">
            <div>
              <p className="text-sm text-gray-900 mb-1">주소</p>
              <p className="font-medium">{SITE.address.full}</p>
              <p className="text-sm text-gray-900">(지번 {SITE.address.lot} · {SITE.address.landmark})</p>
            </div>
            <div>
              <p className="text-sm text-gray-900 mb-1">주차</p>
              <p className="font-medium">건물 뒤 공영주차장 이용 가능합니다.</p>
            </div>
            <div>
              <p className="text-sm text-gray-900 mb-1">전화</p>
              <p className="font-medium"><a href={`tel:${SITE.phone}`} className="hover:underline">{SITE.phone}</a> / <a href={`tel:${SITE.mobile}`} className="hover:underline">{SITE.mobile}</a></p>
            </div>
            <div>
              <p className="text-sm text-gray-900 mb-1">운영시간</p>
              <p className="font-medium">평일 10:00 ~ 20:00</p>
              <p className="font-medium">토요일 09:00 ~ 17:00</p>
            </div>
          </div>

          <div className="h-96 md:h-[28rem]">
            <KakaoMap />
          </div>
        </div>
      </div>
    </main>
  );
}
