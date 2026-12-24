const PARTNERS: { year?: string; name: string }[] = [
  { year: "2017", name: "보건복지부 지정 사회서비스 바우처 제공기관" },
  { year: "2020", name: "군포시 드림스타트 협약기관" },
  { year: "2021", name: "군포시육아종합지원센터 협약" },
  { year: "2022", name: "안산시아동보호전문기관 협약" },
  { year: "2026", name: "킨더하임어린이집 업무협약" },
  { year: "2026", name: "군포시매화종합사회복지관 경계선 지능인 평생학습 지원사업 「하루, 한걸음」 검사 위탁계약" },
  { name: "경기도군포의왕교육지원청 Wee센터 심리상담치료 연계기관 지정" },
  { name: "경기도 군포시아동보호전문기관 업무협약" },
  { name: "안양시가정어린이집연합회 업무협약" },
  { name: "굿네이버스 경원본부 협력기관" },
  { name: "EAP 전문기업 (주)다인 상담 업무협약" },
];

export default function AboutPage() {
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
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-wide">인사말</h1>
          <p className="text-white/85 text-xs mt-2 tracking-widest">GREETING</p>
        </div>
      </div>

      {/* 콘텐츠 */}
      <div className="bg-white">
        <div className="max-w-3xl mx-auto px-8 py-16 space-y-16">
          <div className="text-gray-900 leading-loose space-y-6">
            <p>
              안녕하세요.<br />
              누리봄아동청소년발달연구소입니다.
            </p>
            <p>
              저희 연구소는 2016년 8월 개소 이후,
              아동과 청소년이 건강하게 성장하고
              내면의 어려움을 안전하게 표현할 수 있는 공간이 되고자 노력해왔습니다.
            </p>
            <p>
              누리봄은 임상심리사의 체계적인 평가를 바탕으로
              놀이치료, 언어치료, 인지치료 등 각 분야의 석·박사 전문가들이 협력하여
              아이에게 가장 적합한 치료 방향을 제시하고 있습니다.
            </p>
            <p>
              단순한 치료 제공을 넘어,
              아이의 변화를 만들어가는 과정에 함께하는 것을 목표로 합니다.
            </p>
            <p>
              앞으로도 아이를 키우는 부모의 마음으로
              아이와 부모님의 이야기에 귀 기울이며,
              믿고 맡길 수 있는 진정성 있는 동반자가 되겠습니다.
            </p>
            <p>감사합니다.</p>
            <p className="font-semibold text-[#4a7d63]">
              누리봄아동청소년발달연구소<br />
              소장 엄은영
            </p>
          </div>

          {/* 협력·지정 기관 — 네이버 블로그 공지 기준. 연도는 글에 적힌 것만 표기 */}
          <div className="border-t border-gray-200 pt-12 text-gray-900">
            <h2 className="text-xl font-bold mb-6">협력 기관</h2>
            <ul className="space-y-3 text-sm leading-relaxed">
              {PARTNERS.map((partner) => (
                <li key={partner.name} className="flex gap-4">
                  <span className="w-16 flex-shrink-0 text-[#4a7d63] font-semibold">{partner.year ?? ""}</span>
                  <span>{partner.name}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </main>
  );
}
