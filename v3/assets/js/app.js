(() => {
  "use strict";
  const S = window.SITE, L = window.LISTINGS, A = window.ARTICLES, N = window.NOTICES;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page, params = new URLSearchParams(location.search), NAME = "에스유부동산중개법인";
  const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const HOUSE = ["고급빌라", "고급아파트", "단독주택/타운하우스", "고급오피스텔"], BUILDING = "빌딩/사무실/상가";
  const PRESETS = {
    sale: { name: "집 사기", f: { kind: HOUSE, deal: ["매매"] } }, rent: { name: "집 빌리기", f: { kind: HOUSE, deal: ["전세", "월세"] } },
    presale: { name: "분양", f: { deal: ["분양"] } }, building: { name: "빌딩·사무실", f: { kind: [BUILDING] } }
  };
  const DEALS = ["매매", "전세", "월세", "분양"], KINDS = [...HOUSE, BUILDING], TYPES = ["테라스·정원", "전망", "대가족", "신축·리모델링", "싱글·신혼", "펜트하우스", "복층", "풀퍼니시드"];
  const PRICES = [["0-100000", "10억원 미만"], ["100000-300000", "10억~30억원"], ["300000-500000", "30억~50억원"], ["500000-1000000", "50억~100억원"], ["1000000-", "100억원 이상"]];
  const RENTS = [["0-500", "500만원 미만"], ["500-1000", "500만~1,000만원"], ["1000-", "1,000만원 이상"]];
  const won = n => { const e = Math.floor(n / 10000), m = n % 10000; return (e ? e.toLocaleString() + "억" : "") + (m ? (e ? " " : "") + m.toLocaleString() + "만" : ""); };
  const price = d => d.t === "월세" ? `${won(d.d)} / ${won(d.m)}` : won(d.p), pyeong = a => Math.round(a / 3.3058), day = d => d.replaceAll("-", ".");
  const byDate = (a, b) => b.date.localeCompare(a.date), has = (x, ...t) => x.deals.some(d => t.includes(d.t)), isUrl = u => /^https:\/\//.test(u);

  const KEY = "reidsu-favorites";
  const favs = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };
  const setFavs = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; } };
  const favCount = () => favs().filter(id => L.some(x => x.id === id)).length;
  let timer; const toast = (m, undo) => { let t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.append(t); } t.textContent = m; if (undo) { const b = document.createElement("button"); b.type = "button"; b.textContent = "되돌리기"; b.onclick = () => { t.classList.remove("on"); undo(); }; t.append(b); } t.classList.add("on"); clearTimeout(timer); timer = setTimeout(() => t.classList.remove("on"), undo ? 6000 : 3000); };
  const copy = async s => { try { await navigator.clipboard.writeText(s); return true; } catch { const a = document.createElement("textarea"); a.value = s; a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand("copy"); } catch { /* 아래에서 안내 */ } a.remove(); return ok; } };

  const cur = b => b ? ' aria-current="page"' : "", active = page === "list" ? params.get("c") : "";
  const logo = k => `<img src="assets/img/logo-su-${k}.png" alt="SU Real estate agency company" width="900" height="178">`;
  const tel = S.phone.replace(/[^\d+]/g, ""), call = tel ? `<a href="tel:${tel}">전화 ${esc(S.phone)}</a>` : "";
  const NAV = [["list", "list.html", "매물 찾기"], ["magazine", "magazine.html", "거래 전 확인"], ["company", "company.html", "회사소개"]], fav = L.length ? `<a href="list.html?fav=1">관심매물 <span class="favcount">0</span></a>` : "";
  $("#header").innerHTML = `${S.sampleListings && L.length ? '<p class="note">준비 중인 홈페이지입니다. 매물은 화면 확인용 예시이며 실제 매물이 아닙니다.</p>' : ""}<div class="wrap head"><a class="logos" href="index.html" aria-label="${NAME} 첫 화면">${logo("d")}</a><nav aria-label="주요 메뉴">${NAV.map(([k, h, n]) => `<a href="${h}"${cur(page === k)}>${n}</a>`).join("")}${fav}</nav>${tel && page !== "home" ? `<a class="btn" href="tel:${tel}" aria-label="전화 ${esc(S.phone)}">전화<b>&nbsp;${esc(S.phone)}</b></a>` : ""}${(page === "home" && !L.length) || ["request", "view"].includes(page) ? "" : '<a class="btn go" href="request.html">의뢰 시작하기</a>'}</div>`;
  $("#footer").innerHTML = `<div class="wrap foot"><div>${logo("t")}${S.companies.map(c => `<p><strong>${esc(c.name)}</strong>${[["대표", c.ceo], ["중개사무소 등록번호", c.brokerNo]].filter(x => x[1]).map(x => `<span>${x[0]} ${esc(x[1])}</span>`).join("")}</p>`).join("")}${S.address ? `<p>${esc(S.address)}</p>` : ""}${S.email ? `<p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>` : ""}</div>
    <nav aria-label="바닥글"><a href="notice.html">공지</a>${fav}${call}${[["카카오톡", S.kakao], ["유튜브", S.youtube], ["인스타그램", S.instagram], ["블로그", S.blog]].filter(x => isUrl(x[1])).map(x => `<a href="${esc(x[1])}" target="_blank" rel="noopener">${x[0]}</a>`).join("")}<a href="credits.html">사진 출처</a></nav></div>`;

  const icon = d => `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  $("#footer").insertAdjacentHTML("afterend", `<nav class="tabbar" aria-label="바로가기"><a href="index.html"${cur(page === "home")}>${icon("M4 11l8-7 8 7v9h-5v-6H9v6H4z")}홈</a><a href="list.html" id="tab-list"${cur(page === "list" || page === "view")}>${icon("M4 20V8l8-4 8 4v12zM9 20v-5h6v5")}매물 찾기</a><a href="request.html"${cur(page === "request")}>${icon("M4 20l1-5L16 4l4 4L9 19z")}의뢰하기</a><a href="company.html"${cur(page === "company")}>${icon("M5 4h14v16H5zM9 9h6M9 13h6")}회사소개</a></nav>`);

  const card = x => `<article class="card"><a href="view.html?id=${x.id}"><div class="pic"><img src="assets/img/${x.imgs[0]}-s.webp" alt="" loading="lazy">${S.sampleListings ? "<span>예시</span>" : ""}</div><h3>${esc(x.title)}</h3><dl>${x.deals.map(d => `<div><dt>${d.t}</dt><dd>${price(d)}</dd></div>`).join("")}</dl><p class="where">${esc(x.dong)}, 전용 ${x.area}㎡(${pyeong(x.area)}평)${x.rooms ? `, 방 ${x.rooms}개` : ""}</p></a><button type="button" class="fav" data-fav="${x.id}" data-name="${esc(x.title)}"></button></article>`;
  const paint = () => { const f = favs(); $$("[data-fav]").forEach(b => { const on = f.includes(b.dataset.fav); b.setAttribute("aria-pressed", on); b.textContent = on ? "관심매물에 담김" : "관심매물 담기"; b.setAttribute("aria-label", `${b.dataset.name}, ${b.textContent}`); }); $$(".favcount").forEach(e => { e.textContent = favCount(); }); };
  let onFav = () => {};
  document.addEventListener("click", e => { const b = e.target.closest("[data-fav]"); if (!b) return; const f = favs(), id = b.dataset.fav, on = f.includes(id); if (!setFavs(on ? f.filter(i => i !== id) : [...f, id])) return toast("이 브라우저에서는 담을 수 없습니다. 비공개 모드인지 확인해 주세요."); const redo = () => { paint(); onFav(); }; toast(on ? "관심매물에서 뺐습니다." : "관심매물에 담았습니다.", () => { setFavs(f); redo(); }); redo(); });
  const opts = (a, first) => `<option value="">${first}</option>` + a.map(o => Array.isArray(o) ? `<option value="${o[0]}">${o[1]}</option>` : `<option>${esc(o)}</option>`).join(""), GUS = [...new Set(L.map(x => x.gu))].sort();

  /* 매물이 하나도 없을 때 보여주는 안내 */
  const soon = (title, q) => `<div class="soon"><h2>${title}</h2><p>확인을 마친 매물부터 올리고 있어 지금은 목록이 비어 있습니다. 조건을 정리해 두시면 전화로 상담할 때 바로 이야기할 수 있습니다.</p><a class="btn" href="request.html${q}">조건 정리하기</a></div>`;

  const pages = {
    home() {
      $("#reads").innerHTML = A.map((a, i) => `<a href="magazine.html?id=${a.id}"><img src="assets/img/${a.img}${i ? "-s" : ""}.webp" alt="" loading="lazy"><strong>${esc(a.title)}</strong></a>`).join("");
      $("#homes").innerHTML = L.length ? `<div class="bar"><h2>새로 올라온 매물</h2><a href="list.html">매물 ${L.length}건 모두 보기</a></div><div class="grid three">${[...L].sort(byDate).slice(0, 3).map(card).join("")}</div>` : soon("아직 올린 매물이 없습니다", "");
      const dock = $(".dock"); new IntersectionObserver(([e]) => dock.classList.toggle("on", !e.isIntersecting && e.boundingClientRect.top < 0)).observe($(".mark"));
      const phone = tel ? `<a class="btn tel" href="tel:${tel}">전화 상담 ${esc(S.phone)}</a>` : ""; $("#start").innerHTML = phone;
      if (!L.length) return;
      /* 매물이 있으면 검색창과 지역별 목록이 나오고, 세 조각은 매물 목록으로 연결됩니다 */
      const n = f => L.filter(f).length, house = x => HOUSE.includes(x.kind);
      $("#lead").textContent = "동네나 매물 이름으로 찾거나, 조건을 골라 둘러보세요.";
      $("#start").innerHTML = `<form class="finder" action="list.html" role="search"><input name="q" type="search" aria-label="동네, 매물 이름, 매물번호" placeholder="동네, 매물 이름, 매물번호"><button type="submit">매물 찾기</button></form>${phone}`;
      [["sale", n(x => house(x) && has(x, "매매"))], ["rent", n(x => house(x) && has(x, "전세", "월세"))], ["building", n(x => x.kind === BUILDING)]].forEach(([c, k], i) => { if (!k) return; const m = $$(".mark a")[i]; m.href = `list.html?c=${c}`; $("span", m).textContent = `매물 ${k}건 보기`; });
      $("#areas").hidden = false; $("#gus").innerHTML = GUS.map(g => `<li><a href="list.html?gu=${encodeURIComponent(g)}">${esc(g)}<span>${n(x => x.gu === g)}건</span></a></li>`).join("");
    },
    list() {
      if (!L.length) { const t = params.get("fav") === "1" ? "관심매물" : Object.hasOwn(PRESETS, active || "") ? PRESETS[active].name : "전체 매물"; $("#list-title").textContent = t; document.title = `${t} | ${NAME}`; $(".browse").outerHTML = soon(params.get("fav") === "1" ? "아직 담을 수 있는 매물이 없습니다" : "아직 올린 매물이 없습니다", { sale: "?who=buy", rent: "?who=rent", building: "?kind=building" }[active] || ""); return; }
      const form = $("#filter"), chips = (n, a) => a.map(v => `<label class="chip"><input type="checkbox" name="${n}" value="${v}"><span>${v}</span></label>`).join("");
      $("#f-deal").innerHTML = chips("deal", DEALS); $("#f-kind").innerHTML = chips("kind", KINDS); $("#f-type").innerHTML = chips("type", TYPES); form.gu.innerHTML = opts(GUS, "전체"); form.price.innerHTML = opts(PRICES, "전체"); form.rent.innerHTML = opts(RENTS, "전체");
      const dongs = () => { const v = form.dong.value; form.dong.innerHTML = opts([...new Set(L.filter(x => !form.gu.value || x.gu === form.gu.value).map(x => x.dong))].sort(), "전체"); form.dong.value = v; if (form.dong.selectedIndex < 0) form.dong.value = ""; };
      let preset = Object.hasOwn(PRESETS, params.get("c") || "") ? PRESETS[params.get("c")] : null; const init = preset ? preset.f : {};
      ["deal", "kind", "type"].forEach(n => { const v = init[n] || params.getAll(n); $$(`[name="${n}"]`, form).forEach(i => { i.checked = v.includes(i.value); }); });
      const set = n => { form[n].value = params.get(n) || ""; if (form[n].selectedIndex < 0) form[n].value = ""; }; set("gu"); dongs(); set("dong"); set("price"); set("rent");
      form.q.value = params.get("q") || ""; form.reco.checked = params.get("reco") === "1"; form.fav.checked = params.get("fav") === "1"; const sort = $("#sort"); sort.value = params.get("sort") || "date"; if (sort.selectedIndex < 0) sort.value = "date"; const box = $("#filter-box"), wide = matchMedia("(min-width: 981px)"); box.open = wide.matches; wide.addEventListener("change", () => { box.open = wide.matches; });
      document.addEventListener("keydown", e => { if (e.key === "Escape" && box.open && !wide.matches) { box.open = false; $("summary", box).focus(); } });
      $(".browse").insertAdjacentHTML("beforebegin", `<nav class="strip" aria-label="거래 목적"><a href="list.html"${cur(!params.size)}>전체</a>${Object.entries(PRESETS).map(([k, v]) => `<a href="list.html?c=${k}"${cur(active === k)}>${v.name}</a>`).join("")}</nav>`);
      const inR = (v, r) => { const [a, b] = r.split("-"); return v >= +a && (!b || v < +b); }, low = (x, deal) => Math.min(...x.deals.filter(d => !deal.length || deal.includes(d.t)).map(d => d.t === "월세" ? Infinity : d.p));
      const render = keep => {
        const g = n => $$(`[name="${n}"]:checked`, form).map(i => i.value), deal = g("deal"), kind = g("kind"), type = g("type"), gu = form.gu.value, dong = form.dong.value, pr = form.price.value, rent = form.rent.value, q = form.q.value.trim(), words = q.toLowerCase().split(/\s+/).filter(Boolean), f = favs();
        const out = L.filter(x => { const ds = x.deals.filter(d => !deal.length || deal.includes(d.t)); if (!ds.length) return false; if ((pr || rent) && !ds.some(d => d.t === "월세" ? rent && inR(d.m, rent) : pr && inR(d.p, pr))) return false; const text = [x.id, x.title, x.gu, x.dong, x.kind, ...x.types].join(" ").toLowerCase(); return (!kind.length || kind.includes(x.kind)) && type.every(t => x.types.includes(t)) && (!gu || x.gu === gu) && (!dong || x.dong === dong) && (!form.reco.checked || x.reco) && (!form.fav.checked || f.includes(x.id)) && words.every(w => text.includes(w)); });
        const s = sort.value; out.sort(s === "area" ? (a, b) => b.area - a.area : s === "price" ? (a, b) => { const p = low(a, deal), r = low(b, deal); return p === r ? byDate(a, b) : p - r; } : byDate);
        $("#count").textContent = `${out.length}건`; $("[type=submit]", form).textContent = out.length ? `${out.length}건 보기` : "결과 보기"; $("#results").innerHTML = out.map(card).join(""); $("#empty").hidden = out.length > 0; $("#empty p").textContent = form.fav.checked && !favCount() ? "아직 담은 매물이 없습니다. 매물 아래의 ‘관심매물 담기’를 누르면 여기에 모입니다." : "조건에 맞는 매물이 없습니다. 조건을 줄이거나 원하는 조건을 직접 의뢰해 주세요.";
        const t = preset ? preset.name : form.fav.checked ? "관심매물" : q ? `‘${q}’ 검색 결과` : gu ? `${gu} 매물` : "전체 매물"; $("#list-title").textContent = t; document.title = `${t} | ${NAME}`;
        if (!keep) { const p = new URLSearchParams(); deal.forEach(v => p.append("deal", v)); kind.forEach(v => p.append("kind", v)); type.forEach(v => p.append("type", v)); Object.entries({ gu, dong, price: pr, rent, q, reco: form.reco.checked ? "1" : "", fav: form.fav.checked ? "1" : "", sort: s === "date" ? "" : s }).forEach(([k, v]) => { if (v) p.set(k, v); }); history.replaceState(null, "", location.pathname + (p.size ? "?" + p : "")); } paint();
      };
      const change = () => { preset = null; $$("#header nav [aria-current], .strip [aria-current]").forEach(a => a.removeAttribute("aria-current")); render(); };
      form.addEventListener("change", e => { if (e.target.name === "gu") dongs(); change(); }); form.addEventListener("submit", e => { e.preventDefault(); change(); if (!wide.matches) box.open = false; $(".res").scrollIntoView({ behavior: smooth }); }); sort.onchange = () => render(!!preset);
      $$(".reset").forEach(b => { b.onclick = () => { $$("input[type=checkbox]", form).forEach(i => { i.checked = false; }); $$("select,input[type=search]", form).forEach(i => { i.value = ""; }); dongs(); change(); }; }); onFav = () => { if (form.fav.checked) render(true); }; render(true);
    },
    view() {
      const x = L.find(i => i.id === params.get("id")), el = $("#view"); if (!x) { el.innerHTML = `<div class="wrap top"><h1>매물을 찾을 수 없습니다</h1><p>거래가 끝났거나 주소가 잘못되었습니다.</p><p><a class="btn" href="list.html">전체 매물 보기</a></p></div>`; return; }
      document.title = `${x.title} | ${NAME}`; const near = L.filter(i => i !== x && (i.gu === x.gu || i.kind === x.kind)).sort((a, b) => (b.gu === x.gu) - (a.gu === x.gu) || byDate(a, b)).slice(0, 3);
      const facts = [["매물번호", x.id], ["종류", x.kind], ["공급면적", `${x.supply}㎡ (${pyeong(x.supply)}평)`], ["전용면적", `${x.area}㎡ (${pyeong(x.area)}평)`], ["방", x.rooms ? x.rooms + "개" : "해당 없음"], ["욕실", x.baths + "개"], ["특징", x.types.join(", ")], ["등록일", day(x.date)]];
      el.innerHTML = `<div class="wrap"><div class="top" style="padding-bottom:0"><h1>${esc(x.title)}</h1><p>서울시 ${esc(x.gu)} ${esc(x.dong)}</p></div><div class="shots"><div class="big"><img id="big" src="" alt=""><div><button type="button" class="g-prev">이전</button><span id="nth"></span><button type="button" class="g-next">다음</button></div></div><button type="button"></button><button type="button"></button></div>${S.sampleListings ? '<p class="hint">사진은 분위기를 보여주는 예시입니다. 실제 매물 사진이 아닙니다.</p>' : ""}
        <div class="detail"><div><h2>매물 설명</h2><p>${esc(x.desc)}</p><h2>상세 정보</h2><dl class="facts">${facts.map(r => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl><h2>위치</h2><p>정확한 주소는 상담할 때 알려드립니다. <a href="https://map.naver.com/p/search/${encodeURIComponent(`서울 ${x.gu} ${x.dong}`)}" target="_blank" rel="noopener">네이버 지도에서 ${esc(x.dong)} 보기</a></p></div>
        <aside class="box"><dl>${x.deals.map(d => `<dt>${d.t === "월세" ? "월세 (보증금 / 월)" : d.t}</dt><dd>${price(d)}</dd>`).join("")}</dl><div class="acts"><a class="btn gold" href="request.html?item=${x.id}">이 매물 문의하기</a><button type="button" class="btn line" id="share">주소 복사</button></div><button type="button" class="fav" data-fav="${x.id}" data-name="${esc(x.title)}"></button><p>(주)에스유부동산중개법인이 중개합니다. ${call}</p></aside></div>
        <section class="sec"><div class="bar"><h2>비슷한 매물</h2><a href="list.html">전체 매물 보기</a></div><div class="grid three">${near.map(card).join("")}</div></section></div>
        <div class="callbar"><dl>${x.deals.map(d => `<div><dt>${d.t}</dt><dd>${price(d)}</dd></div>`).join("")}</dl>${tel ? `<a class="btn line" href="tel:${tel}">전화</a>` : ""}<a class="btn gold" href="request.html?item=${x.id}">문의하기</a></div>`; document.body.classList.add("has-callbar");
      let n = 0; const T = x.imgs.length, sm = $$(".shots > button"), show = i => { n = (i + T) % T; $("#big").src = `assets/img/${x.imgs[n]}.webp`; $("#big").alt = `${x.title} 사진 ${n + 1}`; $("#nth").textContent = `${n + 1} / ${T}`; sm.forEach((b, k) => { const j = (n + k + 1) % T; b.dataset.i = j; b.setAttribute("aria-label", `사진 ${j + 1} 크게 보기`); b.innerHTML = `<img src="assets/img/${x.imgs[j]}-s.webp" alt="">`; }); };
      sm.forEach(b => { b.onclick = () => show(+b.dataset.i); }); $(".g-prev").onclick = () => show(n - 1); $(".g-next").onclick = () => show(n + 1); show(0);
      let sx = 0, sy = 0; const big = $(".big"); big.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true }); big.addEventListener("touchmove", e => { const t = e.touches[0]; if (e.cancelable && e.touches.length === 1 && Math.abs(t.clientX - sx) > Math.abs(t.clientY - sy)) e.preventDefault(); }, { passive: false }); big.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(n + (dx < 0 ? 1 : -1)); });
      $("#share").onclick = async () => toast(await copy(location.href) ? "매물 주소를 복사했습니다." : "복사하지 못했습니다. 주소창의 주소를 직접 복사해 주세요.");
    },
    request() {
      const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1) - 0xac00; return c >= 0 && c < 11172 && c % 28 ? a : b; }, ro = w => { const c = (w.charCodeAt(w.length - 1) - 0xac00) % 28; return c && c !== 8 ? "으로" : "로"; };
      const own = () => a.who === "own", a = { who: "", kind: "", deal: "", place: "", budget: "", memo: "" };
      const DEAL = { buy: ["매매", "분양"], rent: ["전세", "월세"], own: ["매매", "전세", "월세"] };
      const Q = [
        { k: "who", one: 1, t: () => "어떤 일로 오셨나요?", o: () => [["buy", "사려고 합니다"], ["rent", "빌리려고 합니다"], ["own", "내놓으려고 합니다"]] },
        { k: "kind", t: () => own() ? "어떤 종류를 내놓으시나요?" : "어떤 종류를 찾으시나요?", o: () => ["아파트", "빌라", "단독주택", "오피스텔", "빌딩·사무실·상가", "기타"].map(v => [v, v]) },
        { k: "deal", one: 1, t: () => "거래 유형을 골라 주세요", o: () => (DEAL[a.who] || DEAL.own).map(v => [v, v]) },
        { k: "place", t: () => own() ? "매물이 어디에 있나요?" : "어느 지역을 찾으시나요?", h: "구나 동 이름이면 충분합니다.", label: () => own() ? "매물 위치" : "원하는 지역", ph: "예: 용산구 한남동", need: () => `${own() ? "매물 위치가" : "원하는 지역이"} 비어 있습니다. 구나 동 이름을 적어 주세요.` },
        { k: "budget", t: () => own() ? "희망 가격이 있으신가요?" : "예산은 어느 정도인가요?", h: "정하지 않았으면 비워 두고 넘어가셔도 됩니다.", label: () => own() ? "희망 가격" : "예산", ph: "예: 30억원 이내" },
        { k: "memo", area: 1, t: () => "더 알려 주실 내용이 있나요?", h: "없으면 비워 두셔도 됩니다. 이름과 연락처는 적지 않으셔도 됩니다.", label: () => "추가 내용", ph: "예: 방 개수, 입주 시기" }
      ], N = Q.length, box = $("#ask"), say = $("#say"), root = $(".flow");
      const item = L.find(i => i.id === params.get("item")), w = params.get("who");
      if (DEAL[w]) a.who = w; if (params.get("kind") === "building") a.kind = "빌딩·사무실·상가";
      if (item) { a.who = has(item, "매매", "분양") ? "buy" : "rent"; a.deal = item.deals.map(d => d.t).find(t => DEAL[a.who].includes(t)); a.kind = { "고급빌라": "빌라", "고급아파트": "아파트", "단독주택/타운하우스": "단독주택", "고급오피스텔": "오피스텔" }[item.kind] || "빌딩·사무실·상가"; a.place = `${item.gu} ${item.dong}`; a.memo = `[${item.id}] ${item.title} 문의`; }
      const sentence = fresh => {
        const v = (k, ph) => a[k] ? `<b${fresh === k ? ' class="new"' : ""}>${esc(k === "kind" && a.kind === "기타" ? "그 밖의 매물" : a[k])}</b>` : `<i>${ph}</i>`, kw = a.kind === "기타" ? "매물" : a.kind || "종류", vb = a.who ? `<b${fresh === "who" ? ' class="new"' : ""}>${own() ? "내놓습니다" : "찾습니다"}</b>` : "<i>찾거나 내놓습니다</i>";
        say.innerHTML = `${v("place", "지역")}${own() ? "에 있는" : "에서"} ${v("kind", "종류")}${josa(kw, "을", "를")} ${v("deal", "거래 유형")}${ro(a.deal || "거래 유형")} ${vb}.${a.budget ? ` ${own() ? "희망 가격" : "예산"}은 ${v("budget")}입니다.` : ""}${a.memo ? ` <small>${v("memo")}</small>` : ""}`;
      };
      const text = () => `${say.textContent.replace(/\s+/g, " ").trim()}`;
      let n = 0, depth = 0;
      const go = i => { depth++; history.pushState({ n: i, depth }, ""); render(i, true); };
      const back = () => { if (depth > 0) history.back(); else { history.replaceState({ n: n - 1, depth: 0 }, ""); render(n - 1, true); } };
      const render = (i, focus, fresh) => {
        n = i; sentence(fresh); const end = n >= N, q = Q[n]; root.classList.toggle("end", end); document.body.classList.toggle("asking", !end);
        const prog = `<div class="prog" style="--p:${Math.round((end ? N : n + 1) / N * 100)}%"><span>${end ? "작성을 마쳤습니다" : `${N}단계 중 ${n + 1}단계`}</span><i></i></div>`, prev = n ? '<button type="button" class="btn" id="prev">이전 질문</button>' : "";
        if (end) {
          box.innerHTML = `${prog}<div class="q"><h1 tabindex="-1">${tel ? "전화로 이 내용을 말씀해 주세요" : "이 내용을 담당자에게 보내 주세요"}</h1><p>아직 회사에 전달되지 않았습니다. 적어 주신 내용은 이 화면에만 있고, 화면을 닫으면 사라집니다.</p></div><div class="move">${tel ? `<a class="btn go" href="tel:${tel}">${esc(S.phone)} 전화하기</a>` : ""}${S.email ? `<a class="btn" id="mail" href="mailto:${esc(S.email)}?subject=${encodeURIComponent("매물 상담 의뢰")}&body=${encodeURIComponent(text())}">이메일로 보내기</a>` : ""}<button type="button" class="btn" id="copy">내용 복사하기</button><button type="button" class="btn" id="prev">내용 고치기</button></div>`;
          $("#copy").onclick = async () => toast(await copy(text()) ? "의뢰 내용을 복사했습니다." : "복사하지 못했습니다. 문장을 직접 선택해 복사해 주세요.");
        } else if (q.o) {
          box.innerHTML = `${prog}<div class="q"><h1 tabindex="-1">${q.t()}</h1><div class="opts${q.one ? " one" : ""}">${q.o().map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${a[q.k] === v}">${l}</button>`).join("")}</div></div><div class="move">${prev}${a[q.k] ? '<button type="button" class="btn go" id="next">다음 질문</button>' : ""}</div>`;
          $$(".opts button", box).forEach(b => { b.onclick = () => { a[q.k] = b.dataset.v; if (q.k === "who" && a.deal && !DEAL[a.who].includes(a.deal)) a.deal = ""; next(q.k); }; }); if (a[q.k]) $("#next").onclick = () => next();
        } else {
          const f = q.area ? `<textarea id="in" maxlength="500" placeholder="${q.ph}" aria-describedby="err"></textarea>` : `<input id="in" maxlength="60" placeholder="${q.ph}" aria-describedby="err" autocomplete="off">`;
          box.innerHTML = `${prog}<form id="qf" novalidate><div class="q"><h1 tabindex="-1">${q.t()}</h1><p>${q.h}</p><label class="f">${q.label()}${f}<span class="err" id="err" role="alert"></span></label></div><div class="move">${prev}<button class="btn go" id="next">${q.k === "memo" ? "의뢰 내용 완성하기" : "다음 질문"}</button></div></form>`;
          const inp = $("#in"), check = () => { const m = q.need && !inp.value.trim() ? q.need() : ""; $("#err").textContent = m; m ? inp.setAttribute("aria-invalid", "true") : inp.removeAttribute("aria-invalid"); return !m; };
          inp.value = a[q.k]; inp.oninput = () => { a[q.k] = inp.value.trim(); sentence(); if ($("#err").textContent) check(); };
          $("#qf").onsubmit = e => { e.preventDefault(); if (check()) next(q.k); else inp.focus(); };
        }
        if ($("#prev")) $("#prev").onclick = back;
        if (focus) { $("h1", box).focus({ preventScroll: true }); scrollTo(0, 0); }
      };
      /* 첫 화면에서 이미 고른 종류는 한 번 건너뜁니다 */
      let skip = params.get("kind") === "building" && !item ? "kind" : "";
      const next = k => { let i = n + 1; if (skip && Q[i] && Q[i].k === skip) { i++; skip = ""; } go(i); if (k) sentence(k); };
      addEventListener("popstate", e => { if (e.state && "n" in e.state) { depth = e.state.depth; render(Math.min(e.state.n, N), true); } });
      const first = Q.findIndex(q => !a[q.k]), start = history.state && "n" in history.state ? 0 : first; history.replaceState({ n: start, depth: 0 }, ""); render(start);
    },
    magazine() { const a = A.find(i => i.id === params.get("id")), el = $("#mag"); if (a) { document.title = `${a.title} | ${NAME}`; el.innerHTML = `<article class="wrap top"><div class="story"><h1>${esc(a.title)}</h1><time datetime="${a.date}">${day(a.date)}</time><img src="assets/img/${a.img}.webp" alt="">${a.body.map(p => `<p>${esc(p)}</p>`).join("")}<p>법과 기준은 바뀔 수 있으니 계약 전에 다시 확인하세요.</p><p class="back"><a class="btn" href="magazine.html">다른 글 보기</a></p></div></article>`; } else el.innerHTML = `<div class="wrap"><div class="top"><h1>거래 전 확인 사항</h1><p>서류, 전세 계약, 면적 계산을 설명합니다.</p></div><div class="posts">${A.map(i => `<a href="magazine.html?id=${i.id}"><img src="assets/img/${i.img}-s.webp" alt=""><div><strong>${esc(i.title)}</strong><time datetime="${i.date}">${day(i.date)}</time></div></a>`).join("")}</div></div>`; },
    notice() { $("#notices").innerHTML = N.map((n, i) => `<details${i ? "" : " open"}><summary><span>${esc(n.title)}</span><time datetime="${n.date}">${day(n.date)}</time></summary><p>${esc(n.body)}</p></details>`).join(""); },
    company() { if (location.hash) requestAnimationFrame(() => $(location.hash)?.scrollIntoView()); }
  };
  $$("[data-info]").forEach(e => { const c = S.companies[0]; e.innerHTML = [["대표", c.ceo], ["등록번호", c.brokerNo], ["소재지", S.address], ["전화", S.phone]].filter(x => x[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${k === "전화" ? `<a href="tel:${tel}">${esc(v)}</a>` : esc(v)}</dd></div>`).join(""); });
  if (pages[page]) pages[page](); paint();
  $(".strip [aria-current]")?.scrollIntoView({ block: "nearest", inline: "nearest" });
  addEventListener("storage", e => { if (e.key === KEY) { paint(); onFav(); } }); addEventListener("pageshow", e => { if (e.persisted) { paint(); onFav(); } });
})();
