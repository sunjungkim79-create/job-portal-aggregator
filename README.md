# JobHub - 국내 취업 사이트 모음 서비스 (Premium Static Web App)

국내의 다양한 취업 사이트들을 분류(종합 포털, IT/스타트업, 프리랜서, 분야별 특화 등)별로 모아보고, 검색하고, 나만의 즐겨찾기 목록을 관리할 수 있는 무서버(Serverless) 기반 웹 서비스입니다.

## 기술 스택
- **프론트엔드**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **아이콘**: Lucide Icons (CDN)
- **폰트**: Google Fonts (Outfit & Inter)
- **보안 및 DB (계획)**: Supabase PostgreSQL, Supabase RLS 정책 (조회 전용 anon key)
- **호스팅 및 배포 (계획)**: Cloudflare Pages & Global CDN 연동

## 주요 기능
1. **실시간 검색**: 사이트명, 설명, 태그(#개발자, #아르바이트 등)를 실시간으로 검색.
2. **카테고리 필터링**: 직관적인 아이콘으로 디자인된 탭을 통해 업종/분야별 빠른 필터링.
3. **즐겨찾기(북마크)**: 자주 찾는 취업 사이트를 로컬 저장소(`localStorage`)에 저장하고 슬라이드 아웃 사이드바로 언제든 확인 가능 (추후 Supabase DB 연동 예정).
4. **테마 모드**: 프리엄 다크 모드 및 라이트 모드 전환 기능 지원 (로컬 저장소 저장).
5. **글래스모피즘(Glassmorphism) UI**: 부드러운 블러 필터 및 그라데이션 광원 효과를 적용한 모던한 웹 디자인.

## 디렉토리 구조
```
job-portal-aggregator/
├── index.html        # 레이아웃 마크업
├── styles.css        # HSL 색상 변수, 다크모드, 반응형 및 모션 스타일링
├── app.js            # 상태 관리, 필터링 및 즐겨찾기 프론트엔드 제어 로직
├── mockData.js       # 국내 30여 개 대표 구인구직 사이트 데이터 목록
└── README.md         # 문서
```

## 실행 방법
1. 본 프로젝트는 정적 사이트로 빌드가 필요 없습니다. `index.html` 파일을 브라우저로 직접 더블클릭하여 열거나, VS Code의 `Live Server` 확장을 통해 띄울 수 있습니다.
2. 브라우저에서 테마 토글, 실시간 검색, 즐겨찾기 추가 및 사이트 바로가기 버튼 등의 동작을 확인해 보세요.
