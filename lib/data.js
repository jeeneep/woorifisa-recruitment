import { unstable_cache } from 'next/cache';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

export const getFilteredJobs = unstable_cache(
  async (career, location) => {
    // DB I/O 확인을 위한 로그
    console.log(`🌐 [DB Query] Neon DB에 직접 접속 중... (career: ${career || '전체'})`);
    
    // 기본 쿼리 작성
    let jobs;
    
    if (career && location) {
      jobs = await sql`SELECT * FROM jobs WHERE career = ${career} AND location = ${location}`;
    } else if (career) {
      jobs = await sql`SELECT * FROM jobs WHERE career = ${career}`;
    } else if (location) {
      jobs = await sql`SELECT * FROM jobs WHERE location = ${location}`;
    } else {
      jobs = await sql`SELECT * FROM jobs`;
    }

    return jobs;
  },
  ['jobs-cache-key'], // 캐시 키
  { 
    revalidate: 3600, 
    tags: ['jobs'] 
  }
);