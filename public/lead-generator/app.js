(() => {
  const $ = (selector) => document.querySelector(selector);
  const STORAGE_KEY = 'lead-generator-zip-template-v1';
  const STEALTH_KEY = 'lead-generator-stealth-mode-v1';
  const VIEW_KEY = 'lead-generator-active-view-v1';
  const MEMBER_STORAGE_KEY = 'lead-generator-member-v1';

  const QUES_SVG = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="ques-icon" aria-hidden="true"><path fill="currentColor" d="M12.054 18.34a1.242 1.242 0 1 0 0-2.484 1.242 1.242 0 0 0 0 2.484zM8.3 9.7a3.7 3.7 0 1 1 5.813 3.038c-.029.021-.064.05-.106.084-.12.1-.28.247-.438.431-.33.385-.569.835-.569 1.307h-2c0-1.148.57-2.048 1.05-2.608a5.739 5.739 0 0 1 .819-.78l-.004-.008a1.82 1.82 0 0 0 .08-.05l.011-.009.072-.052.009-.006A1.69 1.69 0 0 0 13.7 9.7a1.7 1.7 0 1 0-3.4 0h-2z"></path><path fill="currentColor" fill-rule="evenodd" d="M23 12c0 6.075-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1s11 4.925 11 11zm-2 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" clip-rule="evenodd"></path></svg>';

  const MEMBER_KPI_DEFS = [
    { key: 'exposure', label: '曝光量', cmpType: 'pct', color: '#2b6ef5', defaultChart: true, tip: '统计周期内店铺在百度搜索、地图等场景获得的总曝光次数' },
    { key: 'clicks', label: '点击量', cmpType: 'pct', color: '#14b8a6', defaultChart: false, tip: '统计周期内用户点击店铺卡片或推广内容的总次数' },
    { key: 'visits', label: '访问量', cmpType: 'pct', color: '#3b82f6', defaultChart: false, tip: '统计周期内店铺页面被浏览的总次数' },
    { key: 'visitors', label: '访客数', cmpType: 'pct', color: '#6366f1', defaultChart: false, tip: '统计周期内访问店铺页面的去重用户数' },
    { key: 'cost', label: '流量宝消耗', cmpType: 'pct', decimal: 2, color: '#f59e0b', defaultChart: false, tip: '统计周期内流量宝增值推广消耗金额（元）' },
    { key: 'intentValue', label: '意向值', cmpType: 'pct', color: '#ec4899', defaultChart: false, tip: '分享、收藏、电话、表单、卡券、咨询留联及订单互动总次数' },
    { key: 'intentUsers', label: '意向用户', cmpType: 'pct', color: '#8b5cf6', defaultChart: false, tip: '统计周期内产生高意向互动行为的去重用户数' },
    { key: 'share', label: '分享量', cmpType: 'diff', color: '#10b981', defaultChart: false, tip: '用户分享店铺或商品的总次数' },
    { key: 'favorite', label: '收藏量', cmpType: 'diff', color: '#06b6d4', defaultChart: false, tip: '用户收藏店铺或服务卡片的总次数' },
    { key: 'phoneLeads', label: '电话线索数', cmpType: 'diff', color: '#0054e6', defaultChart: false, tip: '用户拨打店铺电话产生的有效线索总数（自动与电话线索板块同步）' },
    { key: 'formLeads', label: '表单线索数', cmpType: 'diff', color: '#0ea5e9', defaultChart: false, tip: '用户提交表单留联产生的线索总数' },
    { key: 'cardLeads', label: '卡券线索数', cmpType: 'diff', color: '#22c55e', defaultChart: false, tip: '用户领取门店优惠卡券产生的线索总数' },
    { key: 'consultLeads', label: '咨询留联数', cmpType: 'diff', color: '#16a34a', defaultChart: false, tip: '用户在线咨询并留下联系方式的线索数' },
    { key: 'orders', label: '订单数', cmpType: 'diff', color: '#eab308', defaultChart: false, tip: '店铺商品或服务核销/成交订单总数' },
    { key: 'orderUsers', label: '订单用户数', cmpType: 'diff', extra: true, color: '#f97316', defaultChart: false, tip: '下单去重用户数' },
    { key: 'nav', label: '导航量', cmpType: 'diff', extra: true, color: '#d946ef', defaultChart: false, tip: '用户发起门店地图导航的总次数' },
    { key: 'navUsers', label: '导航用户数', cmpType: 'diff', extra: true, color: '#a855f7', defaultChart: false, tip: '发起门店导航的去重用户数' },
    { key: 'storeUsers', label: '到店用户数', cmpType: 'diff', extra: true, color: '#64748b', defaultChart: false, tip: '导航后实际到达门店附近的去重用户数' },
    { key: 'mapScore', label: '地图评论评分', cmpType: 'diff', extra: true, color: '#94a3b8', defaultChart: false, tip: '地图POI综合评论评分' },
    { key: 'comments', label: '评论量', cmpType: 'diff', extra: true, color: '#94a3b8', defaultChart: false, tip: '统计周期内新增评论总数' },
    { key: 'goodComments', label: '好评量', cmpType: 'diff', extra: true, color: '#94a3b8', defaultChart: false, tip: '统计周期内新增好评数' },
    { key: 'midComments', label: '中评量', cmpType: 'diff', extra: true, color: '#94a3b8', defaultChart: false, tip: '统计周期内新增中评数' },
    { key: 'badComments', label: '差评量', cmpType: 'diff', extra: true, color: '#94a3b8', defaultChart: false, tip: '统计周期内新增差评数' },
  ];

  // 实采百度店铺会员多账号中位数基准（1号合肥达驰、2号智远兴、7号合肥车星）
  const MEMBER_MEDIAN_BENCHMARK = {
    days30: { exposure: 50005, clicks: 526, visits: 519, visitors: 299, cost: 827.79, phoneLeads: 26, share: 0, favorite: 1, formLeads: 0, cardLeads: 0, consultLeads: 0, orders: 0, nav: 11, navUsers: 9, storeUsers: 8 },
    days7: { exposure: 1355, clicks: 34, visits: 34, visitors: 19, cost: 0, phoneLeads: 2, share: 0, favorite: 0, formLeads: 0, cardLeads: 0, consultLeads: 0, orders: 0, nav: 3, navUsers: 2, storeUsers: 2 },
  };

  const state = {
    activeView: 'phoneClue',
    leads: [],
    filtered: [],
    showFullPhone: false,
    shopId: '',
    activeStoreName: '',
    sessionShopIds: new Map(),
    customDateWeights: new Map(),
    currentPage: 1,
    pageSize: 20,
    member: {
      rangeDays: 7, // 1 | 7 | 30 | 0(custom)
      startDate: '',
      endDate: '',
      syncPhoneLeads: true,
      varianceMode: 'tight',
      navRatio: 70,
      expandedMetrics: false,
      chartOpen: false,
      chartSeriesEnabled: { exposure: true },
      metricsByPeriod: {}, // key: `${startDate}~${endDate}` -> { values, compare, dailySeries, manual }
      profile: {
        storeName: '',
        shopId: '',
        memberType: '百度店铺会员',
        storeType: '真实门店',
        city: '合肥市',
        address: '安徽省合肥市正大广场负一层地下停车场内',
        startTime: '2026-08-25 00:00:00',
        endTime: '2027-08-24 23:59:59',
        status: '生效中',
      },
      listFilter: { name: '', status: '', memberType: '' },
      selectedRow: false,
    },
  };

  const els = {
    viewPhoneClue: $('#viewPhoneClue'),
    viewMember: $('#viewMember'),
    form: $('#generatorForm'),
    storeName: $('#storeName'),
    startTime: $('#startTime'),
    endTime: $('#endTime'),
    leadCount: $('#leadCount'),
    dailyStartTime: $('#dailyStartTime'),
    dailyEndTime: $('#dailyEndTime'),
    connectRate: $('#connectRate'),
    dateWeight: $('#dateWeight'),
    customWeightPanel: $('#customWeightPanel'),
    customWeightList: $('#customWeightList'),
    weightDescription: $('#weightDescription'),
    body: $('#leadTableBody'),
    empty: $('#emptyState'),
    count: $('#visibleCount'),
    pageSummary: $('#pageSummary'),
    paginationBar: $('#paginationBar'),
    headerShopName: $('#headerShopName'),
    idFilter: $('#idFilter'),
    phoneFilter: $('#phoneFilter'),
    channelFilter: $('#channelFilter'),
    filterStartDate: $('#filterStartDate'),
    filterEndDate: $('#filterEndDate'),
    pageSize: $('#pageSize'),
    pageButtons: $('#pageButtons'),
    prevPage: $('#prevPage'),
    nextPage: $('#nextPage'),
    gotoPage: $('#gotoPage'),
    phoneButton: $('#definitionsButton'),
    dialog: $('#phoneDialog'),
    toast: $('#toast'),
    stealthButton: $('#toggleStealthMode'),
    memberStealthButton: $('#memberToggleStealth'),
    brandLogoTrigger: $('#brandLogoTrigger'),
    // 会员模块元素
    memberBannerImg: $('#memberBannerImg'),
    memberStartDate: $('#memberStartDate'),
    memberEndDate: $('#memberEndDate'),
    memberOverviewGrid: $('#memberOverviewGrid'),
    memberExpandMetrics: $('#memberExpandMetrics'),
    memberExpandMetricsText: $('#memberExpandMetricsText'),
    memberChartHeader: $('#memberChartHeader'),
    memberToggleChart: $('#memberToggleChart'),
    memberToggleChartText: $('#memberToggleChartText'),
    memberChartPanel: $('#memberChartPanel'),
    memberChartLegend: $('#memberChartLegend'),
    memberTrendCanvas: $('#memberTrendCanvas'),
    memberChartTooltip: $('#memberChartTooltip'),
    memberTableBody: $('#memberTableBody'),
    memberEmptyState: $('#memberEmptyState'),
    memberCheckAll: $('#memberCheckAll'),
    memberRenewBtn: $('#memberRenewBtn'),
    memberListNameFilter: $('#memberListNameFilter'),
    memberListStatusFilter: $('#memberListStatusFilter'),
    memberListTypeFilter: $('#memberListTypeFilter'),
    // 会员生成管理台元素
    memberGeneratorForm: $('#memberGeneratorForm'),
    memberSyncPhone: $('#memberSyncPhone'),
    memberPhoneSyncBadge: $('#memberPhoneSyncBadge'),
    memberNavRatio: $('#memberNavRatio'),
    memberVarianceMode: $('#memberVarianceMode'),
    mgExposure: $('#mgExposure'),
    mgClicks: $('#mgClicks'),
    mgVisits: $('#mgVisits'),
    mgVisitors: $('#mgVisitors'),
    mgCost: $('#mgCost'),
    mgIntentUsers: $('#mgIntentUsers'),
    mgPhoneLeads: $('#mgPhoneLeads'),
    mgShare: $('#mgShare'),
    mgFavorite: $('#mgFavorite'),
    mgFormLeads: $('#mgFormLeads'),
    mgCardLeads: $('#mgCardLeads'),
    mgConsultLeads: $('#mgConsultLeads'),
    mgOrders: $('#mgOrders'),
    mgNav: $('#mgNav'),
    mgNavUsers: $('#mgNavUsers'),
    mgStoreUsers: $('#mgStoreUsers'),
    mpStoreName: $('#mpStoreName'),
    mpShopId: $('#mpShopId'),
    mpMemberType: $('#mpMemberType'),
    mpStoreType: $('#mpStoreType'),
    mpCity: $('#mpCity'),
    mpAddress: $('#mpAddress'),
    mpStartTime: $('#mpStartTime'),
    mpEndTime: $('#mpEndTime'),
    mpStatus: $('#mpStatus'),
  };

  const pad = (value) => String(value).padStart(2, '0');
  const toLocalInput = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  const formatDateTime = (value) => {
    const d = new Date(value);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };
  const dateKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const randomOf = (items) => items[randomInt(0, items.length - 1)];
  const randomPhone = () => {
    const prefixes = ['130','131','132','133','134','135','136','137','138','139','150','151','152','153','155','156','157','158','159','166','171','172','173','175','176','177','178','180','181','182','183','184','185','186','187','188','189','191','193','195','196','198','199'];
    return randomOf(prefixes) + String(randomInt(0, 99999999)).padStart(8, '0');
  };
  const maskPhone = (phone) => `${phone.slice(0, 4)}***${phone.slice(-4)}`;
  const randomId = (used) => { let id; do { id = String(randomInt(580000000, 599999999)); } while (used.has(id)); used.add(id); return id; };
  const getSessionShopId = (storeName) => {
    const key = storeName.trim();
    if (state.sessionShopIds.has(key)) return state.sessionShopIds.get(key);
    const usedIds = new Set(state.sessionShopIds.values());
    let shopId;
    do { shopId = String(randomInt(300000000, 999999999)); } while (usedIds.has(shopId));
    state.sessionShopIds.set(key, shopId);
    return shopId;
  };
  const escapeHtml = (text) => String(text).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  const showToast = (message, duration = 2300) => {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => els.toast.classList.remove('show'), duration);
  };
  const weekdayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const parseClockSeconds = (value) => {
    const parts = String(value).split(':').map(Number);
    if (parts.length < 2 || parts.some(Number.isNaN)) return NaN;
    return parts[0] * 3600 + parts[1] * 60 + (parts[2] || 0);
  };

  function parseDateStr(str) {
    const [y, m, d] = String(str).split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  function listDateKeysBetween(startStr, endStr) {
    const s = parseDateStr(startStr);
    const e = parseDateStr(endStr);
    if (!s || !e || s > e) return [];
    const list = [];
    const cur = new Date(s);
    while (cur <= e && list.length < 180) {
      list.push(dateKey(cur));
      cur.setDate(cur.getDate() + 1);
    }
    return list;
  }

  /* ==================== 隐藏模式控制（全板块共享） ==================== */
  function isStealthMode() {
    return document.documentElement.classList.contains('stealth-mode');
  }

  function setStealthMode(enabled, { silent = false } = {}) {
    document.documentElement.classList.toggle('stealth-mode', enabled);
    try {
      localStorage.setItem(STEALTH_KEY, enabled ? '1' : '0');
    } catch {}
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          { type: 'lead-generator-stealth', enabled: Boolean(enabled) },
          window.location.origin
        );
      }
    } catch {}
    [els.stealthButton, els.memberStealthButton].forEach((btn) => {
      if (btn) btn.setAttribute('aria-pressed', String(enabled));
    });
    if (!silent) {
      showToast(enabled ? '已进入隐藏模式（Ctrl+Shift+H 或双击左上角 Logo 恢复）' : '已退出隐藏模式', 1800);
    }
  }

  function toggleStealthMode() {
    setStealthMode(!isStealthMode());
  }

  /* ==================== 侧边栏单页视图切换 ==================== */
  function setActiveView(view, { updateHash = true } = {}) {
    const nextView = view === 'member' ? 'member' : 'phoneClue';
    state.activeView = nextView;
    document.documentElement.classList.toggle('view-member', nextView === 'member');
    els.viewPhoneClue.hidden = nextView !== 'phoneClue';
    els.viewMember.hidden = nextView !== 'member';
    document.title = nextView === 'member' ? '基木鱼开店-会员' : '基木鱼开店-电话线索';

    try {
      localStorage.setItem(VIEW_KEY, nextView);
    } catch {}
    if (updateHash) {
      const targetHash = `#${nextView}`;
      if (location.hash !== targetHash) {
        history.replaceState(null, '', targetHash);
      }
    }

    // 同步侧边栏高亮与展开状态
    document.querySelectorAll('.sidebar [data-nav-view]').forEach((a) => {
      a.classList.toggle('active', a.dataset.navView === nextView);
    });
    document.querySelectorAll('.sidebar [data-nav-group]').forEach((btn) => {
      const active = btn.dataset.navGroup === nextView;
      btn.classList.toggle('active-group', active);
      const section = btn.closest('.nav-section');
      if (section) {
        section.classList.toggle('is-open', active);
        btn.setAttribute('aria-expanded', String(active));
      }
    });

    if (nextView === 'member') {
      syncMemberWithPhoneLeads();
      renderMemberView();
      if (state.member.chartOpen) {
        requestAnimationFrame(() => drawMemberTrendChart());
      }
    }
    window.scrollTo({ top: 0 });
  }

  /* ==================== 电话线索逻辑（完整保留） ==================== */
  function buildDateBuckets(startMs, endMs) {
    const buckets = [];
    const cursor = new Date(startMs); cursor.setHours(0, 0, 0, 0);
    while (cursor.getTime() <= endMs) {
      const dayStart = cursor.getTime();
      const nextDay = new Date(cursor); nextDay.setDate(nextDay.getDate() + 1);
      buckets.push({ key: dateKey(cursor), label: `${dateKey(cursor)} ${weekdayNames[cursor.getDay()]}`, day: cursor.getDay(), start: Math.max(startMs, dayStart), end: Math.min(endMs, nextDay.getTime() - 1) });
      cursor.setDate(cursor.getDate() + 1);
    }
    return buckets.filter((bucket) => bucket.start <= bucket.end);
  }

  function buildCallableDateBuckets(startMs, endMs, dailyStartSeconds, dailyEndSeconds) {
    return buildDateBuckets(startMs, endMs).map((bucket) => {
      const day = new Date(bucket.start); day.setHours(0, 0, 0, 0);
      const allowedStart = day.getTime() + dailyStartSeconds * 1000;
      const allowedEnd = day.getTime() + dailyEndSeconds * 1000 + 999;
      return { ...bucket, start: Math.max(bucket.start, allowedStart), end: Math.min(bucket.end, allowedEnd) };
    }).filter((bucket) => bucket.start <= bucket.end);
  }

  function renderCustomWeights() {
    const start = new Date(els.startTime.value); const end = new Date(els.endTime.value);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start >= end) { els.customWeightList.innerHTML = '<span class="weight-empty">请先选择有效的开始和结束时间</span>'; return; }
    const buckets = buildDateBuckets(start.getTime(), end.getTime());
    els.customWeightList.innerHTML = buckets.map((bucket) => `<label class="custom-weight-item"><span>${bucket.label}</span><input type="number" min="0" step="0.1" value="${state.customDateWeights.get(bucket.key) ?? 1}" data-weight-date="${bucket.key}" aria-label="${bucket.label}权重" /></label>`).join('');
  }

  function updateWeightUI() {
    const descriptions = { uniform: '范围内每个日期获得相同的生成概率。', recent: '越接近结束日期，生成概率越高。', workday: '周一至周五的生成概率为周末的 3 倍。', custom: '按每天填写的相对权重分配，数值越大概率越高。' };
    els.weightDescription.textContent = descriptions[els.dateWeight.value];
    els.customWeightPanel.hidden = els.dateWeight.value !== 'custom';
    if (!els.customWeightPanel.hidden) renderCustomWeights();
  }

  function setGeneratorRange(days) {
    const now = new Date(); now.setSeconds(0, 0);
    const start = new Date(now); const end = new Date(now);
    if (days === 1) { start.setDate(start.getDate() - 1); start.setHours(0, 0, 0, 0); end.setDate(end.getDate() - 1); end.setHours(23, 59, 0, 0); }
    else { start.setHours(0, 0, 0, 0); if (days === 7) start.setDate(start.getDate() - 6); }
    els.startTime.value = toLocalInput(start); els.endTime.value = toLocalInput(end);
    document.querySelectorAll('[data-generator-days]').forEach((button) => button.classList.toggle('selected', Number(button.dataset.generatorDays) === days));
    if (els.dateWeight.value === 'custom') renderCustomWeights();
  }

  function setDefaults() {
    const end = new Date(); end.setSeconds(0, 0);
    const start = new Date(end); start.setDate(start.getDate() - 6); start.setHours(0, 0, 0, 0);
    els.startTime.value = toLocalInput(start); els.endTime.value = toLocalInput(end); els.dailyStartTime.value = '08:30:00'; els.dailyEndTime.value = '23:59:59'; els.connectRate.value = 90;
    els.storeName.value = '先驰汽车上门补胎修车搭电道路救援'; els.leadCount.value = 9;
  }

  function createLeads(storeName, startMs, endMs, count, weightMode, dailyStartSeconds, dailyEndSeconds, connectRate) {
    const usedIds = new Set(); const shopId = getSessionShopId(storeName); state.shopId = shopId;
    const connectedCount = Math.round(count * connectRate / 100);
    const calls = Array.from({ length: count }, (_, index) => index < connectedCount ? { label: '接通', recording: true } : { label: '网民中止呼叫', recording: false });
    for (let index = calls.length - 1; index > 0; index--) { const target = randomInt(0, index); [calls[index], calls[target]] = [calls[target], calls[index]]; }
    const buckets = buildCallableDateBuckets(startMs, endMs, dailyStartSeconds, dailyEndSeconds);
    const weights = buckets.map((bucket, index) => {
      if (weightMode === 'recent') return buckets.length === 1 ? 1 : 1 + (index / (buckets.length - 1)) * 2;
      if (weightMode === 'workday') return bucket.day >= 1 && bucket.day <= 5 ? 3 : 1;
      if (weightMode === 'custom') return Math.max(0, Number(state.customDateWeights.get(bucket.key)) || 0);
      return 1;
    });
    const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
    const weightedTime = () => {
      let target = Math.random() * totalWeight;
      let index = weights.length - 1;
      for (let i = 0; i < weights.length; i++) { target -= weights[i]; if (target < 0) { index = i; break; } }
      return new Date(randomInt(buckets[index].start, buckets[index].end)).toISOString();
    };
    return Array.from({ length: count }, (_, index) => {
      const call = calls[index]; const phone = randomPhone();
      return { plan: '电话', id: randomId(usedIds), shopId, storeName, phone, virtual: '-', source: '查看线索来源', channel: '店铺会员/流量宝', time: weightedTime(), recording: call.recording, status: call.label };
    }).sort((a, b) => new Date(b.time) - new Date(a.time));
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ leads: state.leads, shopId: state.shopId, storeName: state.activeStoreName, startTime: els.startTime.value, endTime: els.endTime.value, leadCount: els.leadCount.value, dailyStartTime: els.dailyStartTime.value, dailyEndTime: els.dailyEndTime.value, connectRate: els.connectRate.value, dateWeight: els.dateWeight.value, customDateWeights: Object.fromEntries(state.customDateWeights) }));
  }

  function load() {
    setDefaults();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); if (!saved?.leads?.length) return false;
      state.leads = saved.leads.map((lead) => ({ ...lead, plan: '电话' })); state.shopId = saved.shopId || '';
      state.activeStoreName = saved.storeName || state.leads[0].storeName;
      if (state.activeStoreName && /^\d{9}$/.test(state.shopId)) state.sessionShopIds.set(state.activeStoreName, state.shopId);
      els.storeName.value = state.activeStoreName; els.startTime.value = saved.startTime || els.startTime.value; els.endTime.value = saved.endTime || els.endTime.value; els.leadCount.value = saved.leadCount || state.leads.length; els.dailyStartTime.value = saved.dailyStartTime || els.dailyStartTime.value; els.dailyEndTime.value = saved.dailyEndTime || els.dailyEndTime.value; els.connectRate.value = saved.connectRate ?? els.connectRate.value;
      if (['uniform', 'recent', 'workday', 'custom'].includes(saved.dateWeight)) els.dateWeight.value = saved.dateWeight;
      if (saved.customDateWeights && typeof saved.customDateWeights === 'object') state.customDateWeights = new Map(Object.entries(saved.customDateWeights));
      els.filterStartDate.value = els.startTime.value.slice(0, 10); els.filterEndDate.value = els.endTime.value.slice(0, 10);
      return true;
    } catch { return false; }
  }

  function render() {
    const total = state.filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
    state.currentPage = Math.min(Math.max(1, state.currentPage), totalPages);
    const startIndex = (state.currentPage - 1) * state.pageSize;
    const rows = state.filtered.slice(startIndex, startIndex + state.pageSize);
    els.body.innerHTML = rows.map((lead) => `<tr>
      <td>${escapeHtml(lead.plan)}</td><td>${escapeHtml(lead.id)}</td><td>${escapeHtml(lead.shopId)}</td><td class="store-cell" title="${escapeHtml(lead.storeName)}">${escapeHtml(lead.storeName)}</td>
      <td class="phone">${state.showFullPhone ? lead.phone : maskPhone(lead.phone)}</td><td>${escapeHtml(lead.virtual)}</td><td><a class="text-link" data-source="${lead.id}">${escapeHtml(lead.source)}</a></td><td>${escapeHtml(lead.channel)}</td>
      <td title="${formatDateTime(lead.time)}">${formatDateTime(lead.time)}</td><td>${lead.recording ? '<a class="text-link" data-recording="' + lead.id + '">播放通话录音</a>' : '-'}</td><td><span class="status ${lead.status === '接通' ? '' : 'missed'}">${escapeHtml(lead.status)}</span></td></tr>`).join('');
    els.empty.hidden = total !== 0;
    if (els.paginationBar) els.paginationBar.hidden = total === 0;
    els.count.textContent = total;
    els.pageSummary.textContent = `共 ${total} 条`;
    els.prevPage.disabled = state.currentPage === 1;
    els.nextPage.disabled = state.currentPage === totalPages;
    els.gotoPage.max = totalPages;
    els.gotoPage.value = '';
    const pages = []; const from = Math.max(1, state.currentPage - 2); const to = Math.min(totalPages, state.currentPage + 2);
    if (from > 1) { pages.push(1); if (from > 2) pages.push('…'); }
    for (let page = from; page <= to; page++) pages.push(page);
    if (to < totalPages) { if (to < totalPages - 1) pages.push('…'); pages.push(totalPages); }
    els.pageButtons.innerHTML = pages.map((page) => page === '…' ? '<span>…</span>' : `<button type="button" data-page="${page}" class="${page === state.currentPage ? 'page-active' : ''}">${page}</button>`).join('');
    els.headerShopName.textContent = state.activeStoreName || '未选择店铺';
    els.phoneButton.textContent = state.showFullPhone ? '隐藏明文线索' : '查看明文线索';
  }

  function applyFilters() {
    const id = els.idFilter.value.trim(); const phone = els.phoneFilter.value.trim(); const channel = els.channelFilter.value; const startDate = els.filterStartDate.value; const endDate = els.filterEndDate.value;
    if (startDate && endDate && startDate > endDate) { showToast('结束日期不能早于开始日期'); return false; }
    state.filtered = state.leads.filter((lead) => { const date = dateKey(new Date(lead.time)); return (!id || lead.id.includes(id)) && (!phone || lead.phone.includes(phone)) && (!channel || lead.channel === channel) && (!startDate || date >= startDate) && (!endDate || date <= endDate); });
    state.currentPage = 1;
    render(); return true;
  }

  function generate(event) {
    event?.preventDefault(); const name = els.storeName.value.trim(); const start = new Date(els.startTime.value); const end = new Date(els.endTime.value); const count = Number(els.leadCount.value); const weightMode = els.dateWeight.value; const dailyStartSeconds = parseClockSeconds(els.dailyStartTime.value); const dailyEndSeconds = parseClockSeconds(els.dailyEndTime.value); const connectRate = Number(els.connectRate.value);
    if (!name) return showToast('请输入店铺名称'); if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return showToast('请选择完整的时间范围');
    if (start >= end) return showToast('结束时间需要晚于开始时间'); if (!Number.isInteger(count) || count < 1 || count > 500) return showToast('线索数量请设置为 1–500');
    if (Number.isNaN(dailyStartSeconds) || Number.isNaN(dailyEndSeconds)) return showToast('请选择完整的每日电话时间');
    if (dailyStartSeconds > dailyEndSeconds) return showToast('每日结束时间不能早于开始时间');
    if (!Number.isFinite(connectRate) || connectRate < 0 || connectRate > 100) return showToast('接通比例请输入 0–100 之间的数值');
    const callableBuckets = buildCallableDateBuckets(start.getTime(), end.getTime(), dailyStartSeconds, dailyEndSeconds);
    if (!callableBuckets.length) return showToast('所选日期范围与每日电话时间限制没有交集');
    document.querySelectorAll('[data-weight-date]').forEach((input) => state.customDateWeights.set(input.dataset.weightDate, Math.max(0, Number(input.value) || 0)));
    if (weightMode === 'custom' && !callableBuckets.some((bucket) => (Number(state.customDateWeights.get(bucket.key)) || 0) > 0)) return showToast('可生成日期的自定义权重不能全部为 0');
    state.leads = createLeads(name, start.getTime(), end.getTime(), count, weightMode, dailyStartSeconds, dailyEndSeconds, connectRate);
    state.activeStoreName = name;
    state.filtered = [...state.leads];
    state.showFullPhone = false;
    state.currentPage = 1;
    els.idFilter.value = ''; els.phoneFilter.value = ''; els.channelFilter.value = '';
    els.filterStartDate.value = els.startTime.value.slice(0, 10); els.filterEndDate.value = els.endTime.value.slice(0, 10);
    document.querySelectorAll('#viewPhoneClue .quick-dates button').forEach((b) => b.classList.remove('selected'));
    save();
    render();
    // 同步会员档案中的店铺名称与 shopId，并联动刷新会员电话数量
    state.member.profile.storeName = state.activeStoreName;
    state.member.profile.shopId = state.shopId;
    syncMemberWithPhoneLeads({ regenerateNonManual: true });
    if (state.activeView === 'member') renderMemberView();
    showToast(`已生成 ${count} 条电话线索 · shopId ${state.shopId}`);
  }

  function exportCsv() {
    if (!state.filtered.length) return showToast('当前没有可下载的线索');
    const fields = ['方案名称', '线索ID', 'shopId', '店铺名称', '客户电话', '店铺虚拟号', '线索来源', '流量渠道', '时间', '通话录音', '通话状态'];
    const csvCell = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = state.filtered.map((l) => [l.plan, l.id, l.shopId, l.storeName, l.phone, l.virtual, l.source, l.channel, formatDateTime(l.time), l.recording ? '有' : '无', l.status].map(csvCell).join(','));
    const blob = new Blob(['\ufeff' + fields.join(',') + '\n' + rows.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = `${els.storeName.value.trim()}_电话线索_${new Date().toISOString().slice(0, 10)}.csv`; a.click(); URL.revokeObjectURL(url); showToast(`已下载 ${state.filtered.length} 条线索`);
  }

  async function exportAsImage(triggerButton) {
    const button = triggerButton || $('#exportImage');
    if (button) button.disabled = true;
    showToast('正在生成图片…');
    const isMemberView = state.activeView === 'member';
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const selectedGeneratorDays = document.querySelector('[data-generator-days].selected')?.dataset.generatorDays || '';
    const exportStartDate = els.startTime.value.slice(0, 10);
    const exportEndDate = els.endTime.value.slice(0, 10);
    const originalScrollX = window.scrollX;
    const originalScrollY = window.scrollY;
    document.body.classList.add('export-capture');
    try {
      if (typeof window.html2canvas !== 'function') throw new Error('截图组件未加载');
      if (document.fonts?.ready) await document.fonts.ready;
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const captureX = window.scrollX;
      const captureY = window.scrollY;
      const canvas = await window.html2canvas(document.body, {
        backgroundColor: '#f5f5f5',
        scale: 1,
        logging: false,
        useCORS: true,
        x: captureX,
        y: captureY,
        width: viewportWidth,
        height: viewportHeight,
        windowWidth: viewportWidth,
        windowHeight: viewportHeight,
        scrollX: captureX,
        scrollY: captureY,
        onclone: (clonedDocument) => {
          clonedDocument.body.classList.add('export-capture');
          ['#generatorCard', '#memberGeneratorCard', '.heading-actions', '#helperAgentBox'].forEach((selector) => clonedDocument.querySelectorAll(selector).forEach((n) => n.remove()));
          clonedDocument.querySelectorAll('.toast,dialog').forEach((node) => node.remove());
          if (!isMemberView) {
            const clonedStart = clonedDocument.querySelector('#filterStartDate');
            const clonedEnd = clonedDocument.querySelector('#filterEndDate');
            if (clonedStart && exportStartDate) clonedStart.value = exportStartDate;
            if (clonedEnd && exportEndDate) clonedEnd.value = exportEndDate;
            clonedDocument.querySelectorAll('.filter-card .quick-dates button').forEach((quickButton) => quickButton.classList.toggle('selected', Boolean(selectedGeneratorDays) && quickButton.dataset.days === selectedGeneratorDays));
          }
          clonedDocument.querySelectorAll('.filter-card input,.filter-card select,.member-date-range input,.member-list-filter-row input,.member-list-filter-row select').forEach((control) => {
            const rect = control.getBoundingClientRect();
            const text = control.tagName === 'SELECT' ? control.selectedOptions?.[0]?.textContent || '' : control.value || control.placeholder || '';
            const replacement = clonedDocument.createElement('span');
            replacement.className = `export-control-text${control.tagName !== 'SELECT' && !control.value ? ' is-placeholder' : ''}`;
            replacement.textContent = text;
            if (control.type !== 'date') {
              replacement.style.width = `${Math.round(rect.width)}px`;
              replacement.style.height = `${Math.round(rect.height)}px`;
            }
            control.replaceWith(replacement);
          });
        },
      });
      const png = await new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('图片编码失败')), 'image/png', 0.95));
      const pngUrl = URL.createObjectURL(png);
      const link = document.createElement('a');
      link.href = pngUrl;
      const storeLabel = (state.activeStoreName || state.member.profile.storeName || '店铺').trim();
      link.download = `${storeLabel}_${isMemberView ? '我的会员' : '电话线索'}_${new Date().toISOString().slice(0, 10)}.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
      showToast('图片已导出');
    } catch (error) {
      console.error(error);
      showToast('图片导出失败，请重试');
    } finally {
      document.body.classList.remove('export-capture');
      window.scrollTo(originalScrollX, originalScrollY);
      if (button) button.disabled = false;
    }
  }

  /* ==================== 会员板块核心逻辑 ==================== */
  function countPhoneLeadsInRange(startStr, endStr) {
    const dailyMap = new Map();
    let total = 0;
    for (const lead of state.leads) {
      const key = dateKey(new Date(lead.time));
      if ((!startStr || key >= startStr) && (!endStr || key <= endStr)) {
        total++;
        dailyMap.set(key, (dailyMap.get(key) || 0) + 1);
      }
    }
    return { total, dailyMap };
  }

  function getMemberPeriodKey() {
    return `${state.member.startDate}~${state.member.endDate}`;
  }

  function setMemberRangeDays(days) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    const end = new Date(today);
    if (days === 1) {
      start.setDate(start.getDate() - 1);
      end.setDate(end.getDate() - 1);
    } else if (days === 7) {
      start.setDate(start.getDate() - 6);
    } else if (days === 30) {
      start.setDate(start.getDate() - 29);
    }
    state.member.rangeDays = days;
    state.member.startDate = dateKey(start);
    state.member.endDate = dateKey(end);
    els.memberStartDate.value = state.member.startDate;
    els.memberEndDate.value = state.member.endDate;
    document.querySelectorAll('[data-member-days]').forEach((btn) => {
      btn.classList.toggle('selected', Number(btn.dataset.memberDays) === days);
    });
  }

  function getComparePrefix() {
    if (state.member.rangeDays === 1) return '比前日';
    if (state.member.rangeDays === 7) return '比上周';
    if (state.member.rangeDays === 30) return '比上月';
    return '比上期';
  }

  function randomJitter(mode) {
    if (mode === 'exact') return 1;
    const span = mode === 'natural' ? 0.18 : 0.08;
    return 1 + (Math.random() * 2 - 1) * span;
  }

  function computeIntentSum(values) {
    return (
      (Number(values.share) || 0) +
      (Number(values.favorite) || 0) +
      (Number(values.phoneLeads) || 0) +
      (Number(values.formLeads) || 0) +
      (Number(values.cardLeads) || 0) +
      (Number(values.consultLeads) || 0) +
      (Number(values.orders) || 0)
    );
  }

  function buildCompareDeltas(values, rangeDays) {
    const compare = {};
    const pctChoices = [-30, -20, -10, 0, 10, 20, 30, 40];
    for (const def of MEMBER_KPI_DEFS) {
      const val = Number(values[def.key]) || 0;
      if (def.cmpType === 'pct') {
        if (val === 0) {
          compare[def.key] = { text: '持平', cls: 'equal' };
        } else {
          const pct = randomOf(pctChoices);
          if (pct === 0) compare[def.key] = { text: '持平', cls: 'equal' };
          else if (pct > 0) compare[def.key] = { text: `+${pct.toFixed(1)}%`, cls: 'asc' };
          else compare[def.key] = { text: `${pct.toFixed(1)}%`, cls: 'desc' };
        }
      } else {
        if (val === 0) {
          // 偶尔有 -1/-2 显得真实，大部分持平
          const r = Math.random();
          if (rangeDays >= 30 && r < 0.2 && ['share', 'favorite', 'formLeads', 'cardLeads'].includes(def.key)) {
            const neg = -randomInt(1, 2);
            compare[def.key] = { text: String(neg), cls: 'desc' };
          } else {
            compare[def.key] = { text: '持平', cls: 'equal' };
          }
        } else {
          const maxDelta = Math.max(1, Math.min(Math.ceil(val * 0.45), 12));
          const diff = randomInt(-maxDelta, maxDelta);
          if (diff === 0) compare[def.key] = { text: '持平', cls: 'equal' };
          else if (diff > 0) compare[def.key] = { text: `+${diff}`, cls: 'asc' };
          else compare[def.key] = { text: String(diff), cls: 'desc' };
        }
      }
    }
    return compare;
  }

  function distributeTotalAcrossDays(total, dateKeys, dailyPhoneMap, decimals = 0) {
    const n = dateKeys.length;
    if (n === 0) return [];
    if (total <= 0) return dateKeys.map(() => 0);
    // 生成自然权重（带电话线索的天数略偏高）
    const weights = dateKeys.map((dk, idx) => {
      const phoneBoost = (dailyPhoneMap.get(dk) || 0) * 0.35;
      const wave = 0.7 + 0.6 * Math.abs(Math.sin((idx + 1) * 0.85));
      return Math.max(0.15, wave + phoneBoost + Math.random() * 0.35);
    });
    const sumW = weights.reduce((a, b) => a + b, 0);
    if (decimals > 0) {
      const raw = weights.map((w) => Number(((total * w) / sumW).toFixed(decimals)));
      const diff = Number((total - raw.reduce((a, b) => a + b, 0)).toFixed(decimals));
      raw[n - 1] = Math.max(0, Number((raw[n - 1] + diff).toFixed(decimals)));
      return raw;
    }
    const raw = weights.map((w) => Math.floor((total * w) / sumW));
    let rem = Math.round(total) - raw.reduce((a, b) => a + b, 0);
    let safety = 0;
    while (rem > 0 && safety < 5000) {
      const idx = randomInt(0, n - 1);
      raw[idx]++;
      rem--;
      safety++;
    }
    return raw;
  }

  function buildMemberDailySeries(values, startStr, endStr, dailyPhoneMap) {
    const dates = listDateKeysBetween(startStr, endStr);
    const series = { dates };
    for (const def of MEMBER_KPI_DEFS) {
      if (def.key === 'phoneLeads' && state.member.syncPhoneLeads) {
        series[def.key] = dates.map((dk) => dailyPhoneMap.get(dk) || 0);
      } else {
        series[def.key] = distributeTotalAcrossDays(Number(values[def.key]) || 0, dates, dailyPhoneMap, def.decimal || 0);
      }
    }
    // 保证每日意向值与电话线索趋势贴合
    series.intentValue = dates.map((_, i) =>
      (series.share[i] || 0) +
      (series.favorite[i] || 0) +
      (series.phoneLeads[i] || 0) +
      (series.formLeads[i] || 0) +
      (series.cardLeads[i] || 0) +
      (series.consultLeads[i] || 0) +
      (series.orders[i] || 0)
    );
    return series;
  }

  function sanitizeNavRatio(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return 70;
    return Math.min(300, Math.max(0, Number(num.toFixed(1))));
  }

  function computeNavMetrics(phoneLeads, clicks, mode, navRatio) {
    const leads = Math.max(0, Math.round(Number(phoneLeads) || 0));
    const ratio = sanitizeNavRatio(navRatio) / 100;
    if (leads <= 0 || ratio <= 0) {
      return { nav: 0, navUsers: 0, storeUsers: 0 };
    }
    const rawNav = Math.max(1, Math.round(leads * ratio * randomJitter(mode)));
    const capClicks = Math.max(0, Math.round(Number(clicks) || 0));
    const nav = capClicks > 0 ? Math.min(capClicks, rawNav) : rawNav;
    const navUserRate = mode === 'exact' ? 0.84 : (0.80 + Math.random() * 0.08);
    const navUsers = nav === 0 ? 0 : Math.min(nav, Math.max(1, Math.round(nav * navUserRate)));
    const storeUserRate = mode === 'exact' ? 0.85 : (0.80 + Math.random() * 0.10);
    const storeUsers = navUsers === 0 ? 0 : Math.min(navUsers, Math.max(1, Math.round(navUsers * storeUserRate)));
    return { nav, navUsers, storeUsers };
  }

  function updateRecordNavOnly(rec, startStr, endStr, dailyMap) {
    if (!rec || !rec.values) return;
    const dates = listDateKeysBetween(startStr, endStr);
    const spanDays = Math.max(1, dates.length);
    const { nav, navUsers, storeUsers } = computeNavMetrics(
      rec.values.phoneLeads,
      rec.values.clicks,
      state.member.varianceMode || 'tight',
      state.member.navRatio
    );
    rec.values.nav = nav;
    rec.values.navUsers = navUsers;
    rec.values.storeUsers = storeUsers;
    const navCompare = buildCompareDeltas(rec.values, spanDays);
    rec.compare = rec.compare || {};
    rec.compare.nav = navCompare.nav;
    rec.compare.navUsers = navCompare.navUsers;
    rec.compare.storeUsers = navCompare.storeUsers;
    if (rec.dailySeries && Array.isArray(rec.dailySeries.dates) && rec.dailySeries.dates.length) {
      const seriesDates = rec.dailySeries.dates;
      rec.dailySeries.nav = distributeTotalAcrossDays(nav, seriesDates, dailyMap, 0);
      rec.dailySeries.navUsers = distributeTotalAcrossDays(navUsers, seriesDates, dailyMap, 0);
      rec.dailySeries.storeUsers = distributeTotalAcrossDays(storeUsers, seriesDates, dailyMap, 0);
    } else {
      rec.dailySeries = buildMemberDailySeries(rec.values, startStr, endStr, dailyMap);
    }
  }

  function generateMemberRecordForCurrentRange() {
    const startStr = state.member.startDate;
    const endStr = state.member.endDate;
    const dates = listDateKeysBetween(startStr, endStr);
    const spanDays = Math.max(1, dates.length);
    const { total: matchedPhones, dailyMap } = countPhoneLeadsInRange(startStr, endStr);
    const mode = state.member.varianceMode || 'tight';
    const j = () => randomJitter(mode);

    const b7 = MEMBER_MEDIAN_BENCHMARK.days7;
    const b30 = MEMBER_MEDIAN_BENCHMARK.days30;
    const phoneLeads = matchedPhones;

    let exposure = 0;
    let clicks = 0;
    let cost = 0;
    let share = 0;
    let favorite = 0;
    let formLeads = 0;
    let cardLeads = 0;
    let consultLeads = 0;
    let orders = 0;

    if (spanDays === 1) {
      // 昨日（1 天）：按近 7 日中位数的日均水平与当日电话量融合
      const baseExp = (b7.exposure / 7) * 0.55 + Math.max(0.5, phoneLeads) * 280 * 0.45;
      const baseClk = (b7.clicks / 7) * 0.5 + Math.max(0.4, phoneLeads) * 8.5 * 0.5;
      exposure = Math.max(40, Math.round(baseExp * j()));
      clicks = Math.max(phoneLeads, Math.round(baseClk * j()));
      cost = 0;
    } else if (spanDays <= 10) {
      // 近 7 日基准：融合 7 日中位数（1355 / 34）与按电话转化中位率（实采 10 电话 -> 2781 曝光 / 96 点击）
      const scale = spanDays / 7;
      const baseExp = (b7.exposure * 0.45 + Math.max(1, phoneLeads) * 420 * 0.55) * scale;
      const baseClk = (b7.clicks * 0.35 + Math.max(1, phoneLeads) * 10.5 * 0.65) * scale;
      exposure = Math.max(120, Math.round(baseExp * j()));
      clicks = Math.max(phoneLeads + 2, Math.round(baseClk * j()));
      cost = 0;
    } else {
      // 近 30 日及更长周期：严格围绕实采 30 日中位数（50005 / 526 / 519 / 299 / 827.79）与电话量融合
      const scale = spanDays / 30;
      const baseExp = (b30.exposure * 0.52 + Math.max(2, phoneLeads) * 1650 * 0.48) * scale;
      const baseClk = (b30.clicks * 0.48 + Math.max(2, phoneLeads) * 19.5 * 0.52) * scale;
      const baseCost = (b30.cost * 0.55 + Math.max(2, phoneLeads) * 28.5 * 0.45) * scale;
      exposure = Math.max(800, Math.round(baseExp * j()));
      clicks = Math.max(phoneLeads + 10, Math.round(baseClk * j()));
      cost = Number((baseCost * j()).toFixed(2));
      favorite = b30.favorite;
    }

    const visitRatio = mode === 'exact' ? 0.99 : (0.985 + Math.random() * 0.015);
    const visits = Math.min(clicks, Math.max(phoneLeads, Math.round(clicks * visitRatio)));
    const visitorRatio = mode === 'exact' ? 0.55 : (0.51 + Math.random() * 0.07);
    const visitors = Math.min(visits, Math.max(Math.min(visits, phoneLeads), Math.round(visits * visitorRatio)));

    const { nav, navUsers, storeUsers } = computeNavMetrics(phoneLeads, clicks, mode, state.member.navRatio);

    const values = {
      exposure,
      clicks,
      visits,
      visitors,
      cost,
      intentValue: 0,
      intentUsers: 0,
      share,
      favorite,
      phoneLeads,
      formLeads,
      cardLeads,
      consultLeads,
      orders,
      orderUsers: 0,
      nav,
      navUsers,
      storeUsers,
      mapScore: 0,
      comments: 0,
      goodComments: 0,
      midComments: 0,
      badComments: 0,
    };

    values.intentValue = computeIntentSum(values);
    const intentUserRatio = mode === 'exact' ? 0.82 : (0.78 + Math.random() * 0.16);
    values.intentUsers = values.intentValue === 0 ? 0 : Math.min(values.intentValue, Math.max(1, Math.round(values.intentValue * intentUserRatio)));

    return {
      values,
      compare: buildCompareDeltas(values, spanDays),
      dailySeries: buildMemberDailySeries(values, startStr, endStr, dailyMap),
      manual: false,
    };
  }

  function ensureCurrentMemberRecord() {
    const key = getMemberPeriodKey();
    if (!state.member.metricsByPeriod[key]) {
      state.member.metricsByPeriod[key] = generateMemberRecordForCurrentRange();
    }
    return state.member.metricsByPeriod[key];
  }

  function syncMemberWithPhoneLeads({ regenerateNonManual = false } = {}) {
    const key = getMemberPeriodKey();
    const { total: matchedPhones, dailyMap } = countPhoneLeadsInRange(state.member.startDate, state.member.endDate);
    let rec = state.member.metricsByPeriod[key];

    if (!rec || (regenerateNonManual && !rec.manual && state.member.syncPhoneLeads)) {
      rec = generateMemberRecordForCurrentRange();
      state.member.metricsByPeriod[key] = rec;
    } else if (state.member.syncPhoneLeads && rec.values.phoneLeads !== matchedPhones) {
      rec.values.phoneLeads = matchedPhones;
      rec.values.intentValue = computeIntentSum(rec.values);
      if (rec.values.intentUsers > rec.values.intentValue) {
        rec.values.intentUsers = rec.values.intentValue;
      } else if (rec.values.intentValue > 0 && rec.values.intentUsers === 0) {
        rec.values.intentUsers = Math.max(1, Math.round(rec.values.intentValue * 0.85));
      }
      if (!rec.manual) {
        updateRecordNavOnly(rec, state.member.startDate, state.member.endDate, dailyMap);
      }
      rec.dailySeries = buildMemberDailySeries(rec.values, state.member.startDate, state.member.endDate, dailyMap);
    }

    if (!state.member.profile.storeName && state.activeStoreName) {
      state.member.profile.storeName = state.activeStoreName;
    }
    if (!state.member.profile.shopId && state.shopId) {
      state.member.profile.shopId = state.shopId;
    }
    saveMemberState();
    return rec;
  }

  function saveMemberState() {
    try {
      localStorage.setItem(MEMBER_STORAGE_KEY, JSON.stringify({
        rangeDays: state.member.rangeDays,
        startDate: state.member.startDate,
        endDate: state.member.endDate,
        syncPhoneLeads: state.member.syncPhoneLeads,
        varianceMode: state.member.varianceMode,
        navRatio: state.member.navRatio,
        metricsByPeriod: state.member.metricsByPeriod,
        profile: state.member.profile,
      }));
    } catch {}
  }

  function loadMemberState() {
    setMemberRangeDays(7);
    state.member.profile.storeName = state.activeStoreName || els.storeName.value.trim();
    state.member.profile.shopId = state.shopId || getSessionShopId(state.member.profile.storeName);
    try {
      const saved = JSON.parse(localStorage.getItem(MEMBER_STORAGE_KEY));
      if (!saved) return;
      if (typeof saved.syncPhoneLeads === 'boolean') state.member.syncPhoneLeads = saved.syncPhoneLeads;
      if (['tight', 'natural', 'exact'].includes(saved.varianceMode)) state.member.varianceMode = saved.varianceMode;
      const hasSavedNavRatio = saved.navRatio !== undefined && saved.navRatio !== null;
      if (hasSavedNavRatio) {
        state.member.navRatio = sanitizeNavRatio(saved.navRatio);
      }
      if (saved.profile && typeof saved.profile === 'object') {
        state.member.profile = { ...state.member.profile, ...saved.profile };
      }
      if (saved.metricsByPeriod && typeof saved.metricsByPeriod === 'object') {
        state.member.metricsByPeriod = saved.metricsByPeriod;
      }
      // 兼容旧版缓存：首次升级时仅按默认 70% 比例刷新未手动修改过的导航指标，其余指标原样保留
      if (!hasSavedNavRatio && state.member.metricsByPeriod && typeof state.member.metricsByPeriod === 'object') {
        for (const [periodKey, rec] of Object.entries(state.member.metricsByPeriod)) {
          if (!rec || rec.manual || !rec.values) continue;
          const [pStart, pEnd] = periodKey.split('~');
          if (pStart && pEnd) {
            const { dailyMap } = countPhoneLeadsInRange(pStart, pEnd);
            updateRecordNavOnly(rec, pStart, pEnd, dailyMap);
          }
        }
      }
      if (typeof saved.rangeDays === 'number' && [1, 7, 30].includes(saved.rangeDays)) {
        setMemberRangeDays(saved.rangeDays);
      } else if (saved.startDate && saved.endDate) {
        state.member.rangeDays = 0;
        state.member.startDate = saved.startDate;
        state.member.endDate = saved.endDate;
        els.memberStartDate.value = saved.startDate;
        els.memberEndDate.value = saved.endDate;
        document.querySelectorAll('[data-member-days]').forEach((b) => b.classList.remove('selected'));
      }
    } catch {}
  }

  function formatKpiValue(val, decimal) {
    const num = Number(val) || 0;
    if (!decimal) return String(Math.round(num));
    return num === 0 ? '0' : String(Number(num.toFixed(decimal)));
  }

  function fillMemberGeneratorInputs(rec) {
    const v = rec.values;
    const p = state.member.profile;
    const { total: matchedPhones } = countPhoneLeadsInRange(state.member.startDate, state.member.endDate);
    els.memberPhoneSyncBadge.textContent = `当前周期电话线索匹配：${matchedPhones} 条`;
    els.memberSyncPhone.checked = state.member.syncPhoneLeads;
    if (els.memberNavRatio && document.activeElement !== els.memberNavRatio) {
      els.memberNavRatio.value = state.member.navRatio;
    }
    els.memberVarianceMode.value = state.member.varianceMode;

    els.mgExposure.value = v.exposure;
    els.mgClicks.value = v.clicks;
    els.mgVisits.value = v.visits;
    els.mgVisitors.value = v.visitors;
    els.mgCost.value = v.cost;
    els.mgIntentUsers.value = v.intentUsers;
    els.mgPhoneLeads.value = v.phoneLeads;
    els.mgPhoneLeads.disabled = state.member.syncPhoneLeads;
    els.mgShare.value = v.share;
    els.mgFavorite.value = v.favorite;
    els.mgFormLeads.value = v.formLeads;
    els.mgCardLeads.value = v.cardLeads;
    els.mgConsultLeads.value = v.consultLeads;
    els.mgOrders.value = v.orders;
    els.mgNav.value = v.nav;
    els.mgNavUsers.value = v.navUsers;
    els.mgStoreUsers.value = v.storeUsers;

    els.mpStoreName.value = p.storeName || state.activeStoreName;
    els.mpShopId.value = p.shopId || state.shopId;
    els.mpMemberType.value = p.memberType;
    els.mpStoreType.value = p.storeType;
    els.mpCity.value = p.city;
    els.mpAddress.value = p.address;
    els.mpStartTime.value = p.startTime;
    els.mpEndTime.value = p.endTime;
    els.mpStatus.value = p.status;
  }

  function renderMemberOverview(rec) {
    const prefix = getComparePrefix();
    els.memberOverviewGrid.innerHTML = MEMBER_KPI_DEFS.map((def) => {
      const valText = formatKpiValue(rec.values[def.key], def.decimal);
      const cmp = rec.compare?.[def.key] || { text: '持平', cls: 'equal' };
      const hiddenAttr = def.extra && !state.member.expandedMetrics ? ' hidden' : '';
      return `<div class="data-overview-item${def.extra ? ' is-extra' : ''}"${hiddenAttr}>
        <div class="data-overview-item-label" title="${escapeHtml(def.tip)}">
          <span>${escapeHtml(def.label)}</span>${QUES_SVG}
        </div>
        <div class="data-overview-item-value">${escapeHtml(valText)}</div>
        <div class="compare-value ${escapeHtml(cmp.cls)}">${escapeHtml(prefix)}<div class="value">${escapeHtml(cmp.text)}</div></div>
      </div>`;
    }).join('');
    els.memberExpandMetrics.setAttribute('aria-expanded', String(state.member.expandedMetrics));
    els.memberExpandMetricsText.textContent = state.member.expandedMetrics ? '收起' : '展开';
  }

  function renderMemberListTable() {
    const p = state.member.profile;
    const f = state.member.listFilter;
    const row = {
      storeName: p.storeName || state.activeStoreName || '未命名店铺',
      shopId: p.shopId || state.shopId || '651413018',
      memberType: p.memberType || '百度店铺会员',
      storeType: p.storeType || '真实门店',
      city: p.city || '合肥市',
      address: p.address || '-',
      startTime: p.startTime || '2026-08-25 00:00:00',
      endTime: p.endTime || '2027-08-24 23:59:59',
      status: p.status || '生效中',
    };

    const matchName = !f.name || row.storeName.toLowerCase().includes(f.name.toLowerCase());
    const matchStatus = !f.status || row.status === f.status;
    const matchType = !f.memberType || row.memberType === f.memberType;
    const visible = matchName && matchStatus && matchType;

    if (!visible) {
      els.memberTableBody.innerHTML = '';
      els.memberEmptyState.hidden = false;
      els.memberCheckAll.checked = false;
      state.member.selectedRow = false;
      els.memberRenewBtn.disabled = true;
      return;
    }

    const dotCls = row.status === '待生效' ? 'is-wait' : (row.status === '已失效' ? 'is-invalid' : '');
    els.memberEmptyState.hidden = true;
    els.memberTableBody.innerHTML = `<tr>
      <td class="checkbox-col"><input type="checkbox" class="one-checkbox" id="memberRowCheck" ${state.member.selectedRow ? 'checked' : ''} aria-label="选择店铺" /></td>
      <td class="store-cell" title="${escapeHtml(row.storeName)}">${escapeHtml(row.storeName)}</td>
      <td>${escapeHtml(row.shopId)}</td>
      <td>${escapeHtml(row.memberType)}</td>
      <td>${escapeHtml(row.storeType)}</td>
      <td>${escapeHtml(row.city)}</td>
      <td title="${escapeHtml(row.address)}">${escapeHtml(row.address)}</td>
      <td class="member-time-cell">${escapeHtml(row.startTime)}</td>
      <td class="member-time-cell">${escapeHtml(row.endTime)}</td>
      <td><span class="member-status-cell"><span class="member-status-dot ${dotCls}"></span><span>${escapeHtml(row.status)}</span></span></td>
    </tr>`;

    els.memberCheckAll.checked = state.member.selectedRow;
    els.memberRenewBtn.disabled = !state.member.selectedRow;
    $('#memberRowCheck')?.addEventListener('change', (e) => {
      state.member.selectedRow = e.target.checked;
      els.memberCheckAll.checked = state.member.selectedRow;
      els.memberRenewBtn.disabled = !state.member.selectedRow;
    });
  }

  function renderMemberChartLegend() {
    els.memberChartLegend.innerHTML = MEMBER_KPI_DEFS.map((def) => {
      const active = Boolean(state.member.chartSeriesEnabled[def.key]);
      return `<button type="button" class="legend-item${active ? '' : ' is-off'}" data-series-key="${def.key}">
        <span class="legend-line" style="background:${def.color}"></span>
        <span>${escapeHtml(def.label)}</span>
      </button>`;
    }).join('');
  }

  // 零依赖 Canvas 平滑折线图（还原官方 ECharts 曲线风格 + 鼠标悬浮 Tooltip）
  let chartLayoutCache = null;
  function drawMemberTrendChart() {
    if (!state.member.chartOpen || state.activeView !== 'member') return;
    const rec = ensureCurrentMemberRecord();
    const seriesData = rec.dailySeries;
    const dates = seriesData?.dates || [];
    const canvas = els.memberTrendCanvas;
    if (!canvas || !dates.length) return;

    const wrap = canvas.parentElement;
    const width = Math.max(400, Math.floor(wrap.clientWidth || 1000));
    const height = 240;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const activeDefs = MEMBER_KPI_DEFS.filter((d) => state.member.chartSeriesEnabled[d.key]);
    const padL = 54;
    const padR = 20;
    const padT = 14;
    const padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    let maxVal = 0;
    for (const def of activeDefs) {
      const arr = seriesData[def.key] || [];
      for (const v of arr) if (v > maxVal) maxVal = v;
    }
    if (maxVal <= 0) maxVal = 10;
    const stepBase = Math.pow(10, Math.floor(Math.log10(maxVal)));
    const niceStep = [1, 2, 2.5, 5, 10].map((m) => m * stepBase).find((s) => maxVal / s <= 5) || stepBase * 2;
    const yMax = Math.max(niceStep, Math.ceil(maxVal / niceStep) * niceStep);
    const ticks = Math.max(2, Math.round(yMax / niceStep));

    // 网格线 & Y 轴文字
    ctx.font = '12px "Noto Sans SC", "Microsoft YaHei", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= ticks; i++) {
      const val = (yMax / ticks) * i;
      const y = padT + plotH - (plotH * i) / ticks;
      ctx.strokeStyle = i === 0 ? '#d3d9e6' : '#eef1f6';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, Math.round(y) + 0.5);
      ctx.lineTo(width - padR, Math.round(y) + 0.5);
      ctx.stroke();
      ctx.fillStyle = '#848b99';
      const label = val >= 1000 ? Math.round(val).toLocaleString('en-US') : String(Number(val.toFixed(1)));
      ctx.fillText(label, padL - 10, y);
    }

    const xOf = (idx) => dates.length === 1 ? padL + plotW / 2 : padL + (plotW * idx) / (dates.length - 1);
    const yOf = (val) => padT + plotH - (plotH * (Math.max(0, val) / yMax));

    // X 轴日期刻度（最多均匀展示 ~12 个）
    const maxLabels = Math.min(dates.length, Math.max(4, Math.floor(plotW / 86)));
    const labelStep = Math.max(1, Math.ceil(dates.length / maxLabels));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#848b99';
    for (let i = 0; i < dates.length; i += labelStep) {
      ctx.fillText(dates[i], xOf(i), padT + plotH + 10);
    }

    // 绘制平滑曲线
    for (const def of activeDefs) {
      const arr = seriesData[def.key] || [];
      if (!arr.length) continue;
      ctx.strokeStyle = def.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      arr.forEach((v, i) => {
        const x = xOf(i);
        const y = yOf(v);
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          const prevX = xOf(i - 1);
          const prevY = yOf(arr[i - 1]);
          const cpX = (prevX + x) / 2;
          ctx.bezierCurveTo(cpX, prevY, cpX, y, x, y);
        }
      });
      ctx.stroke();

      if (arr.length === 1) {
        ctx.fillStyle = def.color;
        ctx.beginPath();
        ctx.arc(xOf(0), yOf(arr[0]), 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    chartLayoutCache = { dates, activeDefs, seriesData, padL, padR, padT, plotW, plotH, xOf };
  }

  function renderMemberView() {
    const rec = ensureCurrentMemberRecord();
    renderMemberOverview(rec);
    fillMemberGeneratorInputs(rec);
    renderMemberListTable();
    renderMemberChartLegend();
    els.memberChartHeader.classList.toggle('is-open', state.member.chartOpen);
    els.memberChartPanel.hidden = !state.member.chartOpen;
    els.memberToggleChart.setAttribute('aria-expanded', String(state.member.chartOpen));
    els.memberToggleChartText.textContent = state.member.chartOpen ? '收起曲线图' : '展开曲线图';
    if (state.member.chartOpen) {
      requestAnimationFrame(() => drawMemberTrendChart());
    }
    els.headerShopName.textContent = state.member.profile.storeName || state.activeStoreName || '未选择店铺';
  }

  function applyMemberManualEdits(event) {
    event?.preventDefault();
    const rec = ensureCurrentMemberRecord();
    const { total: matchedPhones, dailyMap } = countPhoneLeadsInRange(state.member.startDate, state.member.endDate);
    state.member.syncPhoneLeads = els.memberSyncPhone.checked;
    state.member.varianceMode = els.memberVarianceMode.value;
    if (els.memberNavRatio) {
      state.member.navRatio = sanitizeNavRatio(els.memberNavRatio.value);
      els.memberNavRatio.value = state.member.navRatio;
    }

    const toNum = (el, decimal = false) => {
      const n = Number(el.value);
      if (!Number.isFinite(n) || n < 0) return 0;
      return decimal ? Number(n.toFixed(2)) : Math.round(n);
    };

    const next = { ...rec.values };
    next.exposure = toNum(els.mgExposure);
    next.clicks = toNum(els.mgClicks);
    next.visits = toNum(els.mgVisits);
    next.visitors = toNum(els.mgVisitors);
    next.cost = toNum(els.mgCost, true);
    next.phoneLeads = state.member.syncPhoneLeads ? matchedPhones : toNum(els.mgPhoneLeads);
    next.share = toNum(els.mgShare);
    next.favorite = toNum(els.mgFavorite);
    next.formLeads = toNum(els.mgFormLeads);
    next.cardLeads = toNum(els.mgCardLeads);
    next.consultLeads = toNum(els.mgConsultLeads);
    next.orders = toNum(els.mgOrders);
    next.nav = toNum(els.mgNav);
    next.navUsers = toNum(els.mgNavUsers);
    next.storeUsers = toNum(els.mgStoreUsers);
    next.intentValue = computeIntentSum(next);
    next.intentUsers = Math.min(next.intentValue, toNum(els.mgIntentUsers));

    rec.values = next;
    rec.manual = true;
    rec.dailySeries = buildMemberDailySeries(next, state.member.startDate, state.member.endDate, dailyMap);

    // 同步档案字段（并同步顶栏店铺名）
    const newStoreName = els.mpStoreName.value.trim();
    const newShopId = els.mpShopId.value.trim();
    if (newStoreName) {
      state.member.profile.storeName = newStoreName;
      state.activeStoreName = newStoreName;
      els.storeName.value = newStoreName;
    }
    if (newShopId) {
      state.member.profile.shopId = newShopId;
    }
    state.member.profile.memberType = els.mpMemberType.value;
    state.member.profile.storeType = els.mpStoreType.value;
    state.member.profile.city = els.mpCity.value.trim() || '合肥市';
    state.member.profile.address = els.mpAddress.value.trim() || '-';
    state.member.profile.startTime = els.mpStartTime.value.trim() || '2026-08-25 00:00:00';
    state.member.profile.endTime = els.mpEndTime.value.trim() || '2027-08-24 23:59:59';
    state.member.profile.status = els.mpStatus.value;

    saveMemberState();
    renderMemberView();
    showToast('会员数据与档案微调已保存');
  }

  function exportMemberCsv() {
    const rec = ensureCurrentMemberRecord();
    const fields = ['统计开始日期', '统计结束日期', ...MEMBER_KPI_DEFS.map((d) => d.label)];
    const values = [state.member.startDate, state.member.endDate, ...MEMBER_KPI_DEFS.map((d) => formatKpiValue(rec.values[d.key], d.decimal))];
    const csvCell = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const content = '\ufeff' + fields.map(csvCell).join(',') + '\n' + values.map(csvCell).join(',');
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(state.member.profile.storeName || '店铺').trim()}_会员数据总览_${state.member.startDate}_${state.member.endDate}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('会员数据报表已导出');
  }

  /* ==================== 事件绑定 ==================== */
  // 电话线索事件
  els.form.addEventListener('submit', generate);
  document.querySelectorAll('[data-step]').forEach((button) => button.addEventListener('click', () => { const next = Math.max(1, Math.min(500, Number(els.leadCount.value || 1) + Number(button.dataset.step))); els.leadCount.value = next; }));
  document.querySelectorAll('[data-generator-days]').forEach((button) => button.addEventListener('click', () => setGeneratorRange(Number(button.dataset.generatorDays))));
  [els.startTime, els.endTime].forEach((input) => input.addEventListener('input', () => { document.querySelectorAll('[data-generator-days]').forEach((button) => button.classList.remove('selected')); if (els.dateWeight.value === 'custom') renderCustomWeights(); }));
  els.dateWeight.addEventListener('change', updateWeightUI);
  els.customWeightList.addEventListener('input', (event) => { if (event.target.dataset.weightDate) state.customDateWeights.set(event.target.dataset.weightDate, Math.max(0, Number(event.target.value) || 0)); });
  $('#applyFilters').addEventListener('click', () => { if (applyFilters()) showToast(`筛选到 ${state.filtered.length} 条线索`); });
  $('#clearFilters').addEventListener('click', () => { els.idFilter.value = ''; els.phoneFilter.value = ''; els.channelFilter.value = ''; els.filterStartDate.value = ''; els.filterEndDate.value = ''; document.querySelectorAll('#viewPhoneClue .quick-dates button').forEach((b) => b.classList.remove('selected')); applyFilters(); });
  document.querySelectorAll('#viewPhoneClue .quick-dates button').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('#viewPhoneClue .quick-dates button').forEach((b) => b.classList.remove('selected')); button.classList.add('selected'); const today = new Date(); const end = new Date(today); const start = new Date(today); const days = Number(button.dataset.days); if (days === 1) { start.setDate(start.getDate() - 1); end.setDate(end.getDate() - 1); } else if (days === 7) { start.setDate(start.getDate() - 6); } els.filterStartDate.value = `${start.getFullYear()}-${pad(start.getMonth() + 1)}-${pad(start.getDate())}`; els.filterEndDate.value = `${end.getFullYear()}-${pad(end.getMonth() + 1)}-${pad(end.getDate())}`; applyFilters(); }));
  $('#exportButton').addEventListener('click', exportCsv);
  $('#exportImage').addEventListener('click', (e) => exportAsImage(e.currentTarget));
  [els.filterStartDate, els.filterEndDate].forEach((input) => input.addEventListener('input', () => document.querySelectorAll('#viewPhoneClue .quick-dates button').forEach((b) => b.classList.remove('selected'))));
  $('#calendarTrigger')?.addEventListener('click', () => { if (typeof els.filterStartDate.showPicker === 'function') { els.filterStartDate.showPicker(); } else { els.filterStartDate.focus(); } });
  els.pageSize.addEventListener('change', () => { state.pageSize = Number(els.pageSize.value); state.currentPage = 1; render(); });
  els.prevPage.addEventListener('click', () => { if (state.currentPage > 1) { state.currentPage--; render(); } });
  els.nextPage.addEventListener('click', () => { const max = Math.max(1, Math.ceil(state.filtered.length / state.pageSize)); if (state.currentPage < max) { state.currentPage++; render(); } });
  els.pageButtons.addEventListener('click', (event) => { const page = Number(event.target.dataset.page); if (page) { state.currentPage = page; render(); } });
  $('#goPage').addEventListener('click', () => { const max = Math.max(1, Math.ceil(state.filtered.length / state.pageSize)); state.currentPage = Math.min(max, Math.max(1, Number(els.gotoPage.value) || 1)); render(); });
  els.phoneButton.addEventListener('click', () => { state.showFullPhone = !state.showFullPhone; render(); if (state.showFullPhone) els.dialog.showModal(); });
  $('#closeDialog').addEventListener('click', () => els.dialog.close());
  $('#confirmDialog').addEventListener('click', () => els.dialog.close());
  $('#openGenerator').addEventListener('click', () => { $('#generatorCard').scrollIntoView({ behavior: 'smooth', block: 'center' }); els.storeName.focus(); });
  els.body.addEventListener('click', (e) => { if (e.target.dataset.recording) showToast('模拟录音：该线索通话已接通'); if (e.target.dataset.source) showToast('线索来自店铺页面的电话咨询'); });

  // 会员板块事件
  document.querySelectorAll('[data-member-days]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMemberRangeDays(Number(btn.dataset.memberDays));
      syncMemberWithPhoneLeads();
      renderMemberView();
    });
  });

  [els.memberStartDate, els.memberEndDate].forEach((input) => {
    input.addEventListener('change', () => {
      const s = els.memberStartDate.value;
      const e = els.memberEndDate.value;
      if (!s || !e) return;
      if (s > e) {
        showToast('结束日期不能早于开始日期');
        els.memberStartDate.value = state.member.startDate;
        els.memberEndDate.value = state.member.endDate;
        return;
      }
      state.member.rangeDays = 0;
      state.member.startDate = s;
      state.member.endDate = e;
      document.querySelectorAll('[data-member-days]').forEach((b) => b.classList.remove('selected'));
      syncMemberWithPhoneLeads();
      renderMemberView();
    });
  });

  $('#memberCalendarTrigger')?.addEventListener('click', () => {
    if (typeof els.memberStartDate.showPicker === 'function') els.memberStartDate.showPicker();
    else els.memberStartDate.focus();
  });

  els.memberExpandMetrics.addEventListener('click', () => {
    state.member.expandedMetrics = !state.member.expandedMetrics;
    renderMemberOverview(ensureCurrentMemberRecord());
  });

  els.memberToggleChart.addEventListener('click', () => {
    state.member.chartOpen = !state.member.chartOpen;
    els.memberChartHeader.classList.toggle('is-open', state.member.chartOpen);
    els.memberChartPanel.hidden = !state.member.chartOpen;
    els.memberToggleChart.setAttribute('aria-expanded', String(state.member.chartOpen));
    els.memberToggleChartText.textContent = state.member.chartOpen ? '收起曲线图' : '展开曲线图';
    if (state.member.chartOpen) {
      requestAnimationFrame(() => drawMemberTrendChart());
    }
  });

  els.memberChartLegend.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-series-key]');
    if (!btn) return;
    const key = btn.dataset.seriesKey;
    state.member.chartSeriesEnabled[key] = !state.member.chartSeriesEnabled[key];
    // 至少保留一条可见曲线，避免画布空掉
    if (!Object.values(state.member.chartSeriesEnabled).some(Boolean)) {
      state.member.chartSeriesEnabled[key] = true;
    }
    renderMemberChartLegend();
    drawMemberTrendChart();
  });

  els.memberTrendCanvas?.addEventListener('mousemove', (e) => {
    if (!chartLayoutCache) return;
    const rect = els.memberTrendCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const { dates, activeDefs, seriesData, padL, plotW } = chartLayoutCache;
    if (mx < padL - 8 || mx > padL + plotW + 8 || !dates.length) {
      els.memberChartTooltip.hidden = true;
      return;
    }
    const idx = dates.length === 1 ? 0 : Math.min(dates.length - 1, Math.max(0, Math.round(((mx - padL) / plotW) * (dates.length - 1))));
    const dateStr = dates[idx];
    const rowsHtml = activeDefs.map((def) => {
      const val = seriesData[def.key]?.[idx] ?? 0;
      return `<div class="chart-tooltip-row"><span><i class="chart-tooltip-dot" style="background:${def.color}"></i>${escapeHtml(def.label)}</span><strong>${escapeHtml(formatKpiValue(val, def.decimal))}</strong></div>`;
    }).join('');
    els.memberChartTooltip.innerHTML = `<div class="chart-tooltip-date">${escapeHtml(dateStr)}</div>${rowsHtml}`;
    els.memberChartTooltip.hidden = false;
    const tipX = Math.min(rect.width - 170, Math.max(12, mx + 14));
    els.memberChartTooltip.style.left = `${tipX}px`;
    els.memberChartTooltip.style.top = '12px';
  });

  els.memberTrendCanvas?.addEventListener('mouseleave', () => {
    els.memberChartTooltip.hidden = true;
  });

  window.addEventListener('resize', () => {
    if (state.activeView === 'member' && state.member.chartOpen) {
      drawMemberTrendChart();
    }
  });

  els.memberSyncPhone.addEventListener('change', () => {
    state.member.syncPhoneLeads = els.memberSyncPhone.checked;
    els.mgPhoneLeads.disabled = state.member.syncPhoneLeads;
    if (state.member.syncPhoneLeads) {
      syncMemberWithPhoneLeads();
      renderMemberView();
      showToast('已同步当前日期范围内的电话线索数');
    } else {
      saveMemberState();
    }
  });

  function applyNavRatioChange({ normalizeInput = false, silent = false } = {}) {
    if (!els.memberNavRatio) return;
    const raw = els.memberNavRatio.value;
    if (!normalizeInput && (raw === '' || raw === null || raw === undefined)) return;
    const nextRatio = sanitizeNavRatio(raw);
    state.member.navRatio = nextRatio;
    if (normalizeInput) {
      els.memberNavRatio.value = nextRatio;
    }
    const rec = ensureCurrentMemberRecord();
    const { dailyMap } = countPhoneLeadsInRange(state.member.startDate, state.member.endDate);
    updateRecordNavOnly(rec, state.member.startDate, state.member.endDate, dailyMap);
    saveMemberState();
    renderMemberView();
    if (!silent) {
      showToast(`导航比例已调整为 ${nextRatio}%（导航量 ${rec.values.nav} · 导航用户 ${rec.values.navUsers} · 到店 ${rec.values.storeUsers}）`);
    }
  }

  els.memberNavRatio?.addEventListener('input', () => applyNavRatioChange({ normalizeInput: false, silent: true }));
  els.memberNavRatio?.addEventListener('change', () => applyNavRatioChange({ normalizeInput: true, silent: false }));
  els.memberNavRatio?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      applyNavRatioChange({ normalizeInput: true, silent: false });
      els.memberNavRatio.blur();
    }
  });

  els.memberVarianceMode.addEventListener('change', () => {
    state.member.varianceMode = els.memberVarianceMode.value;
    saveMemberState();
  });

  $('#memberAutoGenerate').addEventListener('click', () => {
    state.member.varianceMode = els.memberVarianceMode.value;
    state.member.syncPhoneLeads = els.memberSyncPhone.checked;
    if (els.memberNavRatio) {
      state.member.navRatio = sanitizeNavRatio(els.memberNavRatio.value);
      els.memberNavRatio.value = state.member.navRatio;
    }
    const key = getMemberPeriodKey();
    state.member.metricsByPeriod[key] = generateMemberRecordForCurrentRange();
    saveMemberState();
    renderMemberView();
    const rec = state.member.metricsByPeriod[key];
    showToast(`已按中位数重新生成（电话线索 ${rec.values.phoneLeads} 条 · 导航量 ${rec.values.nav} · 曝光 ${rec.values.exposure}）`);
  });

  els.memberGeneratorForm.addEventListener('submit', applyMemberManualEdits);
  $('#memberExportCsv').addEventListener('click', exportMemberCsv);
  $('#memberExportImage').addEventListener('click', (e) => exportAsImage(e.currentTarget));
  $('#openMemberGenerator').addEventListener('click', () => {
    $('#memberGeneratorCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
    els.mgExposure.focus();
  });

  // 会员列表筛选与复选框
  $('#memberListApplyFilter').addEventListener('click', () => {
    state.member.listFilter = {
      name: els.memberListNameFilter.value.trim(),
      status: els.memberListStatusFilter.value,
      memberType: els.memberListTypeFilter.value,
    };
    renderMemberListTable();
  });

  $('#memberListClearFilter').addEventListener('click', () => {
    els.memberListNameFilter.value = '';
    els.memberListStatusFilter.value = '';
    els.memberListTypeFilter.value = '';
    state.member.listFilter = { name: '', status: '', memberType: '' };
    renderMemberListTable();
  });

  els.memberCheckAll.addEventListener('change', (e) => {
    state.member.selectedRow = e.target.checked;
    renderMemberListTable();
  });

  els.memberRenewBtn.addEventListener('click', () => showToast('当前店铺会员在有效期内'));
  $('#memberRuleBtn')?.addEventListener('click', () => showToast('店铺已完成认证且符合百度店铺会员开通条件'));
  $('#memberAgreementBtn')?.addEventListener('click', () => showToast('已签署《百度店铺会员服务协议》'));
  $('#memberInvoiceBtn')?.addEventListener('click', () => showToast('暂无待开具发票记录'));
  $('#memberDiagBtn')?.addEventListener('click', () => showToast('当前门店出卡状态正常'));

  // 左侧菜单折叠 & 单页板块切换
  document.querySelectorAll('.sidebar .nav-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const section = btn.closest('.nav-section');
      if (!section) return;
      const open = section.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  document.querySelectorAll('.sidebar [data-nav-view]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveView(link.dataset.navView);
    });
  });

  window.addEventListener('hashchange', () => {
    if (location.hash === '#member') setActiveView('member', { updateHash: false });
    else if (location.hash === '#phoneClue') setActiveView('phoneClue', { updateHash: false });
  });

  // 隐藏模式：两个板块的按钮、全局快捷键 Ctrl+Shift+H、双击左上角 Logo
  els.stealthButton?.addEventListener('click', () => setStealthMode(true));
  els.memberStealthButton?.addEventListener('click', () => setStealthMode(true));
  els.brandLogoTrigger?.addEventListener('dblclick', (event) => {
    event.preventDefault();
    toggleStealthMode();
  });
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'h') {
      event.preventDefault();
      toggleStealthMode();
    }
  });
  window.addEventListener('message', (event) => {
    if (event.origin !== window.location.origin) return;
    if (event.data && event.data.type === 'lead-generator-stealth-toggle') {
      toggleStealthMode();
    }
  });

  // 加载离线官方会员 Banner 图
  if (els.memberBannerImg && window.MEMBER_BANNER_DATA_URL) {
    els.memberBannerImg.src = window.MEMBER_BANNER_DATA_URL;
  }

  // 初始化
  setStealthMode(isStealthMode(), { silent: true });
  if (!load()) generate();
  else {
    state.filtered = [...state.leads];
    render();
  }
  updateWeightUI();
  loadMemberState();
  syncMemberWithPhoneLeads();

  const startView = location.hash === '#member'
    ? 'member'
    : (location.hash === '#phoneClue' ? 'phoneClue' : (localStorage.getItem(VIEW_KEY) || 'phoneClue'));
  setActiveView(startView, { updateHash: false });
})();
