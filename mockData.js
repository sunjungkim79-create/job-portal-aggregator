const JOB_CATEGORIES = [
  { name: '전체', slug: 'all', icon: 'layout-grid' },
  { name: '종합 포털', slug: 'general', icon: 'briefcase' },
  { name: 'IT / 스타트업', slug: 'it-startup', icon: 'code-2' },
  { name: '경력 / 헤드헌팅', slug: 'professional', icon: 'trending-up' },
  { name: '공공기관 / 공기업', slug: 'public', icon: 'landmark' },
  { name: '프리랜서 / 외주', slug: 'freelance', icon: 'user-check' },
  { name: '아르바이트', slug: 'parttime', icon: 'clock' },
  { name: '분야별 특화', slug: 'specialized', icon: 'pocket' }
];

const JOB_SITES = [
  // 1. 종합 포털
  {
    id: 'saramin',
    name: '사람인',
    url: 'https://www.saramin.co.kr',
    category: 'general',
    description: '국내 최대 규모의 채용 플랫폼. AI 기반 맞춤형 공고 추천과 기업 분석 리포트 제공.',
    tags: ['공채', '인적성', '이력서', 'AI추천'],
    gradient: 'linear-gradient(135deg, #1e40af, #3b82f6)'
  },
  {
    id: 'jobkorea',
    name: '잡코리아',
    url: 'https://www.jobkorea.co.kr',
    category: 'general',
    description: '대기업 공채부터 중소기업 채용 정보까지 방대한 채용 공고와 합격 자기소개서 데이터 보유.',
    tags: ['대기업', '공채', '연봉정보', '합격자소서'],
    gradient: 'linear-gradient(135deg, #ea580c, #f97316)'
  },
  {
    id: 'incruit',
    name: '인크루트',
    url: 'https://www.incruit.com',
    category: 'general',
    description: '국내 최초의 구인구직 사이트. 다양한 공채 달력과 취업 가이드, 연봉 계산기 제공.',
    tags: ['공채달력', '연봉계산기', '맞춤채용'],
    gradient: 'linear-gradient(135deg, #1f2937, #4b5563)'
  },
  {
    id: 'career',
    name: '커리어',
    url: 'https://www.career.co.kr',
    category: 'general',
    description: '개인 및 기업을 위한 종합 매칭 서비스. 채용 대행 및 지자체 일자리 지원 서비스 운영.',
    tags: ['채용대행', '일자리센터', '정부지원'],
    gradient: 'linear-gradient(135deg, #0369a1, #0ea5e9)'
  },

  // 2. IT / 스타트업
  {
    id: 'wanted',
    name: '원티드',
    url: 'https://www.wanted.co.kr',
    category: 'it-startup',
    description: '지인 추천 및 합격 보상금(합격자 50만원) 기반의 IT/스타트업/전문직 커리어 매칭 포털.',
    tags: ['IT직군', '보상금', '스타트업', '이직제안'],
    gradient: 'linear-gradient(135deg, #2563eb, #60a5fa)'
  },
  {
    id: 'jumpit',
    name: '점핏',
    url: 'https://www.jumpit.co.kr',
    category: 'it-startup',
    description: '기술 스택별 채용 공고 검색이 가능한 개발자 전문 채ing 플랫폼. 직무 가이드북 제공.',
    tags: ['개발자', '기술스택', '코딩테스트', 'IT'],
    gradient: 'linear-gradient(135deg, #059669, #34d399)'
  },
  {
    id: 'programmers',
    name: '프로그래머스',
    url: 'https://programmers.co.kr',
    category: 'it-startup',
    description: '개발자 평가 및 매칭 솔루션. 코딩테스트 연습, 개발자 채용 챌린지 프로그램 운영.',
    tags: ['코딩테스트', '개발자교육', '채용챌린지'],
    gradient: 'linear-gradient(135deg, #1e1b4b, #4338ca)'
  },
  {
    id: 'rallit',
    name: '랠릿',
    url: 'https://www.rallit.com',
    category: 'it-startup',
    description: '인프런의 이력서 작성 및 채용 매칭 플랫폼. 포트폴리오 템플릿 및 간편 이력서 지원 기능.',
    tags: ['인프런연동', '포트폴리오', 'IT커리어'],
    gradient: 'linear-gradient(135deg, #0284c7, #38bdf8)'
  },
  {
    id: 'rocketpunch',
    name: '로켓펀치',
    url: 'https://www.rocketpunch.com',
    category: 'it-startup',
    description: '비즈니스 프로필 기반 네트워킹 및 국내 유수의 스타트업 채용 전문 플랫폼.',
    tags: ['스타트업', '네트워킹', '비즈니스프로필'],
    gradient: 'linear-gradient(135deg, #b91c1c, #ef4444)'
  },
  {
    id: 'surfit',
    name: '서핏',
    url: 'https://www.surfit.io',
    category: 'it-startup',
    description: '디자인, 개발, 기획 직군의 전문 지식 아카이빙 커뮤니티 및 맞춤 채용 정보 피드 제공.',
    tags: ['디자이너', '기획자', '트렌드아티클'],
    gradient: 'linear-gradient(135deg, #7c3aed, #a78bfa)'
  },

  // 3. 경력직 / 헤드헌팅 / 평판
  {
    id: 'remember',
    name: '리멤버 커리어',
    url: 'https://career.rememberapp.com',
    category: 'professional',
    description: '국내 최대 비즈니스 포털 리멤버의 채용 스카우트 제안 서비스. 헤드헌터 전용 풀 확보.',
    tags: ['임원급', '스카우트', '비즈니스인맥', '경력직'],
    gradient: 'linear-gradient(135deg, #111827, #374151)'
  },
  {
    id: 'jobplanet',
    name: '잡플래닛',
    url: 'https://www.jobplanet.co.kr',
    category: 'professional',
    description: '전현직 직원의 솔직한 리뷰, 연봉, 면접 정보 기반의 기업 정보 및 맞춤 채용 제안 플랫폼.',
    tags: ['기업리뷰', '면접후기', '실제연봉', '평판조회'],
    gradient: 'linear-gradient(135deg, #15803d, #22c55e)'
  },
  {
    id: 'peoplenjob',
    name: '피플앤잡',
    url: 'https://www.peoplenjob.com',
    category: 'professional',
    description: '외국계 기업 채용 1위 전문 포털. 영문 이력서 가이드 제공 및 글로벌 기업 공고 다수 보유.',
    tags: ['외국계', '영문이력서', '글로벌기업', '헤드헌팅'],
    gradient: 'linear-gradient(135deg, #6d28d9, #8b5cf6)'
  },
  {
    id: 'linkedin',
    name: '링크드인 코리아',
    url: 'https://www.linkedin.com',
    category: 'professional',
    description: '글로벌 커리어 네트워크 및 구인구직 SNS. 중견/대기업 및 외국계 경력직의 비즈니스 채널.',
    tags: ['글로벌네트워크', '커리어SNS', '네트워킹', '프로필제안'],
    gradient: 'linear-gradient(135deg, #0077b5, #00a0dc)'
  },

  // 4. 공공기관 / 공기업
  {
    id: 'worknet',
    name: '워크넷',
    url: 'https://www.work.go.kr',
    category: 'public',
    description: '고용노동부가 공식적으로 운영하는 취업 지원 대표 포털. 지역별 강소기업 및 구직 상담 지원.',
    tags: ['고용노동부', '정부운영', '강소기업', '직업심리검사'],
    gradient: 'linear-gradient(135deg, #0f766e, #14b8a6)'
  },
  {
    id: 'jobalio',
    name: '잡알리오',
    url: 'https://job.alio.go.kr',
    category: 'public',
    description: '기획재정부 주관으로 전국의 공기업, 준정부기관, 기타 공공기관의 공식 채용 공고를 통합 관리.',
    tags: ['공기업', '공공기관', '기획재정부', '공식공고'],
    gradient: 'linear-gradient(135deg, #0369a1, #38bdf8)'
  },
  {
    id: 'gojobs',
    name: '나라일터',
    url: 'https://www.gojobs.go.kr',
    category: 'public',
    description: '인사혁신처 운영 공무원 채용, 개방형 직위, 지자체 임기제 및 대체인력 통합 채용 정보 제공.',
    tags: ['인사혁신처', '임기제공무원', '공공일자리'],
    gradient: 'linear-gradient(135deg, #4338ca, #6366f1)'
  },

  // 5. 프리랜서 / 외주
  {
    id: 'wishket',
    name: '위시켓',
    url: 'https://www.wishket.com',
    category: 'freelance',
    description: '국내 1위 IT 아웃소싱 플랫폼. 개발자, 디자이너 대상 에스크로 및 계약 안심 보호 장치 운영.',
    tags: ['IT외주', '개발계약', '안심결제', '프리랜서'],
    gradient: 'linear-gradient(135deg, #1d4ed8, #2563eb)'
  },
  {
    id: 'kmong',
    name: '크몽',
    url: 'https://kmong.com',
    category: 'freelance',
    description: 'IT/디자인/마케팅/번역 등 다양한 비즈니스 재능 마켓플레이스로서 신속한 외주 거래 제공.',
    tags: ['재능마켓', '외주구매', '긱이코노미', '디자인'],
    gradient: 'linear-gradient(135deg, #b45309, #d97706)'
  },
  {
    id: 'soomgo',
    name: '숨고',
    url: 'https://soomgo.com',
    category: 'freelance',
    description: '비즈니스 외 레슨, 인테리어, 생활 서비스 등 1:1 견적서 기반 매칭 긱 워킹 포털.',
    tags: ['매칭플랫폼', '견적요청', '생활서비스'],
    gradient: 'linear-gradient(135deg, #0891b2, #06b6d4)'
  },
  {
    id: 'elancer',
    name: '이랜서',
    url: 'https://www.elancer.co.kr',
    category: 'freelance',
    description: 'IT 전문 프리랜서 매칭 및 대형 프로젝트 파견/상주 프리랜서 소싱 전문 사이트.',
    tags: ['파견개발', '상주프리랜서', '대형SI'],
    gradient: 'linear-gradient(135deg, #0f172a, #1e293b)'
  },

  // 6. 아르바이트
  {
    id: 'albamon',
    name: '알바몬',
    url: 'https://www.albamon.com',
    category: 'parttime',
    description: '국내 최대 아르바이트 전문 포털. 청소년, 단기 알바, 거주지 기준 역세권 알바 지도 제공.',
    tags: ['단기알바', '역세권지도', '알바급여계산'],
    gradient: 'linear-gradient(135deg, #ea580c, #f97316)'
  },
  {
    id: 'albaheaven',
    name: '알바천국',
    url: 'https://www.alba.co.kr',
    category: 'parttime',
    description: '알바몬과 국내 시장을 양분하는 주요 아르바이트 포털. 전자근로계약서 및 평판 서비스 지원.',
    tags: ['근로계약서', '단기알바', '맞춤일자리'],
    gradient: 'linear-gradient(135deg, #ca8a04, #eab308)'
  },
  {
    id: 'daangnalba',
    name: '당근알바',
    url: 'https://www.daangn.com',
    category: 'parttime',
    description: '당근마켓 앱 내의 동네 반경 기반 구인구직 서비스로 단기 서빙, 가사도우미 등 생활 구인 활발.',
    tags: ['동네알바', '생활구인', '간편지원'],
    gradient: 'linear-gradient(135deg, #c2410c, #ea580c)'
  },

  // 7. 분야별 특화
  {
    id: 'worker',
    name: '건설워커',
    url: 'http://www.worker.co.kr',
    category: 'specialized',
    description: '국내 건설, 건축, 토목, 플랜트, 엔지니어링 업계 전문 채용 1위 포털.',
    tags: ['건설', '건축설계', '토목엔지니어링', '플랜트'],
    gradient: 'linear-gradient(135deg, #1d4ed8, #1e3a8a)'
  },
  {
    id: 'mediajob',
    name: '미디어잡',
    url: 'http://www.mediajob.co.kr',
    category: 'specialized',
    description: '방송, 미디어, 광고, 언론 분야 전문 채용 정보 및 포트폴리오 매칭 서비스.',
    tags: ['PD/작가', '미디어편집', '아나운서', '광고기획'],
    gradient: 'linear-gradient(135deg, #be185d, #db2777)'
  },
  {
    id: 'designerjob',
    name: '디자이너잡',
    url: 'http://www.designerjob.co.kr',
    category: 'specialized',
    description: '시각, 산업, 인테리어 등 모든 디자인 영역 구인구직 전문 사이트.',
    tags: ['디자인', '포트폴리오', '인테리어', '시각디자인'],
    gradient: 'linear-gradient(135deg, #db2777, #f472b6)'
  },
  {
    id: 'hibrainnet',
    name: '하이브레인넷',
    url: 'https://www.hibrain.net',
    category: 'specialized',
    description: '연구직, 대학교수, 공공기관 박사급 인력, R&D 연구소 전문 헤드헌팅 플랫폼.',
    tags: ['교수임용', '박사연구원', '연구소채용'],
    gradient: 'linear-gradient(135deg, #1e3a8a, #3b82f6)'
  },
  {
    id: 'phdkim',
    name: '김박사넷',
    url: 'https://phdkim.net',
    category: 'specialized',
    description: '이공계 대학원 정보 및 연구소, 교수진 평판 조회 서비스와 이공계 전문 연구원 채용 제공.',
    tags: ['이공계대학원', '연구소매칭', '대학원연구실'],
    gradient: 'linear-gradient(135deg, #312e81, #4f46e5)'
  },
  {
    id: 'nurscape',
    name: '너스케입',
    url: 'https://www.nurscape.net',
    category: 'specialized',
    description: '국내 최대 간호사 전문 지식 커뮤니티 및 병의원 간호 직무 채용 1위 플랫폼.',
    tags: ['간호사', '의료원채용', '병원구인'],
    gradient: 'linear-gradient(135deg, #0d9488, #0f766e)'
  },
  {
    id: 'hunjangmaeul',
    name: '훈장마을',
    url: 'https://www.hunjang.com',
    category: 'specialized',
    description: '학원 강사, 공부방, 학원 운영진 채용 및 학원 교육 사업 전문 구인구직 플랫폼.',
    tags: ['학원강사', '과외선생님', '학원운영'],
    gradient: 'linear-gradient(135deg, #b45309, #f59e0b)'
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { JOB_CATEGORIES, JOB_SITES };
}
