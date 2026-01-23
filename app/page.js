import Filter from '@/components/Filter';
import { getFilteredJobs } from '@/lib/data';

export default async function JobsPage({ searchParams }) {
  // Next.js 15: searchParams는 Promise이므로 await 처리
  const params = await searchParams;
  const career = params.career;
  const location = params.location;

  // 캐싱된 함수 호출 (중복 선언 에러 방지)
  const filteredJobs = await getFilteredJobs(career, location);

  return (
    <main className="w-full py-12 px-6 lg:px-20">
      <header className="mb-10 flex justify-between items-center border-b pb-4">
        <h1 className="text-3xl font-extrabold text-blue-900">우리FIS 인재채용</h1>
      </header>

      <div className="flex flex-col md:flex-row gap-12">
        {/* 왼쪽 사이드바: 필터 컴포넌트 위치 */}
        <aside className="w-full md:w-64 shrink-0">
           <Filter />
        </aside>

        {/* 오른쪽 컨텐츠: 결과 리스트 */}
        <section className="flex-1">

          <div className="flex justify-between items-center mb-6">
            <h2 className="text-sm text-gray-500">
              총 <b className="text-black">{filteredJobs.length}</b>건의 공고가 있습니다.
            </h2>
          </div>
        
          {/* 리스트 영역 (Table -> Div Card 변환) */}
          <div className="divide-y border-t border-b border-gray-100">
            {filteredJobs.map((job) => (
              <div key={job.id} className="py-6 hover:bg-gray-50 transition-colors group cursor-pointer">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span className={job.career === '신입' ? "text-green-600 font-medium" : "text-orange-600 font-medium"}>
                        {job.career}
                      </span>
                      <span className="w-[1px] h-3 bg-gray-300"></span>
                      <span>{job.category}</span>
                      <span className="w-[1px] h-3 bg-gray-300"></span>
                      <span>{job.location}</span>
                      <span className="w-[1px] h-3 bg-gray-300"></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredJobs.length === 0 && (
            <div className="text-center py-20 text-gray-400">조건에 맞는 공고가 없습니다.</div>
          )}
        </section>
      </div>
    </main>
  );
}