'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function Filter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    // URL 파라미터를 변경하여 페이지 데이터를 갱신 (Soft Navigation)
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex gap-4 p-4 bg-blue-50 rounded-lg mb-6 border border-blue-100">
      <select 
        onChange={(e) => updateFilter('career', e.target.value)}
        className="p-2 border rounded bg-white text-sm"
        defaultValue={searchParams.get('career') || ""}
      >
        <option value="">경력 구분 (전체)</option>
        <option value="신입">신입</option>
        <option value="경력">경력</option>
      </select>
      
      <select 
        onChange={(e) => updateFilter('location', e.target.value)}
        className="p-2 border rounded bg-white text-sm"
        defaultValue={searchParams.get('location') || ""}
      >
        <option value="">근무지 (전체)</option>
        <option value="서울">서울</option>
        <option value="상암">상암</option>
      </select>
    </div>
  );
}