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
    <main className="max-w-5xl mx-auto p-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-blue-900">우리FIS 인재채용</h1>
        <p className="text-sm text-gray-500 mt-2 italic">Next.js Server-side Caching & SSR Demo</p>
      </header>
      
      <Filter />

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
          <span className="text-sm font-medium">진행중 공고 <b className="text-blue-600">{filteredJobs.length}</b>개</span>
        </div>
        
        <table className="w-full text-left">
          <thead className="text-xs text-gray-400 uppercase border-b bg-gray-50">
            <tr>
              <th className="p-4 font-semibold">채용공고명</th>
              <th className="p-4 font-semibold">구분</th>
              <th className="p-4 font-semibold">경력</th>
              <th className="p-4 font-semibold">근무지</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredJobs.map((job) => (
              <tr key={job.id} className="hover:bg-blue-50 transition-colors cursor-pointer group">
                <td className="p-4 font-semibold text-gray-800 group-hover:text-blue-700">{job.title}</td>
                <td className="p-4 text-gray-600 text-sm">{job.category}</td>
                <td className="p-4 text-gray-600">
                  <span className={`px-2 py-1 rounded-md text-xs font-bold ${job.career === '신입' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {job.career}
                  </span>
                </td>
                <td className="p-4 text-gray-600 text-sm">{job.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredJobs.length === 0 && (
          <div className="text-center py-20 text-gray-400">일치하는 채용 공고가 없습니다.</div>
        )}
      </div>
    </main>
  );
}