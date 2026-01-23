import { unstable_cache } from 'next/cache';

export const JOBS = [
  { id: 1, title: "[우리FIS] 프론트엔드 개발자 채용", category: "IT", career: "경력", location: "서울" },
  { id: 2, title: "[우리FIS] 백엔드 신입 수시 채용", category: "IT", career: "신입", location: "상암" },
  { id: 3, title: "[우리FIS] 정보보호 전문가", category: "보안", career: "경력", location: "서울" },
  { id: 4, title: "[우리FIS] 인프라 운영", category: "IT", career: "신입", location: "상암" },
  { id: 5, title: "[우리FIS] 금융 클라우드 플랫폼 아키텍트", category: "IT", career: "경력", location: "상암" },
  { id: 6, title: "[우리FIS] 모바일 앱(iOS/Android) 개발", category: "IT", career: "경력", location: "여의도" },
  { id: 7, title: "[우리FIS] 데이터 분석 및 모델링 전문가", category: "데이터", career: "경력", location: "서울" },
  { id: 8, title: "[우리FIS] IT 보안 관제 담당자", category: "보안", career: "신입", location: "상암" },
  { id: 9, title: "[우리FIS] 차세대 뱅킹 시스템 구축 PM", category: "기획", career: "경력", location: "서울" },
  { id: 10, title: "[우리FIS] UI/UX 디자이너 채용", category: "디자인", career: "경력", location: "서울" },
  { id: 11, title: "[우리FIS] 디지털 금융 서비스 기획", category: "기획", career: "신입", location: "여의도" },
  { id: 12, title: "[우리FIS] DB(Oracle/Tibero) 운영 및 관리", category: "IT", career: "경력", location: "상암" },
  { id: 13, title: "[우리FIS] AI/ML 서비스 개발자", category: "데이터", career: "경력", location: "서울" },
  { id: 14, title: "[우리FIS] 네트워크 엔지니어링", category: "IT", career: "신입", location: "상암" },
  { id: 15, title: "[우리FIS] 계정계/정보계 시스템 운영", category: "IT", career: "경력", location: "상암" },
  { id: 16, title: "[우리FIS] QA/테스트 자동화 엔지니어", category: "IT", career: "경력", location: "서울" },
  { id: 17, title: "[우리FIS] 마이데이터 서비스 백엔드 개발", category: "IT", career: "경력", location: "여의도" },
  { id: 18, title: "[우리FIS] 사내 시스템(ERP) 운영", category: "IT", career: "신입", location: "상암" },
  { id: 19, title: "[우리FIS] 블록체인/NFT 기술 연구", category: "연구", career: "경력", location: "서울" },
  { id: 20, title: "[우리FIS] 웹 접근성/표준 퍼블리셔", category: "IT", career: "신입", location: "서울" },
  { id: 21, title: "[우리FIS] 개인정보보호 컴플라이언스 담당", category: "보안", career: "경력", location: "여의도" },
  { id: 22, title: "[우리FIS] DevOps 엔지니어", category: "IT", career: "경력", location: "상암" },
  { id: 23, title: "[우리FIS] 시스템 소프트웨어(Middleware) 관리", category: "IT", career: "경력", location: "상암" },
  { id: 24, title: "[우리FIS] 금융 API 게이트웨이 개발", category: "IT", career: "경력", location: "서울" },
  { id: 25, title: "[우리FIS] IT 전략 및 기획 담당", category: "기획", career: "신입", location: "서울" },
  { id: 26, title: "[우리FIS] FDS(이상금융거래탐지) 시스템 운영", category: "보안", career: "경력", location: "상암" },
  { id: 27, title: "[우리FIS] 글로벌 뱅킹 시스템 지원", category: "IT", career: "경력", location: "서울" },
  { id: 28, title: "[우리FIS] 사내 인프라/Helpdesk 지원", category: "IT", career: "신입", location: "상암" },
  { id: 29, title: "[우리FIS] 메타버스 플랫폼 구축 기획", category: "기획", career: "경력", location: "서울" },
  { id: 30, title: "[우리FIS] Java Framework(Spring) 공통모듈 개발", category: "IT", career: "경력", location: "상암" },
  { id: 31, title: "[우리FIS] IT 리스크 관리 전문가", category: "보안", career: "경력", location: "여의도" },
  { id: 32, title: "[우리FIS] 퇴직연금 시스템 운영", category: "IT", career: "경력", location: "상암" },
  { id: 33, title: "[우리FIS] 오픈뱅킹 플랫폼 제휴/연동", category: "기획", career: "경력", location: "서울" },
  { id: 34, title: "[우리FIS] TA(Technical Architect) 채용", category: "IT", career: "경력", location: "상암" },
  { id: 35, title: "[우리FIS] 웹 서비스 보안 진단", category: "보안", career: "신입", location: "서울" },
  { id: 36, title: "[우리FIS] 카드 결제 시스템 승인/매입 개발", category: "IT", career: "경력", location: "상암" },
  { id: 37, title: "[우리FIS] 빅데이터 플랫폼 구축 엔지니어", category: "데이터", career: "경력", location: "상암" },
  { id: 38, title: "[우리FIS] IT 구매 및 자산 관리", category: "경영지원", career: "신입", location: "서울" },
  { id: 39, title: "[우리FIS] 채널계(인터넷/스마트뱅킹) 운영", category: "IT", career: "경력", location: "서울" },
  { id: 40, title: "[우리FIS] 재해복구(DR) 시스템 관리", category: "IT", career: "경력", location: "상암" },
  { id: 41, title: "[우리FIS] 기업금융 플랫폼 기획/운영", category: "기획", career: "경력", location: "여의도" },
  { id: 42, title: "[우리FIS] React Native 앱 개발자", category: "IT", career: "경력", location: "서울" },
  { id: 43, title: "[우리FIS] 신기술(RPA) 도입 및 운영", category: "IT", career: "신입", location: "상암" },
  { id: 44, title: "[우리FIS] 정보계 DW/Mart 구축", category: "데이터", career: "경력", location: "상암" },
  { id: 45, title: "[우리FIS] 서버 가상화/VDI 운영", category: "IT", career: "경력", location: "상암" },
  { id: 46, title: "[우리FIS] UX 리서처", category: "디자인", career: "경력", location: "서울" },
  { id: 47, title: "[우리FIS] 외환/파생상품 시스템 개발", category: "IT", career: "경력", location: "여의도" },
  { id: 48, title: "[우리FIS] IT 감사 및 내부통제", category: "보안", career: "경력", location: "서울" },
  { id: 49, title: "[우리FIS] 클라우드 마이그레이션 PM", category: "기획", career: "경력", location: "상암" },
  { id: 50, title: "[우리FIS] 하이브리드 앱 퍼블리싱", category: "IT", career: "신입", location: "서울" },
];

// 캐싱 적용 함수
export const getFilteredJobs = unstable_cache(
  async (career, location) => {
    // 0.8초 딜레이 추가 (캐시 안 됐을 때만 발생)
    await new Promise((resolve) => setTimeout(resolve, 800)); 
    
    console.log(`캐시 X -> 실제 데이터 필터링 중: career=${career || '전체'}, location=${location || '전체'}`);
    
    let filtered = JOBS;
    if (career) filtered = filtered.filter(job => job.career === career);
    if (location) filtered = filtered.filter(job => job.location === location);
    
    return filtered;
  },
  ['jobs-cache'],
  { revalidate: 3600 } // 1시간 캐시
);