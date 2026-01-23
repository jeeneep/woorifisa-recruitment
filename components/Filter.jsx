'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function Filter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 현재 선택된 값을 확인하기 위한 변수 (버튼 색상 변경용)
  const currentCareer = searchParams.get('career') || '';
  const currentLocation = searchParams.get('location') || '';

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    // 버튼 UI에 맞춰 '이미 선택된 값 클릭 시 해제' 로직 적용
    if (params.get(key) === value) {
      params.delete(key);
    } else {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    // URL 파라미터를 변경하여 페이지 데이터를 갱신 (Soft Navigation)
    router.push(`?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push('/');
  };

  return (
    <div className="flex flex-col gap-8">
      {/* 필터 헤더 */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Filter</h2>
        <button 
            onClick={clearFilters}
            className="text-sm text-gray-500 hover:text-blue-600 flex items-center gap-1"
        >
            ↺ Clear
        </button>
      </div>

      {/* 경력 섹션 (버튼형) */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-700">경력</h3>
        <div className="flex flex-wrap gap-2">
            {['신입', '경력'].map((type) => (
                <button
                    key={type}
                    onClick={() => updateFilter('career', type)}
                    className={`px-4 py-2 rounded-full text-sm border transition-all ${
                        currentCareer === type 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'
                    }`}
                >
                    {type}
                </button>
            ))}
        </div>
      </div>

      {/* 근무지 섹션 (체크박스형 디자인) */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-700">근무지</h3>
        <div className="flex flex-col gap-2">
            {['서울', '상암', '여의도'].map((loc) => (
                <label key={loc} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                        currentLocation === loc ? 'bg-blue-600 border-blue-600' : 'border-gray-300 bg-white'
                    }`}>
                        {currentLocation === loc && <span className="text-white text-xs">✓</span>}
                    </div>
                    <input 
                        type="checkbox" 
                        className="hidden"
                        checked={currentLocation === loc}
                        onChange={() => updateFilter('location', loc)}
                    />
                    <span className={`text-sm ${currentLocation === loc ? 'text-blue-600 font-medium' : 'text-gray-600 group-hover:text-gray-800'}`}>
                        {loc}
                    </span>
                </label>
            ))}
        </div>
      </div>
    </div>
  );
}