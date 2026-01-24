# 우리FIS 인재채용 페이지 역공학 및 성능 최적화 프로젝트

기존 우리FIS 채용 사이트(https://woorifis.careerlink.kr/jobs) 의 필터링 방식을 역공학하여, <br> **Next.js의 SSR(Server Side Rendering)과 서버 사이드 캐싱**을 결합한 필터링 시스템을 구축했습니다. <br>

<br>

<img width="1507" height="811" alt="image" src="https://github.com/user-attachments/assets/c9741930-1b77-4a22-b5b2-a442f1477427" />

<img width="1501" height="809" alt="image" src="https://github.com/user-attachments/assets/45d57215-8526-4906-8d3a-be8a43209971" />


<br>
<br>

## 🛠 Tech Stack

* **Framework**: Next.js 15 (App Router)
* **Database**: Vercel Postgres (Neon DB)
* **Language**: JavaScript
* **Styling**: Tailwind CSS

<br>

## 📂 Project Structure

```bash
├── src/
│   ├── app/
│   │   └── page.js       # SSR 및 캐시 함수 호출 메인 페이지
│   ├── components/
│   │   └── Filter.jsx    # router.push를 이용한 Soft Navigation 필터
│   └── lib/
│       └── data.js       # unstable_cache 및 Neon DB 쿼리 로직
└── .env                  # DATABASE_URL 등 보안 환경 변수 관리

```

<br>

## 🏗 System Architecture

브라우저의 요청이 발생하면 Next.js 서버가 DB로 가기 전 **자체 캐싱 레이어**를 먼저 확인하여 응답 속도를 극대화합니다.

<img width="783" height="305" alt="image" src="https://github.com/user-attachments/assets/eb810f1a-28ba-47dc-ad99-8b818996d536" />

<br>
<br>

## Key Features & Optimization

### 1. SSR 기반 다이내믹 필터링

* **기존 방식의 문제**: 클라이언트 사이드에서만 필터링이 일어나 URL 공유가 불가능하고 새로고침 시 데이터가 초기화되는 문제가 있었습니다.
* **개선**: `searchParams`를 활용한 서버 사이드 렌더링을 구현하여 **필터링된 상태의 URL 공유 및 SEO 최적화**를 달성했습니다.

### 2. 서버 사이드 데이터 캐싱 (`unstable_cache`)

* **도입 배경**: 원격 클라우드 DB(Neon) 접속 시 발생하는 네트워크 지연(Latency)과 DB I/O 비용을 줄이기 위해 도입했습니다. 클라이언트 측 메모리가 아닌 Next.js 서버에 캐시를 보관합니다. 
* **구현**: 동일한 `career`, `location` 조합의 요청에 대해 유효시간 동안 서버 메모리에 결과를 보관합니다.
* **전역 데이터 공유**: 사용자 A가 특정 필터(예: '상암+경력')로 조회하여 생성된 캐시를 사용자 B가 접속했을 때 DB 쿼리 없이 즉시 공유받을 수 있는 전역적 성능 최적화를 구현했습니다.

### 3. 클라우드 DB 연동 (Vercel Postgres)

* 50여 개의 채용 데이터를 Neon DB(PostgreSQL)에 구축하고, `@neondatabase/serverless`를 통해 서버 사이드 직접 쿼리(Direct Query)를 구현했습니다.
* 원격 DB 접속 시 발생하는 물리적 지연 시간을 확인하고, 이를 `unstable_cache` 레이어와 결합하여 실제 운영 환경에서 발생할 수 있는 DB 부하 및 비용을 최소화하는 아키텍처를 검증했습니다.

<br>


## 성능 개선 결과 (Performance Metrics)

터미널 로그 및 브라우저 네트워크 탭을 통해 검증한 결과입니다.

| 상태 | DB 접속 여부 | 평균 응답 속도 (TTFB) | 서버 부하 (DB I/O) |
| --- | --- | --- | --- |
| **최초 요청 (Cache Miss)** | **실행 (YES)** | **845ms** | 100% 발생 |
| **재요청 (Cache Hit)** | **생략 (NO)** | **18ms** | **0% (0회)** |

> **"캐싱 적용 후 서버 응답 속도를 약 97.8% 단축시켰습니다."**

<br>

