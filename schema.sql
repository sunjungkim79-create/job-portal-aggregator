-- ============================================================
-- JobHub Database Schema & Initial Data
-- Supabase SQL Editor에 복사하여 실행하세요.
-- ============================================================

-- 1. 기존 테이블이 존재할 경우 삭제 (순서 주의: 외래키 의존성)
DROP TABLE IF EXISTS job_sites;
DROP TABLE IF EXISTS job_categories;

-- 2. 카테고리 테이블 생성
CREATE TABLE job_categories (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  icon text NOT NULL,
  sort_order integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. 취업 사이트 테이블 생성
CREATE TABLE job_sites (
  id text PRIMARY KEY,                -- 예: 'saramin', 'wanted' 등 고유 문자열 ID
  name text NOT NULL,
  url text NOT NULL,
  category text NOT NULL,             -- job_categories.slug 와 매칭
  description text,
  tags text[] DEFAULT '{}'::text[],
  gradient text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. 행 레벨 보안(RLS) 활성화
ALTER TABLE job_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_sites ENABLE ROW LEVEL SECURITY;

-- 5. 비인증/익명(anon) 사용자도 조회(SELECT)만 가능하도록 RLS Policy 추가
CREATE POLICY "Allow public read access to job_categories" 
ON job_categories FOR SELECT 
TO anon 
USING (true);

CREATE POLICY "Allow public read access to job_sites" 
ON job_sites FOR SELECT 
TO anon 
USING (true);

-- 6. 카테고리 기초 데이터 삽입
INSERT INTO job_categories (name, slug, icon, sort_order) VALUES
  ('종합 포털', 'general', 'briefcase', 1),
  ('IT / 스타트업', 'it-startup', 'code-2', 2),
  ('경력 / 헤드헌팅', 'professional', 'trending-up', 3),
  ('공공기관 / 공기업', 'public', 'landmark', 4),
  ('프리랜서 / 외주', 'freelance', 'user-check', 5),
  ('아르바이트', 'parttime', 'clock', 6),
  ('분야별 특화', 'specialized', 'pocket', 7);

-- 7. 취업 사이트 기초 데이터 삽입
INSERT INTO job_sites (id, name, url, category, description, tags, gradient) VALUES
  -- 종합 포털
  ('saramin', '사람인', 'https://www.saramin.co.kr', 'general', '국내 최대 규모의 채용 플랫폼. AI 기반 맞춤형 공고 추천과 기업 분석 리포트 제공.', ARRAY['공채', '인적성', '이력서', 'AI추천'], 'linear-gradient(135deg, #1e40af, #3b82f6)'),
  ('jobkorea', '잡코리아', 'https://www.jobkorea.co.kr', 'general', '대기업 공채부터 중소기업 채용 정보까지 방대한 채용 공고와 합격 자기소개서 데이터 보유.', ARRAY['대기업', '공채', '연봉정보', '합격자소서'], 'linear-gradient(135deg, #ea580c, #f97316)'),
  ('incruit', '인크루트', 'https://www.incruit.com', 'general', '국내 최초의 구인구직 사이트. 다양한 공채 달력과 취업 가이드, 연봉 계산기 제공.', ARRAY['공채달력', '연봉계산기', '맞춤채용'], 'linear-gradient(135deg, #1f2937, #4b5563)'),
  ('career', '커리어', 'https://www.career.co.kr', 'general', '개인 및 기업을 위한 종합 매칭 서비스. 채용 대행 및 지자체 일자리 지원 서비스 운영.', ARRAY['채용대행', '일자리센터', '정부지원'], 'linear-gradient(135deg, #0369a1, #0ea5e9)'),

  -- IT / 스타트업
  ('wanted', '원티드', 'https://www.wanted.co.kr', 'it-startup', '지인 추천 및 합격 보상금(합격자 50만원) 기반의 IT/스타트업/전문직 커리어 매칭 포털.', ARRAY['IT직군', '보상금', '스타트업', '이직제안'], 'linear-gradient(135deg, #2563eb, #60a5fa)'),
  ('jumpit', '점핏', 'https://www.jumpit.co.kr', 'it-startup', '기술 스택별 채용 공고 검색이 가능한 개발자 전문 채용 플랫폼. 직무 가이드북 제공.', ARRAY['개발자', '기술스택', '코딩테스트', 'IT'], 'linear-gradient(135deg, #059669, #34d399)'),
  ('programmers', '프로그래머스', 'https://programmers.co.kr', 'it-startup', '개발자 평가 및 매칭 솔루션. 코딩테스트 연습, 개발자 채용 챌린지 프로그램 운영.', ARRAY['코딩테스트', '개발자교육', '채용챌린지'], 'linear-gradient(135deg, #1e1b4b, #4338ca)'),
  ('rallit', '랠릿', 'https://www.rallit.com', 'it-startup', '인프런의 이력서 작성 및 채용 매칭 플랫폼. 포트폴리오 템플릿 및 간편 이력서 지원 기능.', ARRAY['인프런연동', '포트폴리오', 'IT커리어'], 'linear-gradient(135deg, #0284c7, #38bdf8)'),
  ('rocketpunch', '로켓펀치', 'https://www.rocketpunch.com', 'it-startup', '비즈니스 프로필 기반 네트워킹 및 국내 유수의 스타트업 채용 전문 플랫폼.', ARRAY['스타트업', '네트워킹', '비즈니스프로필'], 'linear-gradient(135deg, #b91c1c, #ef4444)'),
  ('surfit', '서핏', 'https://www.surfit.io', 'it-startup', '디자인, 개발, 기획 직군의 전문 지식 아카이빙 커뮤니티 및 맞춤 채용 정보 피드 제공.', ARRAY['디자이너', '기획자', '트렌드아티클'], 'linear-gradient(135deg, #7c3aed, #a78bfa)'),

  -- 경력 / 헤드헌팅
  ('remember', '리멤버 커리어', 'https://career.rememberapp.com', 'professional', '국내 최대 비즈니스 포털 리멤버의 채용 스카우트 제안 서비스. 헤드헌터 전용 풀 확보.', ARRAY['임원급', '스카우트', '비즈니스인맥', '경력직'], 'linear-gradient(135deg, #111827, #374151)'),
  ('jobplanet', '잡플래닛', 'https://www.jobplanet.co.kr', 'professional', '전현직 직원의 솔직한 리뷰, 연봉, 면접 정보 기반의 기업 정보 및 맞춤 채용 제안 플랫폼.', ARRAY['기업리뷰', '면접후기', '실제연봉', '평판조회'], 'linear-gradient(135deg, #15803d, #22c55e)'),
  ('peoplenjob', '피플앤잡', 'https://www.peoplenjob.com', 'professional', '외국계 기업 채용 1위 전문 포털. 영문 이력서 가이드 제공 및 글로벌 기업 공고 다수 보유.', ARRAY['외국계', '영문이력서', '글로벌기업', '헤드헌팅'], 'linear-gradient(135deg, #6d28d9, #8b5cf6)'),
  ('linkedin', '링크드인 코리아', 'https://www.linkedin.com', 'professional', '글로벌 커리어 네트워크 및 구인구직 SNS. 중견/대기업 및 외국계 경력직의 비즈니스 채널.', ARRAY['글로벌네트워크', '커리어SNS', '네트워킹', '프로필제안'], 'linear-gradient(135deg, #0077b5, #00a0dc)'),

  -- 공공기관 / 공기업
  ('worknet', '워크넷', 'https://www.work.go.kr', 'public', '고용노동부가 공식적으로 운영하는 취업 지원 대표 포털. 지역별 강소기업 및 구직 상담 지원.', ARRAY['고용노동부', '정부운영', '강소기업', '직업심리검사'], 'linear-gradient(135deg, #0f766e, #14b8a6)'),
  ('jobalio', '잡알리오', 'https://job.alio.go.kr', 'public', '기획재정부 주관으로 전국의 공기업, 준정부기관, 기타 공공기관의 공식 채용 공고를 통합 관리.', ARRAY['공기업', '공공기관', '기획재정부', '공식공고'], 'linear-gradient(135deg, #0369a1, #38bdf8)'),
  ('gojobs', '나라일터', 'https://www.gojobs.go.kr', 'public', '인사혁신처 운영 공무원 채용, 개방형 직위, 지자체 임기제 및 대체인력 통합 채용 정보 제공.', ARRAY['인사혁신처', '임기제공무원', '공공일자리'], 'linear-gradient(135deg, #4338ca, #6366f1)'),

  -- 프리랜서 / 외주
  ('wishket', '위시켓', 'https://www.wishket.com', 'freelance', '국내 1위 IT 아웃소싱 플랫폼. 개발자, 디자이너 대상 에스크로 및 계약 안심 보호 장치 운영.', ARRAY['IT외주', '개발계약', '안심결제', '프리랜서'], 'linear-gradient(135deg, #1d4ed8, #2563eb)'),
  ('kmong', '크몽', 'https://kmong.com', 'freelance', 'IT/디자인/마케팅/번역 등 다양한 비즈니스 재능 마켓플레이스로서 신속한 외주 거래 제공.', ARRAY['재능마켓', '외주구매', '긱이코노미', '디자인'], 'linear-gradient(135deg, #b45309, #d97706)'),
  ('soomgo', '숨고', 'https://soomgo.com', 'freelance', '비즈니스 외 레슨, 인테리어, 생활 서비스 등 1:1 견적서 기반 매칭 긱 워킹 포털.', ARRAY['매칭플랫폼', '견적요청', '생활서비스'], 'linear-gradient(135deg, #0891b2, #06b6d4)'),
  ('elancer', '이랜서', 'https://www.elancer.co.kr', 'freelance', 'IT 전문 프리랜서 매칭 및 대형 프로젝트 파견/상주 프리랜서 소싱 전문 사이트.', ARRAY['파견개발', '상주프리랜서', '대형SI'], 'linear-gradient(135deg, #0f172a, #1e293b)'),

  -- 아르바이트
  ('albamon', '알바몬', 'https://www.albamon.com', 'parttime', '국내 최대 아르바이트 전문 포털. 청소년, 단기 알바, 거주지 기준 역세권 알바 지도 제공.', ARRAY['단기알바', '역세권지도', '알바급여계산'], 'linear-gradient(135deg, #ea580c, #f97316)'),
  ('albaheaven', '알바천국', 'https://www.alba.co.kr', 'parttime', '알바몬과 국내 시장을 양분하는 주요 아르바이트 포털. 전자근로계약서 및 평판 서비스 지원.', ARRAY['근로계약서', '단기알바', '맞춤일자리'], 'linear-gradient(135deg, #ca8a04, #eab308)'),
  ('daangnalba', '당근알바', 'https://www.daangn.com', 'parttime', '당근마켓 앱 내의 동네 반경 기반 구인구직 서비스로 단기 서빙, 가사도우미 등 생활 구인 활발.', ARRAY['동네알바', '생활구인', '간편지원'], 'linear-gradient(135deg, #c2410c, #ea580c)'),

  -- 분야별 특화
  ('worker', '건설워커', 'http://www.worker.co.kr', 'specialized', '국내 건설, 건축, 토목, 플랜트, 엔지니어링 업계 전문 채용 1위 포털.', ARRAY['건설', '건축설계', '토목엔지니어링', '플랜트'], 'linear-gradient(135deg, #1d4ed8, #1e3a8a)'),
  ('mediajob', '미디어잡', 'http://www.mediajob.co.kr', 'specialized', '방송, 미디어, 광고, 언론 분야 전문 채용 정보 및 포트폴리오 매칭 서비스.', ARRAY['PD/작가', '미디어편집', '아나운서', '광고기획'], 'linear-gradient(135deg, #be185d, #db2777)'),
  ('designerjob', '디자이너잡', 'http://www.designerjob.co.kr', 'specialized', '시각, 산업, 인테리어 등 모든 디자인 영역 구인구직 전문 사이트.', ARRAY['디자인', '포트폴리오', '인테리어', '시각디자인'], 'linear-gradient(135deg, #db2777, #f472b6)'),
  ('hibrainnet', '하이브레인넷', 'https://www.hibrain.net', 'specialized', '연구직, 대학교수, 공공기관 박사급 인력, R&D 연구소 전문 헤드헌팅 플랫폼.', ARRAY['교수임용', '박사연구원', '연구소채용'], 'linear-gradient(135deg, #1e3a8a, #3b82f6)'),
  ('phdkim', '김박사넷', 'https://phdkim.net', 'specialized', '이공계 대학원 정보 및 연구소, 교수진 평판 조회 서비스와 이공계 전문 연구원 채용 제공.', ARRAY['이공계대학원', '연구소매칭', '대학원연구실'], 'linear-gradient(135deg, #312e81, #4f46e5)'),
  ('nurscape', '너스케입', 'https://www.nurscape.net', 'specialized', '국내 최대 간호사 전문 지식 커뮤니티 및 병의원 간호 직무 채용 1위 플랫폼.', ARRAY['간호사', '의료원채용', '병원구인'], 'linear-gradient(135deg, #0d9488, #0f766e)'),
  ('hunjangmaeul', '훈장마을', 'https://www.hunjang.com', 'specialized', '학원 강사, 공부방, 학원 운영진 채용 및 학원 교육 사업 전문 구인구직 플랫폼.', ARRAY['학원강사', '과외선생님', '학원운영'], 'linear-gradient(135deg, #b45309, #f59e0b)');
