/**
 * 梯子指南 (tizizhan.org) 全局交互脚本
 * 负责：桌面下拉导航（悬停/点击/键盘/延迟关闭）、移动抽屉菜单、站内快速搜索、
 * 评测筛选、优惠码复制与 Hero 轻微景深交互。关闭 JS 时核心导航与正文仍完全可读。
 */

function copyCode(code, btn) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(code).then(() => {
      showToast(`优惠码 [${code}] 已复制到剪贴板`);
      tempBtnActive(btn);
    }).catch(() => fallbackCopy(code, btn));
  } else {
    fallbackCopy(code, btn);
  }
}

function fallbackCopy(code, btn) {
  const ta = document.createElement('textarea');
  ta.value = code;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(`优惠码 [${code}] 复制成功`);
    tempBtnActive(btn);
  } catch (err) {
    showToast(`请手动复制：${code}`);
  }
  document.body.removeChild(ta);
}

function tempBtnActive(btn) {
  if (!btn) return;
  const original = btn.innerText;
  btn.innerText = '已复制';
  setTimeout(() => { btn.innerText = original; }, 1800);
}

function showToast(msg) {
  let toast = document.getElementById('toastNotice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotice';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }
  toast.innerText = msg;
  toast.classList.add('show');
  clearTimeout(window.__tzToastTimer);
  window.__tzToastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

// 首页机场卡片分类筛选
function filterAirports(category, btn) {
  const pills = document.querySelectorAll('.pill-btn');
  pills.forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const cards = document.querySelectorAll('.airport-card');
  cards.forEach(card => {
    if (category === 'all') {
      card.style.display = '';
    } else {
      const cardCats = card.getAttribute('data-cats') || '';
      card.style.display = cardCats.includes(category) ? '' : 'none';
    }
  });
}

// 评测中心筛选与搜索
window.__reviewFilterState = { cat: 'all', query: '' };

function applyReviewFilters() {
  const container = document.getElementById('reviewsCardsContainer');
  if (!container) return;
  const { cat, query } = window.__reviewFilterState;
  const q = query.trim().toLowerCase();
  const cards = container.querySelectorAll('.review-archive-card, .review-card');
  let visible = 0;

  cards.forEach(card => {
    const cats = (card.getAttribute('data-category') || '').toLowerCase();
    const text = (card.textContent || '').toLowerCase();
    const catMatch = (cat === 'all') || cats.split(/\s+/).includes(cat);
    const queryMatch = !q || text.includes(q);
    const show = catMatch && queryMatch;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  const emptyEl = document.getElementById('reviewsEmptyNotice');
  if (emptyEl) emptyEl.style.display = visible === 0 ? 'block' : 'none';
}

function handleReviewCardsSearch(val) {
  window.__reviewFilterState.query = val || '';
  applyReviewFilters();
}

// 全站搜索内置索引（纯静态无后端依赖）
const TZ_SEARCH_ITEMS = [
  { title: '梯子指南首页 · 热门机场推荐', path: 'index.html', tag: '首页' },
  { title: '梯子推荐与机场选购指南', path: 'topics/index.html', tag: '选购专题' },
  { title: '2026 稳定机场推荐与选购总览', path: 'topics/airport-recommendation.html', tag: '推荐专题' },
  { title: 'AI 工具与海外影音网络指南', path: 'topics/streaming-ai-unlock.html', tag: 'AI/影音' },
  { title: '低价套餐与不限时备用网络选择', path: 'topics/cheap-backup-nodes.html', tag: '性价比' },
  { title: '机场深度评测与套餐对比列表', path: 'reviews/index.html', tag: '机场评测' },
  { title: '快狸 (KuaiLi) 完整评测与八款套餐价格详解', path: 'reviews/kuaili-review.html', tag: '品牌评测' },
  { title: '极连云 (JiLian) 机场评测：¥18/100G 与 600G 不限时', path: 'reviews/jilian-review.html', tag: '品牌评测' },
  { title: '光年梯 (GuangNian) 机场评测：¥18/110G 与 ¥89 年付', path: 'reviews/guangnian-review.html', tag: '品牌评测' },
  { title: '边缘节点 (EdgeNova) 机场评测', path: 'reviews/edgenova-review.html', tag: '品牌评测' },
  { title: '可信云 (Kosing) 机场评测', path: 'reviews/kosing-review.html', tag: '品牌评测' },
  { title: '瞬云 (SYCloud) 不限时按量套餐评测', path: 'reviews/shunyun-review.html', tag: '品牌评测' },
  { title: '机场优惠券与折扣码汇总', path: 'coupons/index.html', tag: '优惠码' },
  { title: '全平台客户端教程与网络知识库', path: 'kb/index.html', tag: '知识库' },
  { title: 'ChatGPT 与 Claude 封号降智与 IP 风控全解', path: 'kb/chatgpt-claude-ip-risk-control.html', tag: 'AI风控' },
  { title: '软路由与 OpenWrt 透明代理实战指南', path: 'kb/router-openwrt-proxy-guide.html', tag: '软路由' },
  { title: 'DNS 泄漏与污染防御指南', path: 'kb/dns-leak-protection.html', tag: '网络安全' },
  { title: 'IPLC vs IEPL vs BGP 公网中转对比', path: 'posts/iplc-vs-iepl-vs-bgp-transit.html', tag: '线路对比' },
  { title: 'Hysteria2 vs VLESS-Reality vs Trojan 协议对比', path: 'posts/hysteria2-vs-vless-reality-vs-trojan.html', tag: '协议对比' },
  { title: 'Clash Verge Rev vs Sing-box vs Surge 客户端对比', path: 'posts/clash-verge-vs-singbox-vs-surge.html', tag: '客户端' },
  { title: '第一次购买机场怎么选？完整新手指南', path: 'kb/first-time-airport-guide.html', tag: '新手入门' },
  { title: '机场月付、年付和一次性套餐费用对照', path: 'posts/monthly-yearly-onetime-comparison.html', tag: '套餐对比' },
  { title: '每月 100GB/200GB/500GB 流量够用多久', path: 'posts/traffic-usage-calculator-guide.html', tag: '流量估算' },
  { title: '机场流量倍率 0.5x / 1x / 2x 扣费详解', path: 'kb/traffic-multiplier-explained.html', tag: '流量倍率' },
  { title: '为什么节点延迟很低但下载速度却很慢', path: 'kb/low-ping-slow-speed-explained.html', tag: '网络原理' },
  { title: '手机热点能连但家庭宽带连不上机场排查', path: 'kb/hotspot-works-broadband-fails.html', tag: '故障排查' },
  { title: '2027 梯子推荐与机场长期选购前瞻指南', path: 'posts/2027-airport-buying-guide.html', tag: '2027前瞻' },
  { title: '机场选购与使用常见问题 FAQ', path: 'faq/index.html', tag: 'FAQ' },
  { title: '关于梯子指南与评测说明', path: 'about/index.html', tag: '关于我们' }
];

function getSiteRootPrefix() {
  const header = document.querySelector('.tz-header[data-root]');
  return header ? (header.getAttribute('data-root') || '') : '';
}

function initNavigationAndSearch() {
  if (window.__tzNavInitialized) return;
  window.__tzNavInitialized = true;

  // 1. 桌面下拉菜单（悬停 + 点击 + 键盘 + 180ms 延迟关闭）
  const dropdowns = document.querySelectorAll('.tz-dropdown');
  dropdowns.forEach(dd => {
    const trigger = dd.querySelector('.tz-drop-trigger');
    let closeTimer = null;

    const openMenu = () => {
      clearTimeout(closeTimer);
      dropdowns.forEach(other => {
        if (other !== dd) {
          other.classList.remove('open');
          const t = other.querySelector('.tz-drop-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
      dd.classList.add('open');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
    };

    const scheduleClose = () => {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        dd.classList.remove('open');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }, 180);
    };

    dd.addEventListener('mouseenter', openMenu);
    dd.addEventListener('mouseleave', scheduleClose);

    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        if (dd.classList.contains('open')) {
          dd.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        } else {
          openMenu();
        }
      });

      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openMenu();
          const firstItem = dd.querySelector('.tz-dropdown-item');
          if (firstItem) firstItem.focus();
        }
      });
    }

    dd.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dd.classList.remove('open');
        if (trigger) {
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        }
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.tz-dropdown')) {
      dropdowns.forEach(dd => {
        dd.classList.remove('open');
        const t = dd.querySelector('.tz-drop-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // 2. 移动端抽屉菜单
  const mobileToggle = document.getElementById('tzMobileToggle');
  const drawer = document.getElementById('tzMobileDrawer');
  const backdrop = document.getElementById('tzDrawerBackdrop');
  const drawerClose = document.getElementById('tzDrawerClose');

  const closeDrawer = () => {
    if (drawer) drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    if (mobileToggle) {
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.focus();
    }
  };

  if (mobileToggle && drawer && backdrop) {
    mobileToggle.addEventListener('click', () => {
      drawer.classList.add('open');
      backdrop.classList.add('open');
      mobileToggle.setAttribute('aria-expanded', 'true');
      if (drawerClose) drawerClose.focus();
    });
    backdrop.addEventListener('click', closeDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  }

  // 3. 站内搜索弹窗
  const searchBtn = document.getElementById('tzSearchBtn');
  const searchModal = document.getElementById('tzSearchModal');
  const searchInput = document.getElementById('tzSearchInput');
  const searchResults = document.getElementById('tzSearchResults');
  const searchClose = document.getElementById('tzSearchClose');

  const renderSearchResults = (q) => {
    if (!searchResults) return;
    const prefix = getSiteRootPrefix();
    const term = (q || '').trim().toLowerCase();
    const matched = TZ_SEARCH_ITEMS.filter(item =>
      !term || item.title.toLowerCase().includes(term) || item.tag.toLowerCase().includes(term)
    ).slice(0, 12);

    searchResults.innerHTML = matched.length
      ? matched.map(item =>
          `<a class="tz-search-result-item" href="${prefix}${item.path}"><span>${item.title}</span><span class="tz-search-tag">${item.tag}</span></a>`
        ).join('')
      : '<div style="padding:16px; color:var(--text-muted); font-size:0.9rem;">未找到匹配内容，可尝试搜索“快狸”、“专线”、“Clash”或“优惠码”。</div>';
  };

  const openSearch = () => {
    if (!searchModal) return;
    searchModal.classList.add('open');
    renderSearchResults(searchInput ? searchInput.value : '');
    if (searchInput) setTimeout(() => searchInput.focus(), 40);
  };

  const closeSearch = () => {
    if (!searchModal) return;
    searchModal.classList.remove('open');
    if (searchBtn) searchBtn.focus();
  };

  if (searchBtn && searchModal) {
    searchBtn.addEventListener('click', openSearch);
    if (searchClose) searchClose.addEventListener('click', closeSearch);
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearch();
    });
    if (searchInput) {
      searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }
  }

  // 全局 Escape 关闭抽屉或搜索
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (searchModal && searchModal.classList.contains('open')) closeSearch();
      if (drawer && drawer.classList.contains('open')) closeDrawer();
    }
  });

  // 4. 评测中心筛选按钮绑定
  const filterTabs = document.getElementById('filterTabs');
  if (filterTabs) {
    filterTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filterTabs.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      window.__reviewFilterState.cat = btn.getAttribute('data-filter') || 'all';
      applyReviewFilters();
    });
  }

  // 5. 首页 Hero 阶梯轻微景深效果
  const heroCanvas = document.getElementById('heroStairCanvas');
  if (heroCanvas && window.matchMedia('(pointer: fine)').matches) {
    const svg = heroCanvas.querySelector('svg');
    heroCanvas.addEventListener('mousemove', (e) => {
      if (!svg) return;
      const rect = heroCanvas.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      svg.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.02)`;
    });
    heroCanvas.addEventListener('mouseleave', () => {
      if (svg) svg.style.transform = 'translate3d(0, 0, 0) scale(1)';
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNavigationAndSearch);
} else {
  initNavigationAndSearch();
}
