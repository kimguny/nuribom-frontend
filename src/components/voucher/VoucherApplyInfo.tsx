// 군포시 지역사회서비스투자사업 이용자 모집 — 네이버 블로그 ♣누리봄소식 공고 글(연 2회) 기준.
// 새 공고가 올라오면 RECRUITMENT 만 바꾼다.
const RECRUITMENT = {
  year: 2026,
  rounds: [
    { label: "상반기", period: "2026. 2. 2.(월) ~ 2. 6.(금)" },
    { label: "하반기", period: "2026. 7. 6.(월) ~ 7. 10.(금)" },
  ],
  blogUrl: "https://blog.naver.com/nuribom4242/224323629114",
};

export default function VoucherApplyInfo() {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold text-gray-900">신청 방법 (군포시 {RECRUITMENT.year}년)</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-900">
        <div className="space-y-1">
          <p className="font-semibold mb-2">모집 시기</p>
          {RECRUITMENT.rounds.map((r) => (
            <p key={r.label}>
              <span className="text-[#4f7a3f] font-medium">{r.label}</span> {r.period}
            </p>
          ))}
          <p className="text-gray-600 text-xs pt-1">해마다 1월·6월경 공고가 나옵니다.</p>
        </div>
        <div className="space-y-1">
          <p className="font-semibold mb-2">접수 방법</p>
          <p>주소지 관할 행정복지센터(동주민센터) 방문 접수</p>
          <p className="text-gray-600 text-xs pt-1">제공기관 대리 신청은 할 수 없습니다.</p>
        </div>
        <div className="space-y-1">
          <p className="font-semibold mb-2">제출 서류</p>
          <p>신청서, 신분증, 건강보험자격확인서</p>
          <p>의사소견서 등 증빙서류 (신청일 기준 6개월 이내 발급)</p>
        </div>
      </div>
      <p className="text-sm text-gray-900">
        신청 → 상담·소득조사(동주민센터) → 대상자 선정·통지(시청) 순으로 진행됩니다. 선정되면 누리봄으로 연락 주세요.{" "}
        <a
          href={RECRUITMENT.blogUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#4f7a3f] underline underline-offset-4"
        >
          모집 공고 보기 →
        </a>
      </p>
    </div>
  );
}
