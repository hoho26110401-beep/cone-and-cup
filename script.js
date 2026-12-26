const photo = (id, width = 720) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=83`;

const products = [
  { ko: "밀키 모닝", en: "MILKY MORNING", desc: "부드럽고 진한 우유 본연의 달콤함", price: 4500, best: 1, image: photo("photo-1563805042-7684c019e1cb"), alt: "부드러운 밀크 젤라또 콘" },
  { ko: "바닐라 블룸", en: "VANILLA BLOOM", desc: "향긋한 바닐라 빈과 고소한 크림의 조화", price: 4800, best: 5, image: photo("photo-1560008581-09826d1de69e"), alt: "바닐라 빈을 곁들인 크리미한 젤라또" },
  { ko: "스트로베리 피크닉", en: "STRAWBERRY PICNIC", desc: "새콤달콤한 딸기와 산뜻한 우유 맛", price: 5000, best: 2, image: photo("photo-1517093157656-b9eccef91cb1"), alt: "신선한 딸기를 얹은 핑크 젤라또" },
  { ko: "초코 딥 다이브", en: "CHOCO DEEP DIVE", desc: "진한 다크 초콜릿의 깊고 묵직한 풍미", price: 5000, best: 3, image: photo("photo-1570197788417-0e82375c9371"), alt: "진한 초콜릿 젤라또 스쿱" },
  { ko: "피스타치오 가든", en: "PISTACHIO GARDEN", desc: "고소하고 진한 피스타치오의 풍미", price: 5500, special: true, image: photo("photo-1557142046-c704a3adf364"), alt: "피스타치오와 그린 젤라또" },
  { ko: "복숭아 소다팝", en: "PEACH SODA POP", desc: "달콤한 복숭아 향이 돋보이는 산뜻한 맛", price: 5000, image: photo("photo-1501446529957-6226bd447c46"), alt: "복숭아 조각과 산뜻한 과일 젤라또" },
  { ko: "망고 선샤인", en: "MANGO SUNSHINE", desc: "잘 익은 망고의 진하고 달콤한 맛", price: 5000, image: photo("photo-1497034825429-c343d7c6a68f"), alt: "잘 익은 망고를 담은 골든 젤라또" },
  { ko: "민트 클라우드", en: "MINT CLOUD", desc: "청량한 민트와 달콤한 초콜릿 조각", price: 5000, image: photo("photo-1488900128323-21503983a07e"), alt: "민트 초콜릿 젤라또 디저트" },
  { ko: "쿠키 크럼블", en: "COOKIE CRUMBLE", desc: "바삭한 쿠키 조각이 들어간 달콤한 크림", price: 5000, best: 4, image: photo("photo-1567206563064-6f60f40a2b57"), alt: "쿠키 크럼블을 올린 크림 젤라또" },
  { ko: "솔티 카라멜 웨이브", en: "SALTY CARAMEL WAVE", desc: "짭조름한 소금과 달콤한 카라멜의 조화", price: 5000, image: photo("photo-1505394033641-40c6ad1178d7"), alt: "카라멜 소스가 흐르는 젤라또" },
  { ko: "제주 그린티", en: "JEJU GREEN TEA", desc: "쌉싸름하고 깊은 제주 말차의 맛", price: 5000, special: true, image: photo("photo-1515823064-d6e0c04616a7"), alt: "깊은 녹차와 말차 젤라또" },
  { ko: "레몬 선데이", en: "LEMON SUNDAY", desc: "상큼하고 깔끔한 레몬 소르베", price: 4800, image: photo("photo-1513558161293-cdab4e38f7c1"), alt: "레몬과 상큼한 소르베" },
  { ko: "블루베리 드림", en: "BLUEBERRY DREAM", desc: "새콤한 블루베리와 부드러운 요거트", price: 5000, image: photo("photo-1490474418585-ba9bad8fd0ea"), alt: "블루베리를 곁들인 요거트 젤라또" },
  { ko: "초코 브라우니 밤", en: "CHOCO BROWNIE NIGHT", desc: "진한 초콜릿과 꾸덕한 브라우니 조각", price: 5500, image: photo("photo-1551024506-0bccd828d307"), alt: "브라우니 조각이 듬뿍 든 초콜릿 디저트" },
  { ko: "허니 치즈 케이크", en: "HONEY CHEESECAKE", desc: "달콤한 꿀과 고소한 치즈 케이크 풍미", price: 5500, image: photo("photo-1533134242443-d4fd215305ad"), alt: "꿀을 곁들인 치즈케이크 젤라또" },
  { ko: "로투스 스윗 데이", en: "LOTUS SWEET DAY", desc: "시나몬 향이 은은한 로투스 쿠키 맛", price: 5200, image: photo("photo-1578985545062-69928b1d9587"), alt: "시나몬 쿠키 크럼블 아이스크림" },
  { ko: "체리 베리 팝", en: "CHERRY BERRY POP", desc: "상큼한 체리와 베리의 달콤한 조합", price: 5000, image: photo("photo-1464305795204-6f5bbfc7fb81"), alt: "체리와 베리 과일 젤라또" },
  { ko: "아몬드 크런치", en: "ALMOND CRUNCH", desc: "고소한 아몬드와 바삭한 견과류", price: 5200, image: photo("photo-1571506165871-ee72a35bc9d4"), alt: "구운 아몬드와 견과류를 올린 젤라또" },
  { ko: "티라미수 키스", en: "TIRAMISU KISS", desc: "커피 향과 마스카포네 치즈의 부드러운 조화", price: 5500, image: photo("photo-1571877227200-a0d98ea607e9"), alt: "커피와 마스카포네 풍미의 티라미수 아이스크림" },
  { ko: "요거트 스노우", en: "YOGURT SNOW", desc: "산뜻하고 깔끔한 플레인 요거트 맛", price: 4800, image: photo("photo-1499636136210-6f4ee915583e"), alt: "산뜻한 플레인 요거트 젤라또" }
];

const posts = [
  { image: photo("photo-1563805042-7684c019e1cb", 700), alt: "콘 위에 쌓인 오늘의 젤라또", caption: "오늘의 작은 행복은 밀키 모닝으로 시작해요. ☁️", likes: 284, comments: 18 },
  { image: photo("photo-1517093157656-b9eccef91cb1", 700), alt: "딸기를 곁들인 계절 젤라또", caption: "딸기가 가장 맛있는 계절, 딸기 피크닉 한 스쿱 🍓", likes: 392, comments: 26 },
  { image: photo("photo-1554118811-1e0d58224f24", 700), alt: "햇살이 드는 동네 가게 외관", caption: "햇살 좋은 날, 창가 자리가 비어 있어요. 놀러오세요!", likes: 176, comments: 9 },
  { image: photo("photo-1497034825429-c343d7c6a68f", 700), alt: "진한 초콜릿 젤라또", caption: "초콜릿을 좋아한다면 초코 딥 다이브를 추천해요 🍫", likes: 305, comments: 21 },
  { image: photo("photo-1557142046-c704a3adf364", 700), alt: "고소한 피스타치오 디저트", caption: "이번 주의 스페셜, 피스타치오 가든이 도착했어요 💚", likes: 421, comments: 33 },
  { image: photo("photo-1559925393-8be0ec4767c8", 700), alt: "따뜻하고 아늑한 매장 안쪽", caption: "좋아하는 사람과 마주 앉아 한 스쿱씩 나누기.", likes: 198, comments: 12 },
  { image: photo("photo-1513558161293-cdab4e38f7c1", 700), alt: "상큼한 레몬과 여름 디저트", caption: "상큼한 레몬 선데이로 잠깐의 여름 산책 🍋", likes: 263, comments: 17 },
  { image: photo("photo-1533134242443-d4fd215305ad", 700), alt: "꿀과 치즈케이크 디저트", caption: "꿀 한 방울, 치즈 케이크 한 조각. 달콤한 오후예요.", likes: 347, comments: 24 }
];

const money = value => `₩${value.toLocaleString("ko-KR")}`;
const bestGrid = document.querySelector("#best-grid");
const menuGrid = document.querySelector("#menu-grid");
const filterTabs = [...document.querySelectorAll(".filter-tab")];
const searchInput = document.querySelector("#menu-search");
const productModal = document.querySelector("#product-modal");
const orderModal = document.querySelector("#order-modal");
const cartModal = document.querySelector("#cart-modal");
const postModal = document.querySelector("#post-modal");
let activeFilter = "ALL";
let cart = [];
let currentPostIndex = null;
let toastTimer;

function badgeMarkup(item) {
  if (item.best) return `<span class="product-badge best">BEST ${item.best}</span>`;
  if (item.special) return `<span class="product-badge special">SPECIAL</span>`;
  return "";
}

function renderBest() {
  bestGrid.innerHTML = products.filter(item => item.best && item.best <= 4).map(item => `
    <article class="best-card" tabindex="0" role="button" aria-label="${item.ko} 상세 보기" data-product="${item.en}">
      <div class="product-image" style="background-image:url('${item.image}')" role="img" aria-label="${item.alt}">${badgeMarkup(item)}</div>
      <div class="product-meta"><div><h4 class="product-name">${item.ko}</h4><span class="product-en">${item.en}</span></div><span class="product-price">${money(item.price)}</span></div>
    </article>`).join("");
}

function filteredProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  return products.filter(item => {
    const filterMatch = activeFilter === "ALL" || (activeFilter === "BEST" && item.best) || (activeFilter === "SPECIAL" && item.special);
    return filterMatch && (!query || `${item.ko} ${item.en} ${item.desc}`.toLocaleLowerCase().includes(query));
  });
}

function renderMenu() {
  const shown = filteredProducts();
  if (!shown.length) {
    menuGrid.innerHTML = `<div class="empty-state">찾으시는 맛이 없어요. 다른 이름으로 검색해 보세요.</div>`;
    return;
  }
  menuGrid.innerHTML = shown.map(item => `
    <article class="product-card" tabindex="0" role="button" aria-label="${item.ko} 상세 보기" data-product="${item.en}">
      <div class="product-image" style="background-image:url('${item.image}')" role="img" aria-label="${item.alt}">${badgeMarkup(item)}</div>
      <div class="product-meta"><div><h3 class="product-name">${item.ko}</h3><span class="product-en">${item.en}</span><p class="product-description">${item.desc}</p></div><span class="product-price">${money(item.price)}</span></div>
    </article>`).join("");
}

function openProduct(item) {
  document.querySelector("#product-detail").innerHTML = `
    <div class="product-detail-layout">
      <div class="detail-image" style="background-image:url('${item.image}')" role="img" aria-label="${item.alt}"></div>
      <div class="detail-copy">${badgeMarkup(item)}<h2 class="product-name">${item.ko}</h2><span class="product-en">${item.en}</span><p class="product-description">${item.desc}</p><p class="detail-price">${money(item.price)}</p><button class="button button-pink" data-detail-order="${item.en}">이 맛으로 주문하기 <span>↗</span></button></div>
    </div>`;
  productModal.showModal();
}

function flavorRow(index, selected = 0) {
  const options = products.map((item, i) => `<option value="${i}" ${i === selected ? "selected" : ""}>${item.ko} · ${money(item.price)}</option>`).join("");
  return `<div class="flavor-select-row"><label for="flavor-${index}">스쿱 ${index}</label><select id="flavor-${index}" name="flavor" required>${options}</select></div>`;
}

function getOrderOptions() {
  const count = Number(document.querySelector('input[name="scoops"]:checked').value);
  const serve = document.querySelector('input[name="serve"]:checked').value;
  const flavorIds = [...document.querySelectorAll('select[name="flavor"]')].map(select => Number(select.value));
  const selected = flavorIds.slice(0, count).map(id => products[id]);
  return { count, serve, selected, total: selected.reduce((sum, item) => sum + item.price, 0) + (serve === "cone" ? 500 : 0) };
}

function updateOrderForm() {
  const count = Number(document.querySelector('input[name="scoops"]:checked').value);
  const current = [...document.querySelectorAll('select[name="flavor"]')].map(select => Number(select.value));
  document.querySelector("#flavor-selects").innerHTML = Array.from({ length: count }, (_, i) => flavorRow(i + 1, current[i] ?? 0)).join("");
  document.querySelector("#order-total").textContent = money(getOrderOptions().total);
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function syncCart() {
  const count = cart.reduce((sum, item) => sum + item.count, 0);
  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#cart-title-count").textContent = `(${count})`;
  document.querySelector("#cart-total").textContent = money(cart.reduce((sum, item) => sum + item.total, 0));
  const list = document.querySelector("#cart-items");
  list.innerHTML = cart.length ? cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-item-image" style="background-image:url('${item.selected[0].image}')" role="img" aria-label="${item.selected[0].alt}"></div>
      <div><b>${item.selected.map(flavor => flavor.ko).join(" + ")}</b><small>${item.count} 스쿱 · ${item.serve === "cone" ? "콘" : "컵"}</small></div>
      <div class="cart-item-price"><strong>${money(item.total)}</strong><button class="remove-item" data-remove="${index}" aria-label="장바구니 항목 삭제">삭제</button></div>
    </div>`).join("") : `<div class="cart-empty"><span>♡</span>아직 담긴 스쿱이 없어요.</div>`;
}

function renderPosts() {
  document.querySelector("#social-grid").innerHTML = posts.map((post, index) => `
    <article class="social-post" tabindex="0" role="button" aria-label="게시물 보기, 좋아요 ${post.likes}개, 댓글 ${post.comments}개" data-post="${index}" style="background-image:url('${post.image}')">
      <span class="post-overlay"><span>♥ ${post.likes}</span><span>▢ ${post.comments}</span></span>
    </article>`).join("");
}

function openPost(index) {
  currentPostIndex = index;
  const post = posts[index];
  document.querySelector("#post-detail").innerHTML = `
    <div class="post-detail-layout">
      <div class="post-detail-image" style="background-image:url('${post.image}')" role="img" aria-label="${post.alt}"></div>
      <div class="post-detail-copy">
        <div class="post-detail-user"><span class="mini-avatar">c<span>&</span>c</span>@coneandcup <span class="verified">✳</span></div>
        <p class="post-caption"><b>@coneandcup</b>${post.caption}</p>
        <div class="post-detail-spacer"></div>
        <div class="post-actions"><button id="post-like" aria-label="좋아요">♡</button></div>
        <div class="post-likes" id="post-likes">${post.likes.toLocaleString()} likes</div>
        <p class="post-caption">댓글 ${post.comments}개 보기</p>
        <span class="post-date">DECEMBER 2025 · FICTIONAL POST</span>
      </div>
    </div>`;
  postModal.showModal();
}

function closeAllDialogs(except) {
  [productModal, orderModal, cartModal, postModal].forEach(dialog => { if (dialog !== except && dialog.open) dialog.close(); });
}
document.addEventListener("click", event => {
  const card = event.target.closest("[data-product]");
  if (card) {
    const item = products.find(product => product.en === card.dataset.product);
    if (item) openProduct(item);
  }
  const detailOrder = event.target.closest("[data-detail-order]");
  if (detailOrder) {
    const index = products.findIndex(item => item.en === detailOrder.dataset.detailOrder);
    closeAllDialogs(orderModal);
    document.querySelector("#order-form").reset();
    document.querySelector('input[name="scoops"][value="1"]').checked = true;
    document.querySelector("#flavor-selects").innerHTML = flavorRow(1, index);
    updateOrderForm();
    orderModal.showModal();
  }
  const post = event.target.closest("[data-post]");
  if (post) openPost(Number(post.dataset.post));
  const remove = event.target.closest("[data-remove]");
  if (remove) {
    cart.splice(Number(remove.dataset.remove), 1);
    syncCart();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelector(".main-nav").classList.remove("open");
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileToggle.setAttribute("aria-label", "메뉴 열기");
  }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-product], [data-post]")) {
    event.preventDefault();
    event.target.click();
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

filterTabs.forEach(tab => tab.addEventListener("click", () => {
  activeFilter = tab.dataset.filter;
  filterTabs.forEach(button => button.classList.toggle("active", button === tab));
  renderMenu();
}));
searchInput.addEventListener("input", renderMenu);
document.querySelector('input[name="scoops"]').closest("fieldset").addEventListener("change", updateOrderForm);
document.querySelector('input[name="serve"]').closest("fieldset").addEventListener("change", () => {
  document.querySelector("#order-total").textContent = money(getOrderOptions().total);
});
document.querySelector("#flavor-selects").addEventListener("change", () => {
  document.querySelector("#order-total").textContent = money(getOrderOptions().total);
});
document.querySelector("#order-form").addEventListener("submit", event => {
  event.preventDefault();
  cart.push(getOrderOptions());
  syncCart();
  orderModal.close();
  showToast("달콤한 한 스쿱을 장바구니에 담았어요!");
});
document.querySelector("#open-order").addEventListener("click", () => {
  closeAllDialogs(orderModal);
  updateOrderForm();
  orderModal.showModal();
});
document.querySelector("#cart-fab").addEventListener("click", () => {
  syncCart();
  cartModal.showModal();
});
document.querySelector("#demo-checkout").addEventListener("click", () => {
  if (!cart.length) return showToast("먼저 젤라또를 장바구니에 담아주세요.");
  showToast("데모 체험입니다. 실제 주문 및 결제는 진행되지 않아요.");
});
document.querySelector("#follow-button").addEventListener("click", event => {
  const button = event.currentTarget;
  const following = button.classList.toggle("following");
  const followerCount = document.querySelector("#follower-count");
  followerCount.textContent = (Number(followerCount.textContent.replace(",", "")) + (following ? 1 : -1)).toLocaleString("ko-KR");
  button.innerHTML = following ? "FOLLOWING <span>✓</span>" : "FOLLOW <span>+</span>";
  showToast(following ? "@coneandcup을 팔로우했어요!" : "팔로우를 취소했어요.");
});
document.querySelector("#post-modal").addEventListener("click", event => {
  if (event.target.closest("#post-like")) {
    const post = posts[currentPostIndex];
    const button = event.target.closest("#post-like");
    const liked = button.dataset.liked === "true";
    post.likes += liked ? -1 : 1;
    button.dataset.liked = String(!liked);
    button.textContent = liked ? "♡" : "♥";
    document.querySelector("#post-likes").textContent = `${post.likes.toLocaleString()} likes`;
    renderPosts();
  }
});
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));
document.querySelectorAll("dialog").forEach(dialog => dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
}));
const mobileToggle = document.querySelector(".menu-toggle");
mobileToggle.addEventListener("click", () => {
  const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
  mobileToggle.setAttribute("aria-expanded", String(!expanded));
  mobileToggle.setAttribute("aria-label", expanded ? "메뉴 열기" : "메뉴 닫기");
  document.querySelector(".main-nav").classList.toggle("open", !expanded);
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  mobileToggle.setAttribute("aria-expanded", "false");
  mobileToggle.setAttribute("aria-label", "메뉴 열기");
  document.querySelector(".main-nav").classList.remove("open");
}));

const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const observer = new IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  const id = visible.target.id;
  navLinks.forEach(link => link.classList.toggle("active", link.hash === `#${id}` || (id === "bestsellers" && link.hash === "#home")));
}, { rootMargin: "-25% 0px -65% 0px", threshold: [0, .1, .3] });
sections.forEach(section => observer.observe(section));

renderBest();
renderMenu();
renderPosts();
updateOrderForm();
