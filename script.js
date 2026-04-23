/* ============================================================
   GROOVE CAFÉ — Main JavaScript
   ============================================================ */

// ─── Page load fade-in ────────────────────────────────────
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// ─── Navbar scroll ────────────────────────────────────────
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;

  if (navbar && !navbar.classList.contains('scrolled-force')) {
    navbar.classList.toggle('scrolled', y > 60);
  }

  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('visible', y > 500);
  }
});

// ─── Scroll to top ────────────────────────────────────────
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── Mobile menu ──────────────────────────────────────────
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileClose = document.querySelector('.mobile-menu-close');
const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

function openMenu() {
  mobileMenu?.classList.add('open');
  hamburger?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  mobileMenu?.classList.remove('open');
  hamburger?.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger?.addEventListener('click', openMenu);
mobileClose?.addEventListener('click', closeMenu);
mobileLinks.forEach(a => a.addEventListener('click', closeMenu));

// Close on backdrop click
mobileMenu?.addEventListener('click', e => {
  if (e.target === mobileMenu) closeMenu();
});

// ─── Active nav link ──────────────────────────────────────
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === page || (page === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// ─── Intersection observer for animations ─────────────────
const io = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
);

document.querySelectorAll('.fade-up, .fade-left, .fade-right, .stagger-group')
  .forEach(el => io.observe(el));

// ─── Counter animation ────────────────────────────────────
function animateCount(el, target, isDecimal) {
  const start = performance.now();
  const duration = 1800;

  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = p < .5 ? 2 * p * p : -1 + (4 - 2 * p) * p;
    const val = eased * target;
    el.textContent = isDecimal ? val.toFixed(1) : Math.floor(val).toLocaleString();
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
  }

  requestAnimationFrame(tick);
}

const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const raw = el.dataset.target;
      const isDecimal = raw.includes('.');
      animateCount(el, parseFloat(raw), isDecimal);
      counterIO.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterIO.observe(el));

// ─── Menu category filter ─────────────────────────────────
const catBtns = document.querySelectorAll('.cat-btn');
const menuCards = document.querySelectorAll('.menu-card[data-cat]');

if (catBtns.length) {
  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.cat;

      menuCards.forEach(card => {
        const show = cat === 'all' || card.dataset.cat === cat;
        if (show) {
          card.style.display = '';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            if (card.dataset.cat !== cat && cat !== 'all') {
              card.style.display = 'none';
            }
          }, 280);
        }
      });
    });
  });

  // Init transition styles
  menuCards.forEach(card => {
    card.style.transition = 'opacity .28s ease, transform .28s ease';
  });
}

// ─── Ticker duplication for seamless loop ─────────────────
const tickerTrack = document.querySelector('.ticker-track');
if (tickerTrack) {
  tickerTrack.innerHTML += tickerTrack.innerHTML;
}

// ─── Hero parallax (subtle) ───────────────────────────────
const heroRecord = document.querySelector('.hero-record');
if (heroRecord) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          heroRecord.style.transform =
            `translateY(calc(-50% + ${y * 0.25}px))`;
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ─── Smooth page transitions ──────────────────────────────
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') ||
      href.startsWith('mailto') || href.startsWith('tel')) return;

  link.addEventListener('click', e => {
    e.preventDefault();
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity .3s ease';
    setTimeout(() => { window.location.href = href; }, 280);
  });
});

/* ============================================================
   NEW ADDITIONS — Menu Data · Search · Modal
   ============================================================ */

// ─── Menu data (id → modal content) ──────────────────────
const menuData = {
  'groove-latte': {
    name: 'Groove Latte', nameKr: '그루브 라테', cat: 'Coffee',
    badge: 'Signature', price: '₩ 7,500',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    desc: '직접 로스팅한 에티오피아 예가체프 원두로 내린 에스프레소와 부드러운 오트밀크의 완벽한 조화. 은은하게 퍼지는 헤이즐넛 향과 벨벳처럼 매끄러운 질감이 Groove Café만의 시그니처를 만들어냅니다.',
    allergen: '우유(오트밀크 대체 가능), 대두'
  },
  'espresso': {
    name: 'Espresso', nameKr: '에스프레소', cat: 'Coffee',
    price: '₩ 4,500',
    img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
    desc: '에티오피아 예가체프와 콜롬비아 수프리모를 블렌딩하여 직접 로스팅한 원두를 사용합니다. 묵직하고 진한 바디감과 은은한 과일 향의 조화가 일품인 싱글 에스프레소.',
    allergen: '해당 없음'
  },
  'cold-brew': {
    name: 'Cold Brew', nameKr: '콜드 브루', cat: 'Coffee',
    price: '₩ 7,000',
    img: 'https://images.unsplash.com/photo-1509042239860-f519d6859626?auto=format&fit=crop&w=800&q=80',
    desc: '24시간 저온에서 천천히 추출한 콜드 브루. 쓴맛은 최소화하고 달콤하면서도 깊은 풍미를 극대화했습니다. 부드럽게 넘어가는 뒷맛이 오래도록 여운을 남깁니다.',
    allergen: '해당 없음'
  },
  'americano': {
    name: 'Americano', nameKr: '아메리카노', cat: 'Coffee',
    price: '₩ 5,000',
    img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    desc: '깔끔하고 진한 더블 에스프레소에 정제수를 더한 클래식 아메리카노. 원두 본연의 복합적인 향미를 가장 순수하게 즐길 수 있는 메뉴.',
    allergen: '해당 없음'
  },
  'caramel-macchiato': {
    name: 'Caramel Macchiato', nameKr: '카라멜 마끼아또', cat: 'Coffee',
    price: '₩ 7,500',
    img: 'https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?auto=format&fit=crop&w=800&q=80',
    desc: '부드러운 바닐라 시럽 위에 스팀밀크를 올리고, 에스프레소를 샷으로 마무리한 후 홈메이드 카라멜 소스를 아낌없이 얹었습니다. 달콤함 속에 에스프레소의 쌉싸름함이 절묘하게 어우러집니다.',
    allergen: '우유, 대두'
  },
  'flat-white': {
    name: 'Flat White', nameKr: '플랫 화이트', cat: 'Coffee',
    price: '₩ 6,500',
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    desc: '리스트레토 더블 에스프레소 위에 아주 얇고 섬세한 마이크로폼 밀크를 부어 만드는 호주식 커피. 라테보다 작고 진하며 커피 본연의 맛을 훨씬 강하게 느낄 수 있습니다.',
    allergen: '우유'
  },
  'vinyl-matcha': {
    name: 'Vinyl Matcha', nameKr: '바이닐 말차', cat: 'Non-Coffee',
    badge: 'Signature', price: '₩ 8,000',
    img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    desc: '교토 우지산 최고급 의식용 말차(ceremonial grade)와 홋카이도 유기농 전지우유를 블렌딩했습니다. 진하고 선명한 녹색, 쌉싸름하면서도 감칠맛 나는 깊이가 일반 말차 라테와 확연히 다릅니다.',
    allergen: '우유'
  },
  'barley-latte': {
    name: 'Roasted Barley Latte', nameKr: '구수한 보리 라테', cat: 'Non-Coffee',
    price: '₩ 7,000',
    img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    desc: '국내산 보리를 직접 강하게 볶아 우려낸 진한 보리차와 크리미한 스팀밀크의 조화. 익숙하면서도 낯선 한국적 감성의 라테로, 처음 마셔본 손님들이 가장 놀라는 메뉴 중 하나입니다.',
    allergen: '우유, 글루텐'
  },
  'strawberry-milk': {
    name: 'Strawberry Milk', nameKr: '딸기 우유', cat: 'Non-Coffee',
    price: '₩ 8,000',
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    desc: '매일 아침 공수한 제철 딸기로 당일 만든 홈메이드 딸기청과 신선한 우유를 직접 섞어드립니다. 인공 색소나 향료 없이 딸기 본연의 새콤달콤함을 그대로 담았습니다.',
    allergen: '우유'
  },
  'earl-grey': {
    name: 'Earl Grey Latte', nameKr: '얼그레이 라테', cat: 'Non-Coffee',
    price: '₩ 7,500',
    img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    desc: '런던의 명가 Fortnum & Mason 얼그레이 찻잎을 스팀밀크로 직접 우려냅니다. 베르가못의 화사한 향과 홍차의 깊은 맛, 부드러운 밀크폼이 층층이 어우러지는 우아한 한 잔.',
    allergen: '우유'
  },
  'club-sandwich': {
    name: 'Groove Club Sandwich', nameKr: '그루브 클럽 샌드위치', cat: 'Food',
    badge: 'Best', price: '₩ 13,000',
    img: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=800&q=80',
    desc: '매일 아침 직접 구운 치아바타에 48시간 마리네이드한 훈제 치킨, 아보카도, 루꼴라, 선드라이 토마토를 가득 채웠습니다. 홈메이드 바질 마요네즈가 모든 재료를 하나로 완성시킵니다.',
    allergen: '밀, 달걀, 대두, 우유'
  },
  'granola-bowl': {
    name: 'Granola Bowl', nameKr: '그래놀라 볼', cat: 'Food',
    price: '₩ 11,000',
    img: 'https://images.unsplash.com/photo-1543352634-99a5d50ae78e?auto=format&fit=crop&w=800&q=80',
    desc: '오트, 견과류, 꿀을 배합해 매일 직접 구운 그래놀라에 그릭 요거트를 베이스로 깔고, 당일 수급한 계절 과일을 듬뿍 올렸습니다. 건강하면서도 포만감 있는 브런치 메뉴.',
    allergen: '우유, 견과류, 글루텐'
  },
  'cheese-toast': {
    name: 'Triple Cheese Toast', nameKr: '트리플 치즈 토스트', cat: 'Food',
    price: '₩ 9,000',
    img: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80',
    desc: '에멘탈, 그뤼에르, 체다 세 가지 치즈를 두껍게 얹은 사워도우 토스트를 오븐에 노릇하게 구워냅니다. 로즈마리 허브버터와 함께 제공되며, 커피와 최고의 궁합을 자랑합니다.',
    allergen: '밀, 우유, 달걀'
  },
  'basque-cake': {
    name: 'B-Side Basque Cake', nameKr: '비사이드 바스크 케이크', cat: 'Dessert',
    badge: 'Signature', price: '₩ 9,000',
    img: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80',
    desc: 'LP 레이블에서 영감을 받아 이름 붙인 Groove Café의 시그니처 디저트. 스페인 바스크 지방의 정통 레시피로 겉은 카라멜라이즈되어 바삭하고, 속은 크리미하게 녹아내리는 식감이 특징입니다.',
    allergen: '우유, 달걀, 밀'
  },
  'creme-brulee': {
    name: 'Crème Brûlée', nameKr: '크렘 브륄레', cat: 'Dessert',
    price: '₩ 10,000',
    img: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=800&q=80',
    desc: '마다가스카르산 바닐라빈이 가득한 정통 프랑스식 크렘 브륄레. 주문 즉시 부탄 토치로 설탕을 카라멜라이즈합니다. 얇은 설탕 크러스트를 깨는 순간의 짜릿함을 즐겨보세요.',
    allergen: '우유, 달걀'
  },
  'dark-brownie': {
    name: 'Dark Chocolate Brownie', nameKr: '다크 초코 브라우니', cat: 'Dessert',
    price: '₩ 8,500',
    img: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=800&q=80',
    desc: '벨기에 발로나 다크 초콜릿(70%)을 아낌없이 사용한 진하고 촉촉한 브라우니. 겉은 살짝 바삭하고 속은 퍼지처럼 녹아드는 식감이 일품입니다. 홈메이드 바닐라 아이스크림과 함께 제공됩니다.',
    allergen: '우유, 달걀, 밀, 대두'
  }
};

// ─── Modal logic ──────────────────────────────────────────
const menuModal   = document.getElementById('menuModal');
const modalClose  = document.getElementById('modalClose');
const modalOverlay = document.querySelector('.modal-overlay');

function openModal(id) {
  const d = menuData[id];
  if (!d || !menuModal) return;

  menuModal.querySelector('#mImg').src      = d.img;
  menuModal.querySelector('#mImg').alt      = d.name;
  menuModal.querySelector('#mCatChip').textContent  = d.cat;
  menuModal.querySelector('#mSigChip').textContent  = d.badge || '';
  menuModal.querySelector('#mSigChip').style.display = d.badge ? '' : 'none';
  menuModal.querySelector('#mTag').textContent       = d.cat;
  menuModal.querySelector('#mTitle').textContent     = d.name;
  menuModal.querySelector('#mTitleKr').textContent   = d.nameKr;
  menuModal.querySelector('#mDesc').textContent      = d.desc;
  menuModal.querySelector('#mPrice').textContent     = d.price;
  menuModal.querySelector('#mAllergen').textContent  = '알레르기: ' + (d.allergen || '');

  menuModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  menuModal?.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.menu-card[data-id]').forEach(card => {
  card.addEventListener('click', () => openModal(card.dataset.id));
});

modalClose?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', closeModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ─── Combined search + category filter ───────────────────
const searchInput  = document.getElementById('menuSearch');
const allCards     = document.querySelectorAll('.menu-card[data-id]');
const noResults    = document.getElementById('noResults');

function filterMenu() {
  const q      = (searchInput?.value || '').toLowerCase().trim();
  const active = document.querySelector('.cat-btn.active')?.dataset.cat || 'all';
  let visible  = 0;

  allCards.forEach(card => {
    const catOk  = active === 'all' || card.dataset.cat === active;
    const termOk = !q || (card.dataset.name || '').toLowerCase().includes(q);
    const show   = catOk && termOk;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  if (noResults) noResults.classList.toggle('show', visible === 0);
}

searchInput?.addEventListener('input', filterMenu);

// Patch existing category buttons to use combined filter
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterMenu();
  });
});
