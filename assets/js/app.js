(() => {
  "use strict";
  const S = window.SITE, L = window.LISTINGS, A = window.ARTICLES, N = window.NOTICES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page, params = new URLSearchParams(location.search);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, smooth = reduce ? "auto" : "smooth";
  const NAME = "리드앤·에스유부동산중개법인";
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    search: svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>'), firm: svg('<path d="M5 21V3h14v18M3 21h18M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>'),
    news: svg('<path d="M3 5h18v14H3zM6 9h5v5H6zM14 9h4M14 12h4M6 16.500h12"/>'), horn: svg('<path d="M4 10v5h4l9 4V6l-9 4zM8 15l1 5h2l-1-4M20 11v3"/>'),
    form: svg('<path d="M5 3h14v18H5zM8.500 8h7M8.500 12h7M8.500 16h4"/>'), heart: svg('<path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.200C20 15 12 20 12 20z"/>'),
    phone: svg('<path d="M6 3h3l1.500 5-2 1.500a12 12 0 0 0 6 6l1.500-2 5 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>'), play: svg('<rect x="3" y="6" width="18" height="12" rx="3"/><path d="m10.500 9.500 4 2.500-4 2.500z"/>'),
    cam: svg('<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.500"/><path d="M16.500 7.500h.01"/>'), up: svg('<path d="m6 13 6-6 6 6M6 19l6-6 6 6"/>'),
    left: svg('<path d="m14.500 5-7 7 7 7"/>'), right: svg('<path d="m9.500 5 7 7-7 7"/>'), menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>')
  };
  const HOUSE = ["고급빌라", "고급아파트", "단독주택/타운하우스", "고급오피스텔"], BUILDING = "빌딩/사무실/상가";
  const PRESETS = {
    presale: { name: "분양매물", en: "New build collection", f: { deal: ["분양"] } }, "reco-sale": { name: "추천매매", en: "Sales collection", f: { reco: true, deal: ["매매"] } },
    "reco-rent": { name: "추천임대", en: "Lease collection", f: { reco: true, deal: ["전세", "월세"] } }, "house-sale": { name: "고급주택매매", en: "Residence for sale", f: { kind: HOUSE, deal: ["매매"] } },
    "house-rent": { name: "고급주택임대", en: "Residence for lease", f: { kind: HOUSE, deal: ["전세", "월세"] } }, building: { name: "빌딩매매/임대", en: "Building & office", f: { kind: [BUILDING] } }
  };
  const DEALS = ["매매", "전세", "월세", "분양"], KINDS = [...HOUSE, BUILDING];
  const TYPES = ["테라스·정원", "전망", "대가족", "신축·리모델링", "싱글·신혼", "펜트하우스", "복층", "풀퍼니시드"];
  const PRICES = [["0-100000", "10억원 미만"], ["100000-300000", "10억~30억원"], ["300000-500000", "30억~50억원"], ["500000-1000000", "50억~100억원"], ["1000000-", "100억원 이상"]];
  const RENTS = [["0-500", "500만원 미만"], ["500-1000", "500만~1,000만원"], ["1000-", "1,000만원 이상"]];
  const won = n => { const e = Math.floor(n / 10000), m = n % 10000; return (e ? e.toLocaleString() + "억" : "") + (m ? (e ? " " : "") + m.toLocaleString() + "만" : "") + "원"; };
  const pyeong = a => Math.round(a / 3.3058), num = n => n.toLocaleString(), day = d => d.replaceAll("-", ".");
  const byDate = (a, b) => b.date.localeCompare(a.date), has = (x, ...t) => x.deals.some(d => t.includes(d.t));
  const isUrl = u => /^https:\/\//.test(u);

  const KEY = "reidsu-favorites";
  const favs = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };
  const setFavs = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; } };
  const favCount = () => favs().filter(id => L.some(x => x.id === id)).length;
  let toastTimer;
  const toast = msg => { let t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.append(t); } t.textContent = msg; t.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 2600); };
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch { const a = document.createElement("textarea"); a.value = text; a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand("copy"); } catch { /* 아래에서 안내 */ } a.remove(); return ok; }
  };

  /* 공통 틀 */
  const logos = `<img src="assets/img/logo-reid-t.png" alt="REID & Real estate consulting company" width="800" height="189"><img src="assets/img/logo-su-t.png" alt="SU Real estate agency company" width="900" height="178">`;
  const LINKS = [["company", "회사소개", "firm"], ["magazine", "매거진", "news"], ["notice", "공지사항", "horn"], ["request", "매물접수/의뢰", "form"]];
  const cur = k => page === k ? ' aria-current="page"' : "", active = page === "list" ? params.get("c") : "";
  const cats = Object.entries(PRESETS).map(([k, v]) => `<a href="list.html?c=${k}"${active === k ? ' aria-current="page"' : ""}>${v.name}</a>`).join("");
  const search = cls => `<form class="pill ${cls}" action="list.html" role="search"><input name="q" type="search" aria-label="매물명, 지역 또는 매물번호" placeholder="매물명 또는 매물번호를 입력하세요" value="${esc(params.get("q") || "")}"><button type="submit" aria-label="검색">${I.search}</button></form>`;
  $("#header").innerHTML = `<div class="head"><a class="logos" href="index.html" aria-label="${NAME} 첫 화면">${logos}</a>
    <div id="menu"><div class="util">${search("top")}<nav aria-label="안내 메뉴">${LINKS.map(([k, n, i]) => `<a href="${k}.html"${cur(k)}>${I[i]}${n}</a>`).join("")}<a href="list.html?fav=1">${I.heart}<span>관심매물 <span class="favcount">0</span></span></a></nav></div><nav class="cats" aria-label="매물 메뉴">${cats}</nav></div></div>`;
  if (S.sampleListings) $("#header").insertAdjacentHTML("afterend", '<p class="sample-note">준비 중인 홈페이지입니다. 매물은 화면 확인용 예시이며 실제 매물이 아닙니다.</p>');

  $$("[data-hero]").forEach(h => {
    h.className = "hero"; h.setAttribute("aria-label", "주요 매물 안내");
    const T = [["New build collection", "신축 분양관", "분양 중인 고급아파트와 타운하우스를 모았습니다.", "?c=presale"], ["Property categories", "종류별 매물", "빌라부터 빌딩까지 원하는 종류로 찾아보세요.", ""], ["Sales collection", "추천매매", "두 회사가 고른 매매 매물을 먼저 보여드립니다.", "?c=reco-sale"], ["Lease collection", "추천임대", "전세와 월세 매물을 한곳에서 비교하세요.", "?c=reco-rent"]];
    h.innerHTML = T.map(t => `<div class="slide"><div class="logos">${logos}</div><h2>${t[0].toUpperCase()}</h2><p>${t[1]}</p><p>${t[2]}</p><a class="white-btn" href="list.html${t[3]}">매물보기</a></div>`).join("") + `<button type="button" class="arrow prev" aria-label="이전 안내">${I.left}</button><button type="button" class="arrow next" aria-label="다음 안내">${I.right}</button><div class="dots">${T.map((t, i) => `<button type="button" aria-label="${i + 1}번째 안내: ${t[1]}"></button>`).join("")}</div>`;
    const sl = $$(".slide", h), dots = $$(".dots button", h); let n = 0, timer;
    const go = i => { n = (i + sl.length) % sl.length; sl.forEach((s, k) => { s.classList.toggle("on", k === n); s.inert = k !== n; }); dots.forEach((d, k) => d.setAttribute("aria-current", k === n)); };
    const stop = () => clearInterval(timer), play = () => { stop(); if (!reduce) timer = setInterval(() => go(n + 1), 6000); };
    let manual = false; const by = i => { manual = true; stop(); go(i); };
    $(".prev", h).onclick = () => by(n - 1); $(".next", h).onclick = () => by(n + 1); dots.forEach((d, i) => d.onclick = () => by(i));
    h.addEventListener("mouseenter", stop); h.addEventListener("focusin", stop);
    h.addEventListener("mouseleave", () => { if (!manual) play(); }); h.addEventListener("focusout", () => { if (!manual) play(); });
    let x0 = 0; h.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    h.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) by(n + (dx < 0 ? 1 : -1)); });
    go(0); play();
  });

  const mnav = document.createElement("nav"); mnav.id = "mnav"; mnav.setAttribute("aria-label", "모바일 메뉴");
  mnav.innerHTML = `<button type="button" class="menu-btn" aria-label="전체 메뉴" aria-expanded="false" aria-controls="menu">${I.menu}</button><a href="company.html">회사소개</a>${cats}`;
  const placeNav = () => { const top = $(".hero, .banner, .vhero"); top ? top.after(mnav) : $("main").prepend(mnav); };
  const menu = $("#menu"), mb = $(".menu-btn", mnav);
  const setMenu = on => { menu.classList.toggle("open", on); mb.setAttribute("aria-expanded", on); };
  mb.addEventListener("click", e => { e.stopPropagation(); setMenu(!menu.classList.contains("open")); });
  document.addEventListener("click", e => { if (!menu.contains(e.target)) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); mb.focus(); } });

  const tel = S.phone.replace(/[^\d+]/g, "");
  const sns = [["카카오톡", S.kakao, "TALK", "talk"], ["유튜브", S.youtube, I.play, ""], ["인스타그램", S.instagram, I.cam, ""], ["블로그", S.blog, "blog", ""]].filter(x => isUrl(x[1]));
  $("#footer").innerHTML = `<div class="mid foot"><a class="logos" href="index.html" aria-label="첫 화면">${logos}</a><div>
    ${tel || S.email || S.address ? `<div class="contact">${tel ? `<p>TEL : <a href="tel:${tel}">${esc(S.phone)}</a></p>` : ""}${S.email ? `<p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>` : ""}${S.address ? `<p>${esc(S.address)}</p>` : ""}</div>` : ""}
    <div class="firms">${S.companies.map(c => `<p>상호 : ${esc(c.name)}${[["대표", c.ceo], ["사업자등록번호", c.bizNo], ["중개사무소 등록번호", c.brokerNo]].filter(x => x[1]).map(x => `<span>${x[0]} : ${esc(x[1])}</span>`).join("")}</p>`).join("")}</div>
    <nav aria-label="바닥글 메뉴">${LINKS.map(([k, n]) => `<a href="${k}.html">${n}</a>`).join("")}<a href="credits.html">사진 출처</a></nav><p>© REID & / SU ${new Date().getFullYear()}. All Rights Reserved.</p></div></div>`;
  document.body.insertAdjacentHTML("beforeend", `<div class="quick">${sns.map(x => `<a class="${x[3]}" href="${esc(x[1])}" target="_blank" rel="noopener" aria-label="${x[0]}">${x[2]}</a>`).join("")}${tel ? `<a href="tel:${tel}" aria-label="전화 ${esc(S.phone)}">${I.phone}</a>` : ""}<a href="request.html" aria-label="매물접수/의뢰" title="매물접수/의뢰">상담</a><a href="list.html?fav=1" aria-label="관심매물" title="관심매물">${I.heart}</a></div><button type="button" class="totop" aria-label="맨 위로">${I.up}</button>`);
  $(".totop").onclick = () => scrollTo({ top: 0, behavior: smooth });
  const showTop = () => $(".totop").classList.toggle("on", scrollY > 300); addEventListener("scroll", showTop, { passive: true }); showTop();

  /* 매물 카드 */
  const amt = d => d.t === "월세" ? `<span class="amt"><small>보증금 ${num(d.d)}만원</small><b>${num(d.m)}</b>만원</span>` : `<span class="amt"><b>${num(d.p)}</b>만원</span>`;
  const card = x => `<article class="card"><a href="view.html?id=${x.id}"><div class="pic"><img src="assets/img/${x.imgs[0]}-s.webp" alt="" loading="lazy">${S.sampleListings ? "<span>예시</span>" : ""}</div><h3>[${esc(x.dong)}] ${esc(x.title)}</h3>
    <div class="spec"><b>공급면적</b><span>${x.supply}㎡ (${pyeong(x.supply)})</span><b>방</b><span>${x.rooms ? x.rooms + " 개" : "-"}</span><b>전용면적</b><span>${x.area}㎡ (${pyeong(x.area)})</span><b>욕실</b><span>${x.baths} 개</span></div>
    <div class="deals">${x.deals.map(d => `<div class="deal"><span class="tag t${d.t}">${d.t}</span>${amt(d)}</div>`).join("")}</div></a><button type="button" class="fav" data-fav="${x.id}" data-name="${esc(x.title)}">${I.heart}</button></article>`;
  const paintFavs = () => { const f = favs(); $$("[data-fav]").forEach(b => { const on = f.includes(b.dataset.fav); b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", `${b.dataset.name} 관심매물 ${on ? "해제" : "저장"}`); }); $$(".favcount").forEach(e => { e.textContent = favCount(); }); };
  let onFav = () => {};
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-fav]"); if (!b) return; const f = favs(), id = b.dataset.fav, on = f.includes(id);
    if (!setFavs(on ? f.filter(i => i !== id) : [...f, id])) return toast("이 브라우저에서는 저장할 수 없습니다. 비공개 모드인지 확인해 주세요.");
    toast(on ? "관심매물에서 뺐습니다." : "관심매물에 저장했습니다."); paintFavs(); onFav();
  });
  const opts = (arr, first) => `<option value="">${first}</option>` + arr.map(o => Array.isArray(o) ? `<option value="${o[0]}">${o[1]}</option>` : `<option>${esc(o)}</option>`).join("");
  const GUS = [...new Set(L.map(x => x.gu))].sort();
  const fill = (s, a) => { $(s).innerHTML = a.sort(byDate).map(card).join(""); };
  const makeTabs = (id, names, find) => {
    const box = $(`#${id}-tabs`), panel = $(`#${id}-panel`), more = $(`#${id}-more`);
    box.innerHTML = names.map((n, i) => `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-panel">${n}</button>`).join(""); const bs = $$("button", box);
    const sel = i => { bs.forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; }); panel.setAttribute("aria-labelledby", bs[i].id); panel.innerHTML = find(names[i]).sort(byDate).slice(0, 6).map(card).join(""); more.href = `list.html?${id === "area" ? "gu" : "kind"}=${encodeURIComponent(names[i])}`; paintFavs(); };
    bs.forEach((b, i) => { b.onclick = () => sel(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const k = (i + d + bs.length) % bs.length; bs[k].focus(); sel(k); } }; }); sel(0);
  };

  const pages = {
    home() {
      placeNav(); mnav.insertAdjacentHTML("afterend", search("msearch"));
      makeTabs("area", GUS, g => L.filter(x => x.gu === g)); makeTabs("kind", KINDS, k => L.filter(x => x.kind === k));
      fill("#reco-sale", L.filter(x => x.reco && has(x, "매매")).slice(0, 6)); fill("#reco-rent", L.filter(x => x.reco && has(x, "전세", "월세")).slice(0, 6)); fill("#presale", L.filter(x => has(x, "분양")).slice(0, 6));
      const tr = $("#home-articles"); tr.innerHTML = A.map(a => `<a href="magazine.html?id=${a.id}"><img src="assets/img/${a.img}.webp" alt="" loading="lazy">${esc(a.title)}</a>`).join("");
      const move = d => { const end = tr.scrollWidth - tr.clientWidth - 4, w = tr.firstElementChild.offsetWidth + 20; tr.scrollTo({ left: d > 0 ? (tr.scrollLeft >= end ? 0 : tr.scrollLeft + w) : (tr.scrollLeft <= 4 ? end + 4 : tr.scrollLeft - w), behavior: smooth }); };
      $("#reel-prev").onclick = () => move(-1); $("#reel-next").onclick = () => move(1);
    },
    list() {
      const form = $("#filter");
      const box = (n, arr, test) => arr.map(v => `<label><input type="checkbox" name="${n}" value="${v}"><span>${v} <i>(${L.filter(x => test(x, v)).length})</i></span></label>`).join("");
      $("#f-deal").innerHTML = box("deal", DEALS, (x, v) => has(x, v)); $("#f-kind").innerHTML = box("kind", KINDS, (x, v) => x.kind === v); $("#f-type").innerHTML = box("type", TYPES, (x, v) => x.types.includes(v));
      form.gu.innerHTML = opts(GUS, "지역을 선택하세요"); form.price.innerHTML = opts(PRICES, "가격대를 선택하세요"); form.rent.innerHTML = opts(RENTS, "월세를 선택하세요");
      const dongs = () => { const v = form.dong.value; form.dong.innerHTML = opts([...new Set(L.filter(x => !form.gu.value || x.gu === form.gu.value).map(x => x.dong))].sort(), "동을 선택하세요"); form.dong.value = v; if (form.dong.selectedIndex < 0) form.dong.value = ""; };
      let preset = Object.hasOwn(PRESETS, params.get("c") || "") ? PRESETS[params.get("c")] : null; const init = preset ? preset.f : {};
      ["deal", "kind", "type"].forEach(n => { const v = init[n] || params.getAll(n); $$(`[name="${n}"]`, form).forEach(i => { i.checked = v.includes(i.value); }); });
      const setSel = n => { form[n].value = params.get(n) || ""; if (form[n].selectedIndex < 0) form[n].value = ""; };
      setSel("gu"); dongs(); setSel("dong"); setSel("price"); setSel("rent");
      form.q.value = params.get("q") || ""; form.reco.checked = !!init.reco || params.get("reco") === "1"; form.fav.checked = params.get("fav") === "1";
      const sorts = $$(".sorts button"); let sort = sorts.some(b => b.dataset.sort === params.get("sort")) ? params.get("sort") : "date";
      const inRange = (v, r) => { const [a, b] = r.split("-"); return v >= +a && (!b || v < +b); }, low = x => Math.min(...x.deals.map(d => d.t === "월세" ? Infinity : d.p));
      const render = keep => {
        const g = n => $$(`[name="${n}"]:checked`, form).map(i => i.value), deal = g("deal"), kind = g("kind"), type = g("type"), gu = form.gu.value, dong = form.dong.value, price = form.price.value, rent = form.rent.value, q = form.q.value.trim(), words = q.toLowerCase().split(/\s+/).filter(Boolean), f = favs();
        const out = L.filter(x => {
          const ds = x.deals.filter(d => !deal.length || deal.includes(d.t)); if (!ds.length) return false;
          if ((price || rent) && !ds.some(d => d.t === "월세" ? rent && inRange(d.m, rent) : price && inRange(d.p, price))) return false;
          const text = [x.id, x.title, x.gu, x.dong, x.kind, ...x.types].join(" ").toLowerCase();
          return (!kind.length || kind.includes(x.kind)) && type.every(t => x.types.includes(t)) && (!gu || x.gu === gu) && (!dong || x.dong === dong) && (!form.reco.checked || x.reco) && (!form.fav.checked || f.includes(x.id)) && words.every(w => text.includes(w));
        });
        out.sort(sort === "name" ? (a, b) => a.title.localeCompare(b.title, "ko") : sort === "area" ? (a, b) => b.area - a.area : sort === "price" ? (a, b) => { const p = low(a), r = low(b); return p === r ? byDate(a, b) : p - r; } : byDate);
        sorts.forEach(b => b.setAttribute("aria-pressed", b.dataset.sort === sort));
        $("#count").textContent = `총 ${out.length}건`; $("#results").innerHTML = out.map(card).join(""); $("#empty").hidden = out.length > 0;
        $("#empty p").textContent = form.fav.checked && !favCount() ? "아직 저장한 매물이 없습니다. 매물의 하트를 누르면 여기에 모입니다." : "조건에 맞는 매물이 없습니다. 조건을 줄이거나 원하는 조건을 직접 의뢰해 주세요.";
        const title = preset ? preset.name : form.fav.checked ? "관심매물" : q ? `‘${q}’ 검색 결과` : "전체 매물";
        $("#list-title").textContent = title; $("#list-en").textContent = preset ? preset.en : form.fav.checked ? "My favorites" : "All properties"; document.title = `${title} | ${NAME}`;
        if (!keep) { const p = new URLSearchParams(); deal.forEach(v => p.append("deal", v)); kind.forEach(v => p.append("kind", v)); type.forEach(v => p.append("type", v)); Object.entries({ gu, dong, price, rent, q, reco: form.reco.checked ? "1" : "", fav: form.fav.checked ? "1" : "", sort: sort === "date" ? "" : sort }).forEach(([k, v]) => { if (v) p.set(k, v); }); history.replaceState(null, "", location.pathname + (p.size ? "?" + p : "")); }
        paintFavs();
      };
      const change = () => { preset = null; $$(".cats a, #mnav a").forEach(a => a.removeAttribute("aria-current")); render(); };
      form.addEventListener("change", e => { if (e.target.name === "gu") dongs(); change(); });
      form.addEventListener("submit", e => { e.preventDefault(); change(); $(".list-head").scrollIntoView({ behavior: smooth }); });
      sorts.forEach(b => { b.onclick = () => { sort = b.dataset.sort; render(!!preset); }; });
      $$(".reset").forEach(b => { b.onclick = () => { $$("input[type=checkbox]", form).forEach(i => { i.checked = false; }); $$("select,input[type=search]", form).forEach(i => { i.value = ""; }); dongs(); change(); }; });
      onFav = () => { if (form.fav.checked) render(true); }; render(true); placeNav();
    },
    view() {
      const x = L.find(i => i.id === params.get("id")), el = $("#view");
      if (!x) { el.innerHTML = `<div class="mid sec title"><h1>매물을 찾을 수 없습니다</h1><p class="desc">거래가 끝났거나 주소가 잘못되었습니다.</p><a class="round-btn" href="list.html">전체 매물 보기</a></div>`; return placeNav(); }
      document.title = `${x.title} | ${NAME}`; const cell = (t, v, c = "") => `<div class="${c}"><dt>${t}</dt><dd>${esc(v)}</dd></div>`, near = L.filter(i => i !== x && (i.gu === x.gu || i.kind === x.kind)).sort((a, b) => (b.gu === x.gu) - (a.gu === x.gu) || byDate(a, b)).slice(0, 3);
      el.innerHTML = `<div class="vhero"><img src="assets/img/${x.imgs[0]}.webp" alt=""><div class="logos">${logos}</div></div><div class="mid"><div class="sheet"><div class="sheet-head"><p class="en">Property <b>detail</b></p><a class="tan" href="list.html">전체 매물 목록</a></div><div class="cols">
        <div><div class="big"><img id="big" src="" alt=""><button type="button" class="g-prev" aria-label="이전 사진">${I.left}</button><button type="button" class="g-next" aria-label="다음 사진">${I.right}</button></div><div class="thumbs">${x.imgs.map((m, i) => `<button type="button" aria-label="사진 ${i + 1} 보기"><img src="assets/img/${m}-s.webp" alt=""></button>`).join("")}</div>${S.sampleListings ? '<p class="hint">사진은 분위기를 보여주는 예시입니다. 실제 매물 사진이 아닙니다.</p>' : ""}
        <div class="mapbox"><p>서울시 ${esc(x.gu)} ${esc(x.dong)}</p><a class="ghost" href="https://map.naver.com/p/search/${encodeURIComponent(`서울 ${x.gu} ${x.dong}`)}" target="_blank" rel="noopener">네이버 지도에서 동네 보기</a></div></div>
        <div class="info"><h1>[${esc(x.dong)}] ${esc(x.title)}</h1><span class="num">매물번호 : ${x.id}</span>${x.deals.map(d => `<div class="price"><span class="tag t${d.t}">${d.t}</span><b>${num(d.t === "월세" ? d.m : d.p)}</b><span>만원 (${d.t === "월세" ? `보증금 ${won(d.d)}, 월 ${won(d.m)}` : won(d.p)})</span></div>`).join("")}
        <dl class="cells">${cell("매물타입", x.types.join(", "), "all")}${cell("소재지", `서울시 ${x.gu} ${x.dong}`, "all")}${cell("공급면적", `${x.supply}㎡ (${pyeong(x.supply)}평)`)}${cell("전용면적", `${x.area}㎡ (${pyeong(x.area)}평)`)}${cell("방", x.rooms ? x.rooms + "개" : "해당 없음")}${cell("욕실", x.baths + "개")}${cell("매물종류", x.kind, "all")}${cell("등록일", day(x.date), "all")}${cell("설명", x.desc, "all")}</dl>
        <div class="acts"><a class="solid" href="request.html?item=${x.id}">이 매물 문의하기</a><button type="button" class="ghost" data-fav="${x.id}" data-name="${esc(x.title)}">${I.heart}관심매물</button><button type="button" class="ghost" id="share">주소 복사</button></div></div></div></div>
        <section class="realtor"><div class="plate"><img src="assets/img/logo-su-t.png" alt="SU"></div><div><h2>(주)에스유부동산중개법인</h2><p>매물 중개</p><p>매물 확인, 현장 방문, 계약 절차를 안내합니다.${tel ? ` 전화 <a href="tel:${tel}">${esc(S.phone)}</a>` : ""}</p></div></section>
        <section class="props"><h2>함께 볼 만한 매물</h2><div class="grid">${near.map(card).join("")}</div></section></div>`;
      let n = 0; const th = $$(".thumbs button"), show = i => { n = (i + x.imgs.length) % x.imgs.length; $("#big").src = `assets/img/${x.imgs[n]}.webp`; $("#big").alt = `${x.title} 사진 ${n + 1}`; th.forEach((t, k) => t.setAttribute("aria-current", k === n)); };
      th.forEach((t, i) => { t.onclick = () => show(i); }); $(".g-prev").onclick = () => show(n - 1); $(".g-next").onclick = () => show(n + 1); show(0); placeNav();
      $("#share").onclick = async () => toast(await copy(location.href) ? "매물 주소를 복사했습니다." : "복사하지 못했습니다. 주소창의 주소를 직접 복사해 주세요.");
    },
    request() {
      placeNav(); const form = $("#request"), done = $("#done"), item = L.find(i => i.id === params.get("item"));
      if (item) { form.memo.value = `[${item.id}] ${item.title} 문의합니다.\n`; form.place.value = `${item.gu} ${item.dong}`; form.who.value = has(item, "매매", "분양") ? "매수 문의" : "임차 문의"; form.deal.value = item.deals[0].t; form.kind.value = { "고급빌라": "빌라", "고급아파트": "아파트", "단독주택/타운하우스": "단독주택", "고급오피스텔": "오피스텔" }[item.kind] || "건물(빌딩)"; }
      const own = () => { const on = /소유자|임차인/.test(form.who.value); $("#state").hidden = !on; $("#place-label").textContent = on ? "부동산 소재지" : "희망 지역"; };
      $$("[name=who]", form).forEach(r => r.addEventListener("change", own)); own();
      if (S.email) $("#send").textContent = "접수하기";
      $("#send-help").textContent = S.email ? "누르면 이메일 앱이 열립니다. 보내기 전에 내용을 확인할 수 있습니다." : "입력한 내용을 의뢰서로 정리해 드립니다. 내용은 서버로 전송되거나 저장되지 않습니다.";
      const ph = form.phone; ph.addEventListener("input", () => ph.setCustomValidity(""));
      form.addEventListener("submit", e => {
        e.preventDefault(); if (!/^0\d{8,10}$/.test(ph.value.replace(/[\s-]/g, ""))) { ph.setCustomValidity("연락처를 010-0000-0000처럼 입력해 주세요."); ph.reportValidity(); return; }
        const rows = [["의뢰인 유형", "who"], ["성함", "name"], ["연락처", "phone"], [$("#place-label").textContent, "place"], ...($("#state").hidden ? [] : [["매물 현황", "state"]]), ["부동산 유형", "kind"], ["거래 유형", "deal"], ["거래 조건(가격)", "budget"], ["기타 특이사항", "memo"]];
        const text = rows.map(([n, k]) => `${n}: ${form.elements[k].value.trim() || "-"}`).join("\n"); $("#summary").textContent = text; done.hidden = false;
        if (S.email) location.href = `mailto:${S.email}?subject=${encodeURIComponent("매물접수/의뢰 - " + form.elements.name.value.trim())}&body=${encodeURIComponent(text)}`;
        done.scrollIntoView({ behavior: smooth, block: "center" }); done.focus({ preventScroll: true });
      });
      $("#copy-summary").onclick = async () => toast(await copy($("#summary").textContent) ? "의뢰서를 복사했습니다." : "복사하지 못했습니다. 내용을 직접 선택해 복사해 주세요.");
      $("#edit-summary").onclick = () => { done.hidden = true; form.elements.name.focus(); };
    },
    company() { placeNav(); if (S.address) { $("#loc").hidden = false; $("#addr").textContent = S.address; $("#map").href = "https://map.naver.com/p/search/" + encodeURIComponent(S.address); } if (location.hash) requestAnimationFrame(() => $(location.hash)?.scrollIntoView()); },
    magazine() {
      const a = A.find(i => i.id === params.get("id")), el = $("#mag"); placeNav();
      if (a) { document.title = `${a.title} | ${NAME}`; el.innerHTML = `<article class="mid story"><h1>${esc(a.title)}</h1><time datetime="${a.date}">${day(a.date)}</time><img src="assets/img/${a.img}.webp" alt="">${a.body.map(p => `<p>${esc(p)}</p>`).join("")}<p>법과 기준은 바뀔 수 있으니 계약 전에 다시 확인하세요.</p><p class="back"><a class="solid" href="magazine.html">매거진 목록</a></p></article>`; }
      else el.innerHTML = `<h1 class="mid bar kr">매거진</h1><div class="wide mags" style="margin-top:44px">${A.map(i => `<a href="magazine.html?id=${i.id}"><img src="assets/img/${i.img}.webp" alt=""><strong>${esc(i.title)}</strong><time datetime="${i.date}">${day(i.date)}</time></a>`).join("")}</div>`;
    },
    notice() {
      placeNav(); const f = $("#find"), tb = $("#notices");
      const draw = () => { const q = f.q.value.trim().toLowerCase(), k = f.field.value, r = N.filter(n => (k === "title" ? n.title : n.title + " " + n.body).toLowerCase().includes(q)); tb.innerHTML = r.map((n, i) => `<tr><td>${r.length - i}</td><td><button type="button" aria-expanded="false" aria-controls="n${i}">${esc(n.title)}</button></td><td>관리자</td><td>${day(n.date)}</td></tr><tr class="body" id="n${i}" hidden><td colspan="4">${esc(n.body)}</td></tr>`).join("") || '<tr><td colspan="4">검색한 내용이 없습니다. 다른 검색어로 찾아보세요.</td></tr>'; };
      f.addEventListener("submit", e => { e.preventDefault(); draw(); });
      tb.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { const r = document.getElementById(b.getAttribute("aria-controls")); r.hidden = !r.hidden; b.setAttribute("aria-expanded", !r.hidden); } }); draw();
    }
  };
  (pages[page] || placeNav)(); paintFavs();
  addEventListener("storage", e => { if (e.key === KEY) { paintFavs(); onFav(); } });
  addEventListener("pageshow", e => { if (e.persisted) { paintFavs(); onFav(); } });
})();
