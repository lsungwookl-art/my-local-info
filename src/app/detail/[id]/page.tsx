import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// 타입 정의
interface InfoItem {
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
  events: InfoItem[];
  benefits: InfoItem[];
}

// Next.js 정적 내보내기(SSG)를 위해 필요한 모든 경로(ID)를 미리 생성해 둡니다.
export async function generateStaticParams() {
  const dataPath = path.join(process.cwd(), 'public', 'data', 'local-info.json');
  const fileContents = fs.readFileSync(dataPath, 'utf8');
  const data: LocalData = JSON.parse(fileContents);

  // 모든 행사 ID와 혜택 ID를 하나의 배열로 합칩니다.
  const allItems = [...data.events, ...data.benefits];

  return allItems.map((item) => ({
    id: item.id,
  }));
}

export default async function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Promise 언래핑 (Next.js 15 이상 권장 방식 대응)
  const resolvedParams = await params;
  const id = resolvedParams.id;
    
  // 파일에서 데이터를 읽어옵니다.
  const dataPath = path.join(process.cwd(), 'public', 'data', 'local-info.json');
  const fileContents = fs.readFileSync(dataPath, 'utf8');
  const data: LocalData = JSON.parse(fileContents);

  // 전달받은 id와 일치하는 데이터를 찾습니다.
  let currentItem = data.events.find((item) => item.id === id);
  
  if (!currentItem) {
    currentItem = data.benefits.find((item) => item.id === id);
  }

  // 데이터가 없으면 404 페이지로 보냅니다.
  if (!currentItem) {
    notFound();
  }

  // 화면 디자인 테마 (카테고리별 안전한 Tailwind 클래스 정의)
  const isEvent = currentItem.category === '행사' || currentItem.category === '축제';
  
  const theme = isEvent ? {
    badgeBg: 'bg-orange-100', badgeText: 'text-orange-800',
    boxBg: 'bg-orange-50/50', boxBorder: 'border-orange-100',
    label: 'text-orange-600',
    btnBg: 'bg-orange-500', btnHover: 'hover:bg-orange-600',
  } : {
    badgeBg: 'bg-amber-100', badgeText: 'text-amber-800',
    boxBg: 'bg-amber-50/50', boxBorder: 'border-amber-100',
    label: 'text-amber-600',
    btnBg: 'bg-amber-500', btnHover: 'hover:bg-amber-600',
  };

  return (
    <main className="min-h-screen bg-orange-50 font-sans text-gray-800 pb-16">
      {/* --- 1. 상단 헤더 영역 --- */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center">
          <Link href="/" className="text-gray-400 hover:text-orange-600 transition-colors mr-4" aria-label="메인 페이지로 돌아가기">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="text-xl font-bold text-gray-900 truncate">
            상세 정보
          </h1>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <article className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-orange-100">
          
          {/* 머리말: 배지 및 제목 */}
          <div className="mb-8">
            <span className={`inline-block ${theme.badgeBg} ${theme.badgeText} text-sm font-bold px-3 py-1 rounded-full mb-4`}>
              {currentItem.category}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight break-keep">
              {currentItem.name}
            </h2>
          </div>

          {/* 핵심 정보 요약 박스 */}
          <div className={`${theme.boxBg} rounded-2xl p-5 md:p-6 mb-8 border ${theme.boxBorder} space-y-4`}>
            <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
              <span className={`${theme.label} font-bold w-16 shrink-0`}>기간</span>
              <span className="text-gray-800 font-medium">
                {currentItem.startDate} ~ {currentItem.endDate}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
              <span className={`${theme.label} font-bold w-16 shrink-0`}>장소</span>
              <span className="text-gray-800 font-medium">{currentItem.location}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
              <span className={`${theme.label} font-bold w-16 shrink-0`}>대상</span>
              <span className="text-gray-800 font-medium">{currentItem.target}</span>
            </div>
          </div>

          {/* 본문 내용 */}
          <div className="prose prose-orange max-w-none mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">상세 설명</h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
              {currentItem.summary}
            </p>
          </div>

          {/* 하단 버튼 영역 */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-100">
            <a
              href={currentItem.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-1 text-center ${theme.btnBg} ${theme.btnHover} text-white font-bold py-4 rounded-xl transition-colors shadow-sm text-lg`}
            >
              자세히 보기 →
            </a>
            <Link
              href="/"
              className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-xl transition-colors text-lg"
            >
              목록으로 돌아가기
            </Link>
          </div>

        </article>
      </div>
    </main>
  );
}
