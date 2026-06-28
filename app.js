// ============================================================
// Supabase Configuration
// ============================================================
// 본인의 Supabase Project URL 및 Anon Key로 변경해 주세요.
// 예: url: 'https://xyz.supabase.co', anonKey: 'eyJhbGci...'
const SUPABASE_CONFIG = {
  url: window.SUPABASE_URL || 'https://your-project-id.supabase.co',
  anonKey: window.SUPABASE_ANON_KEY || 'your-supabase-anon-key'
};

// ============================================================
// Fallback Mock Data (Supabase 연결 실패 시 로컬에서 구동됨)
// ============================================================
const FALLBACK_CATEGORIES = [
  { name: '전체', slug: 'all', icon: 'layout-grid' },
  { name: '종합 포털', slug: 'general', icon: 'briefcase' },
  { name: 'IT / 스타트업', slug: 'it-startup', icon: 'code-2' },
  { name: '경력 / 헤드헌팅', slug: 'professional', icon: 'trending-up' },
  { name: '공공기관 / 공기업', slug: 'public', icon: 'landmark' },
  { name: '프리랜서 / 외주', slug: 'freelance', icon: 'user-check' },
  { name: '아르바이트', slug: 'parttime', icon: 'clock' },
  { name: '분야별 특화', slug: 'specialized', icon: 'pocket' }
];

const FALLBACK_SITES = [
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
    description: '기술 스택별 채용 공고 검색이 가능한 개발자 전문 채용 플랫폼. 직무 가이드북 제공.',
    tags: ['개발자', '기술스택', '코딩테스트', 'IT'],
    gradient: 'linear-gradient(135deg, #059669, #34d399)'
  },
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
    id: 'worknet',
    name: '워크넷',
    url: 'https://www.work.go.kr',
    category: 'public',
    description: '고용노동부가 공식적으로 운영하는 취업 지원 대표 포털. 지역별 강소기업 및 구직 상담 지원.',
    tags: ['고용노동부', '정부운영', '강소기업', '직업심리검사'],
    gradient: 'linear-gradient(135deg, #0f766e, #14b8a6)'
  },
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
    id: 'albamon',
    name: '알바몬',
    url: 'https://www.albamon.com',
    category: 'parttime',
    description: '국내 최대 아르바이트 전문 포털. 청소년, 단기 알바, 거주지 기준 역세권 알바 지도 제공.',
    tags: ['단기알바', '역세권지도', '알바급여계산'],
    gradient: 'linear-gradient(135deg, #ea580c, #f97316)'
  }
];

// ============================================================
// State Management
// ============================================================
let state = {
  currentCategory: 'all',
  searchQuery: '',
  bookmarks: JSON.parse(localStorage.getItem('jobhub_bookmarks')) || [],
  theme: localStorage.getItem('jobhub_theme') || 'dark',
  categories: [],
  sites: [],
  isSupabaseConnected: false
};

// DOM Elements
const elements = {
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  sunIcon: document.getElementById('sunIcon'),
  moonIcon: document.getElementById('moonIcon'),
  bookmarkSidebarToggleBtn: document.getElementById('bookmarkSidebarToggleBtn'),
  bookmarkCount: document.getElementById('bookmarkCount'),
  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  categoryTabs: document.getElementById('categoryTabs'),
  siteCount: document.getElementById('siteCount'),
  sitesGrid: document.getElementById('sitesGrid'),
  noResults: document.getElementById('noResults'),
  bookmarkSidebar: document.getElementById('bookmarkSidebar'),
  sidebarBackdrop: document.getElementById('sidebarBackdrop'),
  closeSidebarBtn: document.getElementById('closeSidebarBtn'),
  bookmarkList: document.getElementById('bookmarkList'),
  emptyBookmarkState: document.getElementById('emptyBookmarkState')
};

// Fetch data from Supabase REST API
async function fetchDatabaseData() {
  const isDefaultCredentials = 
    SUPABASE_CONFIG.url.includes('your-project-id') || 
    SUPABASE_CONFIG.anonKey.includes('your-supabase-anon-key');

  if (isDefaultCredentials) {
    console.warn('Supabase URL/Key가 설정되지 않아 로컬 로드맵 데이터를 사용합니다.');
    state.categories = FALLBACK_CATEGORIES;
    state.sites = FALLBACK_SITES;
    state.isSupabaseConnected = false;
    return;
  }

  const headers = {
    'apikey': SUPABASE_CONFIG.anonKey,
    'Authorization': `Bearer ${SUPABASE_CONFIG.anonKey}`,
    'Content-Type': 'application/json'
  };

  try {
    // 1. Fetch Categories (sort_order 기준 오름차순 정렬)
    const catResponse = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/job_categories?select=*&order=sort_order.asc`, { headers });
    if (!catResponse.ok) throw new Error('Categories fetch failed');
    const categoriesData = await catResponse.json();
    
    // '전체' 카테고리를 처음에 수동 삽입
    state.categories = [
      { name: '전체', slug: 'all', icon: 'layout-grid' },
      ...categoriesData
    ];

    // 2. Fetch Sites (is_active 가 true 인 항목만 가져옴)
    const siteResponse = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/job_sites?select=*&is_active=eq.true&order=name.asc`, { headers });
    if (!siteResponse.ok) throw new Error('Sites fetch failed');
    state.sites = await siteResponse.json();
    
    state.isSupabaseConnected = true;
    console.log('Supabase Database Connected Successfully.');
  } catch (error) {
    console.error('Supabase 연동 실패. 로컬 백업 데이터를 로드합니다.', error);
    state.categories = FALLBACK_CATEGORIES;
    state.sites = FALLBACK_SITES;
    state.isSupabaseConnected = false;
  }
}

// Initialize Application
async function init() {
  // 1. Set Initial Theme
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcons();

  // 2. Load Data from Database (or Fallback)
  showLoadingState();
  await fetchDatabaseData();

  // 3. Render Categories Tab
  renderCategoryTabs();

  // 4. Render Site Cards
  renderSiteCards();

  // 5. Update Bookmark Badges & List
  updateBookmarksUI();

  // 6. Set up Event Listeners
  setupEventListeners();

  // 7. Initialize Lucide Icons
  lucide.createIcons();
}

// Show Loading State in Grid
function showLoadingState() {
  elements.sitesGrid.innerHTML = `
    <div class="loading-state" style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
      <p style="font-size: 16px;">데이터를 불러오는 중입니다...</p>
    </div>
  `;
}

// Render Categories Bar
function renderCategoryTabs() {
  elements.categoryTabs.innerHTML = state.categories.map(cat => `
    <button class="category-tab ${state.currentCategory === cat.slug ? 'active' : ''}" data-slug="${cat.slug}">
      <i data-lucide="${cat.icon}"></i>
      <span>${cat.name}</span>
    </button>
  `).join('');
}

// Get initials for placeholder logo
function getInitials(name) {
  if (!name) return '?';
  const char = name.trim().charAt(0);
  return char.toUpperCase();
}

// Render Grid of Job Sites
function renderSiteCards() {
  // Filter Sites
  const filteredSites = state.sites.filter(site => {
    // Category Filter
    const matchesCategory = state.currentCategory === 'all' || site.category === state.currentCategory;

    // Search Query Filter (Checks ID, Name, Description, and Tags)
    const query = state.searchQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      site.id.toLowerCase().includes(query) ||
      site.name.toLowerCase().includes(query) ||
      (site.description && site.description.toLowerCase().includes(query)) ||
      (site.tags && site.tags.some(tag => tag.toLowerCase().includes(query))) ||
      state.categories.find(cat => cat.slug === site.category)?.name.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  // Update Count Badge
  elements.siteCount.textContent = filteredSites.length;

  // Handle empty state
  if (filteredSites.length === 0) {
    elements.sitesGrid.style.display = 'none';
    elements.noResults.style.display = 'block';
  } else {
    elements.sitesGrid.style.display = 'grid';
    elements.noResults.style.display = 'none';

    // Render Cards
    elements.sitesGrid.innerHTML = filteredSites.map(site => {
      const isBookmarked = state.bookmarks.includes(site.id);
      const catName = state.categories.find(c => c.slug === site.category)?.name || site.category;

      return `
        <article class="site-card" data-id="${site.id}">
          <button class="card-bookmark-btn ${isBookmarked ? 'active' : ''}" aria-label="즐겨찾기 토글" onclick="toggleBookmark('${site.id}')">
            <i data-lucide="star"></i>
          </button>
          <div class="card-header-area">
            <div class="logo-placeholder" style="background: ${site.gradient || 'linear-gradient(135deg, #64748b, #94a3b8)'}">
              ${getInitials(site.name)}
            </div>
            <div>
              <span class="category-badge badge-${site.category}">${catName}</span>
              <h3 class="site-title">${site.name}</h3>
            </div>
          </div>
          <p class="site-desc">${site.description || ''}</p>
          <div class="card-tags">
            ${site.tags ? site.tags.map(tag => `<span class="card-tag">#${tag}</span>`).join('') : ''}
          </div>
          <div class="card-action-area">
            <a href="${site.url}" target="_blank" rel="noopener noreferrer" class="visit-btn">
              <span>바로가기</span>
              <i data-lucide="external-link"></i>
            </a>
          </div>
        </article>
      `;
    }).join('');

    // Re-trigger icon rendering for dynamically created cards
    lucide.createIcons();
  }
}

// Toggle Bookmark Status
window.toggleBookmark = function(siteId) {
  const index = state.bookmarks.indexOf(siteId);
  if (index > -1) {
    state.bookmarks.splice(index, 1);
  } else {
    state.bookmarks.push(siteId);
  }
  
  // Save to LocalStorage
  localStorage.setItem('jobhub_bookmarks', JSON.stringify(state.bookmarks));
  
  // Update UI Elements
  updateBookmarksUI();
  
  // Re-render only cards to reflect bookmark state without losing scroll
  const cards = document.querySelectorAll('.site-card');
  cards.forEach(card => {
    const id = card.getAttribute('data-id');
    const starBtn = card.querySelector('.card-bookmark-btn');
    if (id === siteId && starBtn) {
      if (state.bookmarks.includes(siteId)) {
        starBtn.classList.add('active');
      } else {
        starBtn.classList.remove('active');
      }
    }
  });
};

// Update Bookmark Counter and Sidebar List
function updateBookmarksUI() {
  const count = state.bookmarks.length;
  elements.bookmarkCount.textContent = count;

  if (count === 0) {
    elements.bookmarkList.style.display = 'none';
    elements.emptyBookmarkState.style.display = 'block';
  } else {
    elements.bookmarkList.style.display = 'flex';
    elements.emptyBookmarkState.style.display = 'none';

    // Filter bookmarks list from available sites
    const bookmarkedSites = state.sites.filter(site => state.bookmarks.includes(site.id));
    
    elements.bookmarkList.innerHTML = bookmarkedSites.map(site => `
      <div class="bookmark-item">
        <div class="logo-placeholder" style="background: ${site.gradient || 'linear-gradient(135deg, #64748b, #94a3b8)'}; width: 32px; height: 32px; font-size: 14px; border-radius: 8px;">
          ${getInitials(site.name)}
        </div>
        <div class="bookmark-item-info">
          <div class="bookmark-item-title">${site.name}</div>
          <a href="${site.url}" target="_blank" rel="noopener noreferrer" class="bookmark-item-link">바로가기 &rarr;</a>
        </div>
        <button class="remove-bookmark-btn" onclick="toggleBookmark('${site.id}')" aria-label="즐겨찾기 취소">
          <i data-lucide="trash-2"></i>
        </button>
      </div>
    `).join('');
    
    lucide.createIcons();
  }
}

// Setup Event Listeners
function setupEventListeners() {
  // Theme Toggle Button
  elements.themeToggleBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('jobhub_theme', state.theme);
    updateThemeIcons();
  });

  // Search Input Handler (Live Search)
  elements.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    
    if (state.searchQuery.trim().length > 0) {
      elements.clearSearchBtn.style.display = 'flex';
    } else {
      elements.clearSearchBtn.style.display = 'none';
    }
    
    renderSiteCards();
  });

  // Clear Search Button
  elements.clearSearchBtn.addEventListener('click', () => {
    elements.searchInput.value = '';
    state.searchQuery = '';
    elements.clearSearchBtn.style.display = 'none';
    renderSiteCards();
    elements.searchInput.focus();
  });

  // Category Tabs Click
  elements.categoryTabs.addEventListener('click', (e) => {
    const tabButton = e.target.closest('.category-tab');
    if (!tabButton) return;

    const slug = tabButton.getAttribute('data-slug');
    state.currentCategory = slug;

    // Toggle active classes
    document.querySelectorAll('.category-tab').forEach(btn => {
      btn.classList.remove('active');
    });
    tabButton.classList.add('active');

    renderSiteCards();
  });

  // Sidebar Open
  elements.bookmarkSidebarToggleBtn.addEventListener('click', openSidebar);

  // Sidebar Close
  elements.closeSidebarBtn.addEventListener('click', closeSidebar);
  elements.sidebarBackdrop.addEventListener('click', closeSidebar);
}

// Sidebar Helpers
function openSidebar() {
  elements.bookmarkSidebar.classList.add('open');
  elements.sidebarBackdrop.classList.add('active');
}

function closeSidebar() {
  elements.bookmarkSidebar.classList.remove('open');
  elements.sidebarBackdrop.classList.remove('active');
}

// Update Theme Icons Visibility
function updateThemeIcons() {
  if (state.theme === 'dark') {
    elements.sunIcon.style.display = 'block';
    elements.moonIcon.style.display = 'none';
  } else {
    elements.sunIcon.style.display = 'none';
    elements.moonIcon.style.display = 'block';
  }
}

// Run App on Load
document.addEventListener('DOMContentLoaded', init);
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  init();
}
