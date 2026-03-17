import fs from 'fs';
import path from 'path';
import Link from 'next/link';

// 데이터 타입 구조 정의
interface EventItem {
  id: string;
  name: string;
  category: string;
  startDate: string;
  endDate: string;
  location: string;
  target: string;
  summary: string;
  url: string;
}

interface BenefitItem {
  id: string;
  name: string;
  category: string;
  startDate: string;
  endDate: string;
  location: string;
  target: string;
  summary: string;
  url: string;
}

interface LocalData {
  lastUpdated: string;
  events: EventItem[];
  benefits: BenefitItem[];
}

export default async function Home() {
  // 1. 방금 만든 임시 JSON 데이터를 읽어옵니다.
  const dataPath = path.join(process.cwd(), 'public', 'data', 'local-info.json');
  const fileContents = fs.readFileSync(dataPath, 'utf8');
  const data: LocalData = JSON.parse(fileContents);

  return (
    <main className="min-h-screen bg-orange-50 font-sans text-gray-800">
      {/* --- 1. 상단 헤더 영역 --- */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-center items-center">
          <h1 className="text-2xl font-extrabold text-orange-600 tracking-tight">
            성남시 생활 정보
          </h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {/* --- 2. 이번 달 행사/축제 영역 --- */}
        <section>
          <div className="flex items-center mb-6">
            <span className="text-3xl mr-2" aria-hidden="true">🎈</span>
            <h2 className="text-2xl font-bold text-gray-900">이번 달 행사/축제</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-orange-100 flex flex-col h-full"
              >
                {/* 카드 상단 배지 & 날짜 */}
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {event.category}
                  </span>
                  <span className="text-sm text-gray-500 font-medium tracking-tight">
                    {event.startDate} ~ {event.endDate !== event.startDate ? event.endDate : ''}
                  </span>
                </div>
                {/* 제목 & 내용 요약 */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.name}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-snug flex-grow">
                  {event.summary}
                </p>

                {/* 하단 세부 정보 */}
                <div className="space-y-2 mt-auto pt-4 border-t border-gray-50">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-10 text-gray-400 font-medium">장소</span>
                    <span className="truncate">{event.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-10 text-gray-400 font-medium">대상</span>
                    <span className="truncate">{event.target}</span>
                  </div>
                </div>

                {/* 링크 버튼 */}
                <Link
                  href={`/detail/${event.id}`}
                  className="mt-6 block w-full text-center bg-orange-50 hover:bg-orange-100 text-orange-600 font-semibold py-2.5 rounded-xl transition-colors"
                >
                  상세 정보 보기
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* --- 3. 지원금/혜택 정보 영역 --- */}
        <section>
          <div className="flex items-center mb-6">
            <span className="text-3xl mr-2" aria-hidden="true">🎁</span>
            <h2 className="text-2xl font-bold text-gray-900">지원금/혜택 정보</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {data.benefits.map((benefit) => (
              <div
                key={benefit.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-amber-100 flex flex-col h-full relative overflow-hidden"
              >
                {/* 배경 꾸밈 요소 */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-full -z-10 opacity-50"></div>
                
                {/* 카드 상단 배지 & 기한 */}
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {benefit.category}
                  </span>
                  <span className="text-sm text-gray-500 font-medium tracking-tight">
                    {benefit.startDate} ~ {benefit.endDate}
                  </span>
                </div>
                
                {/* 제목 & 내용 요약 */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.name}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-snug flex-grow">
                  {benefit.summary}
                </p>

                {/* 하단 세부 정보 (혜택은 조금 다르게 표시) */}
                <div className="space-y-2 mt-auto pt-4 border-t border-gray-50 bg-amber-50/50 p-3 rounded-lg">
                  <div className="flex items-start text-sm text-gray-700">
                    <span className="w-12 text-amber-600 font-medium shrink-0">대상</span>
                    <span>{benefit.target}</span>
                  </div>
                  <div className="flex items-start text-sm text-gray-700">
                    <span className="w-12 text-amber-600 font-medium shrink-0">신청</span>
                    <span>{benefit.location}</span>
                  </div>
                </div>

                {/* 강조된 링크 버튼 */}
                <Link
                  href={`/detail/${benefit.id}`}
                  className="mt-6 block w-full text-center bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2.5 rounded-xl transition-colors shadow-sm"
                >
                  혜택 신청 안내
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* --- 4. 하단 푸터 영역 --- */}
      <footer className="bg-white border-t border-gray-200 mt-12 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-gray-500">
          <p className="mb-2">
            본 사이트는 사용자 편의를 위해 가공된 정보를 제공하며, 실제 내용은 관계 기관에
            확인하시기 바랍니다.
          </p>
          <p>데이터 출처: 공공데이터포털 (data.go.kr)</p>
          <p className="mt-4 font-medium text-gray-400">
            마지막 업데이트: {data.lastUpdated}
          </p>
        </div>
      </footer>
    </main>
  );
}
