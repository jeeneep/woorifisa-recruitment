import Filter from '@/components/Filter';
import { JOBS } from '@/lib/data';

export default async function JobsPage({ searchParams }) {
  const params = await searchParams;
  const careerFilter = params.career;
  const locationFilter = params.location;

  // 필터링 로직 (서버 사이드 처리)
  let filteredJobs = JOBS;
  
  if (careerFilter) {
    filteredJobs = filteredJobs.filter(job => job.career === careerFilter);
  }
  if (locationFilter) {
    filteredJobs = filteredJobs.filter(job => job.location === locationFilter);
  }

  return (
    <main className="max-w-5xl mx-auto p-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-blue-900">우리FIS 인재채용</h1>
      </header>
      
      <Filter />

      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
          <span className="text-sm font-medium">진행중 공고 <b className="text-blue-600">{filteredJobs.length}</b>개</span>
        </div>
        
        <table className="w-full text-left">
          <thead className="text-xs text-gray-400 uppercase border-b">
            <tr>
              <th className="p-4">채용공고명</th>
              <th className="p-4">구분</th>
              <th className="p-4">경력</th>
              <th className="p-4">근무지</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredJobs.map((job) => (
              <tr key={job.id} className="hover:bg-blue-50 transition-colors cursor-pointer">
                <td className="p-4 font-semibold text-gray-800">{job.title}</td>
                <td className="p-4 text-gray-600">{job.category}</td>
                <td className="p-4 text-gray-600">
                  <span className={`px-2 py-1 rounded-md text-xs ${job.career === '신입' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {job.career}
                  </span>
                </td>
                <td className="p-4 text-gray-600">{job.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredJobs.length === 0 && (
          <div className="text-center py-20 text-gray-400">검색 결과가 없습니다.</div>
        )}
      </div>
    </main>
  );
}