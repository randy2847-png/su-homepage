(() => {
  "use strict";
  const S = window.SITE, L = window.LISTINGS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const HOUSE = ["고급빌라", "고급아파트", "단독주택/타운하우스", "고급오피스텔"];
  const BUILDING = "빌딩/사무실/상가";

  /* 메뉴에서 바로 들어가는 매물 묶음 */
  const PRESETS = {
    presale: { name: "분양매물", f: { deal: ["분양"] } },
    "reco-sale": { name: "추천매매", f: { reco: true, deal: ["매매"] } },
    "reco-rent": { name: "추천임대", f: { reco: true, deal: ["전세", "월세"] } },
    "house-sale": { name: "고급주택매매", f: { kind: HOUSE, deal: ["매매"] } },
    "house-rent": { name: "고급주택임대", f: { kind: HOUSE, deal: ["전세", "월세"] } },
    building: { name: "빌딩매매/임대", f: { kind: [BUILDING] } }
  };
  const DEALS = ["매매", "전세", "월세", "분양"];
  const KINDS = [...HOUSE, BUILDING];
  const TYPES = ["테라스·정원", "전망", "대가족", "신축·리모델링", "싱글·신혼", "펜트하우스", "복층", "풀퍼니시드"];
  const PRICES = [["0-100000", "10억원 미만"], ["100000-300000", "10억~30억원"], ["300000-500000", "30억~50억원"], ["500000-1000000", "50억~100억원"], ["1000000-", "100억원 이상"]];
  const RENTS = [["0-500", "500만원 미만"], ["500-1000", "500만~1,000만원"], ["1000-", "1,000만원 이상"]];

  const won = n => {
    const e = Math.floor(n / 10000), m = n % 10000;
    return (e ? e.toLocaleString() + "억" : "") + (m ? (e ? " " : "") + m.toLocaleString() + "만" : "") + "원";
  };
  const dealText = d => d.t === "월세" ? `보증금 ${won(d.d)} / 월 ${won(d.m)}` : won(d.p);
  const pyeong = a => Math.round(a / 3.3058);

  /* 관심매물 */
  const KEY = "reidsu-favorites";
  const favs = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };
  const setFavs = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; } };
  const favCount = () => favs().filter(id => L.some(x => x.id === id)).length;

  let toastTimer;
  const toast = msg => {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 2600);
  };
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const a = document.createElement("textarea"); a.value = text; a.style.position = "fixed"; a.style.opacity = "0";
      document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand("copy"); } catch { /* 아래에서 안내 */ } a.remove(); return ok;
    }
  };

  /* 공통 머리글·바닥글 */
  const activePreset = page === "list" ? params.get("c") : "";
  const cats = Object.entries(PRESETS).map(([k, v]) => `<a href="list.html?c=${k}"${activePreset === k ? ' aria-current="page"' : ""}>${v.name}</a>`).join("");
  const util = [["company", "회사소개"], ["magazine", "매거진"], ["notice", "공지사항"], ["request", "매물접수/의뢰"]]
    .map(([k, n]) => `<a href="${k}.html"${page === k ? ' aria-current="page"' : ""}>${n}</a>`).join("");
  const favLink = `<a href="list.html?fav=1">관심매물 <span class="favcount">0</span></a>`;
  $("#header").innerHTML = `
    <div class="wrap head">
      <a class="logos" href="index.html" aria-label="리드앤, 에스유부동산중개법인 첫 화면">
        <img src="assets/img/logo-reid.png" alt="REID & Real estate consulting company" width="800" height="189">
        <img src="assets/img/logo-su.png" alt="SU Real estate agency company" width="900" height="178">
      </a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">메뉴</button>
      <div id="menu">
        <div class="util">
          <form class="search" action="list.html" role="search">
            <input name="q" type="search" aria-label="매물명, 지역 또는 매물번호" placeholder="매물명, 지역 또는 매물번호" value="${esc(params.get("q") || "")}">
            <button type="submit">검색</button>
          </form>
          <nav aria-label="안내 메뉴">${util}${favLink}</nav>
        </div>
        <nav class="cats" aria-label="매물 메뉴">${cats}</nav>
      </div>
    </div>`;
  const mb = $(".menu-btn"), menu = $("#menu");
  const setMenu = on => { menu.classList.toggle("open", on); mb.setAttribute("aria-expanded", on); mb.textContent = on ? "닫기" : "메뉴"; };
  mb.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); mb.focus(); } });

  if (S.sampleListings) {
    const n = document.createElement("p"); n.className = "sample-note";
    n.textContent = "준비 중인 홈페이지입니다. 매물은 화면 확인용 예시이며 실제 매물이 아닙니다.";
    $("#header").after(n);
  }

  const sns = [["카카오톡", S.kakao], ["유튜브", S.youtube], ["인스타그램", S.instagram], ["블로그", S.blog]]
    .filter(x => /^https:\/\//.test(x[1])).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join("");
  const tel = S.phone ? `<a href="tel:${esc(S.phone.replace(/[^\d+]/g, ""))}">전화 ${esc(S.phone)}</a>` : "";
  $("#footer").innerHTML = `
    <div class="wrap foot">
      <div>${S.companies.map(c => `<p><strong>${esc(c.name)}</strong>${[["대표", c.ceo], ["사업자등록번호", c.bizNo], ["중개사무소 등록번호", c.brokerNo]].filter(x => x[1]).map(x => `<span>${x[0]} ${esc(x[1])}</span>`).join("")}</p>`).join("")}
        ${S.address ? `<p>${esc(S.address)}</p>` : ""}${S.email ? `<p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>` : ""}</div>
      <nav aria-label="바닥글 메뉴">${util}${tel}${sns}<a href="credits.html">사진 출처</a></nav>
    </div>`;
  const quick = document.createElement("div"); quick.className = "quick";
  quick.innerHTML = `${tel}${S.kakao && /^https:/.test(S.kakao) ? `<a href="${esc(S.kakao)}" target="_blank" rel="noopener">카카오톡</a>` : ""}${page === "request" ? "" : `<a href="request.html">상담 신청</a>`}<button type="button" class="totop">맨 위로</button>`;
  document.body.append(quick);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $(".totop").addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));
  const showTop = () => quick.classList.toggle("on", scrollY > 500);
  addEventListener("scroll", showTop, { passive: true }); showTop();

  /* 매물 카드 */
  const card = x => `
    <article class="card">
      <a href="view.html?id=${x.id}">
        <div class="pic"><img src="assets/img/${x.imgs[0]}-s.webp" alt="" loading="lazy">${S.sampleListings ? "<span>예시</span>" : ""}</div>
        <h3>${esc(x.title)}</h3>
        <p class="spec">${esc(x.gu)} ${esc(x.dong)}, 전용 ${x.area}㎡ (${pyeong(x.area)}평)${x.rooms ? `, 방 ${x.rooms}개` : ""}</p>
        <dl>${x.deals.map(d => `<div><dt>${d.t}</dt><dd>${dealText(d)}</dd></div>`).join("")}</dl>
      </a>
      <button type="button" class="fav" data-fav="${x.id}" data-name="${esc(x.title)}"></button>
    </article>`;
  const paintFavs = () => {
    const f = favs();
    $$("[data-fav]").forEach(b => { const on = f.includes(b.dataset.fav); b.setAttribute("aria-pressed", on); b.textContent = on ? "저장됨" : "저장"; b.setAttribute("aria-label", `${b.dataset.name} 관심매물 ${on ? "해제" : "저장"}`); });
    $$(".favcount").forEach(e => e.textContent = favCount());
  };
  let onFav = () => {};
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-fav]"); if (!b) return;
    const f = favs(), id = b.dataset.fav, on = f.includes(id);
    if (!setFavs(on ? f.filter(i => i !== id) : [...f, id])) return toast("이 브라우저에서는 저장할 수 없습니다. 비공개 모드인지 확인해 주세요.");
    toast(on ? "관심매물에서 뺐습니다." : "관심매물에 저장했습니다."); paintFavs(); onFav();
  });
  const byDate = (a, b) => b.date.localeCompare(a.date);
  const fill = (sel, arr) => { const el = $(sel); if (el) el.innerHTML = arr.map(card).join(""); };
  const opts = (arr, first) => `<option value="">${first}</option>` + arr.map(o => Array.isArray(o) ? `<option value="${o[0]}">${o[1]}</option>` : `<option>${esc(o)}</option>`).join("");
  const GUS = [...new Set(L.map(x => x.gu))].sort();

  const pages = {
    home() {
      const slides = $$(".slide"), dots = $$(".dots button"); let cur = 0;
      const go = n => {
        cur = (n + slides.length) % slides.length;
        slides.forEach((s, i) => { s.classList.toggle("on", i === cur); s.inert = i !== cur; });
        dots.forEach((d, i) => d.setAttribute("aria-current", i === cur));
      };
      $(".prev").addEventListener("click", () => go(cur - 1));
      $(".next").addEventListener("click", () => go(cur + 1));
      dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
      let x0 = null; const hero = $(".hero");
      hero.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); });
      go(0);

      $("#q-deal").innerHTML = opts(DEALS, "전체"); $("#q-kind").innerHTML = opts(KINDS, "전체"); $("#q-gu").innerHTML = opts(GUS, "전체");
      $("#quick-search").addEventListener("submit", e => {
        e.preventDefault(); const p = new URLSearchParams(); new FormData(e.target).forEach((v, k) => { if (v) p.append(k, v); });
        location.href = "list.html" + (p.size ? "?" + p : "");
      });

      const tabs = $("#area-tabs"), panel = $("#area-panel");
      tabs.innerHTML = GUS.map((g, i) => `<button type="button" role="tab" id="tab-${i}" aria-controls="area-panel" data-gu="${g}">${g}</button>`).join("");
      const sel = b => {
        $$("button", tabs).forEach(t => { const on = t === b; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
        panel.setAttribute("aria-labelledby", b.id);
        panel.innerHTML = L.filter(x => x.gu === b.dataset.gu).sort(byDate).slice(0, 3).map(card).join("");
        const more = $("#area-more"); more.href = "list.html?gu=" + encodeURIComponent(b.dataset.gu); more.textContent = `${b.dataset.gu} 매물 모두 보기`; paintFavs();
      };
      tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) sel(b); });
      tabs.addEventListener("keydown", e => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault();
        const a = $$("button", tabs), n = a[(a.indexOf(document.activeElement) + d + a.length) % a.length]; n.focus(); sel(n);
      });
      sel($("button", tabs));
      const has = (x, ...t) => x.deals.some(d => t.includes(d.t));
      fill("#reco-sale", L.filter(x => x.reco && has(x, "매매") && x.kind !== BUILDING).sort(byDate).slice(0, 4));
      fill("#reco-rent", L.filter(x => x.reco && has(x, "전세", "월세")).sort(byDate).slice(0, 4));
      fill("#buildings", L.filter(x => x.kind === BUILDING).sort(byDate).slice(0, 3));
      $("#home-articles").innerHTML = ARTICLES.map(a => `<a href="magazine.html#${a.id}"><img src="assets/img/${a.img}-s.webp" alt="" loading="lazy"><strong>${esc(a.title)}</strong></a>`).join("");
    },

    list() {
      const form = $("#filter");
      const box = (name, arr) => arr.map(v => `<label class="chip"><input type="checkbox" name="${name}" value="${v}"><span>${v}</span></label>`).join("");
      $("#f-deal").innerHTML = box("deal", DEALS); $("#f-kind").innerHTML = box("kind", KINDS); $("#f-type").innerHTML = box("type", TYPES);
      form.gu.innerHTML = opts(GUS, "전체 지역"); form.price.innerHTML = opts(PRICES, "전체 금액"); form.rent.innerHTML = opts(RENTS, "전체 월세");
      const dongs = () => { const v = form.dong.value; form.dong.innerHTML = opts([...new Set(L.filter(x => !form.gu.value || x.gu === form.gu.value).map(x => x.dong))].sort(), "전체 동"); form.dong.value = v; if (form.dong.selectedIndex < 0) form.dong.value = ""; };

      let preset = Object.hasOwn(PRESETS, params.get("c") || "") ? PRESETS[params.get("c")] : null;
      const init = preset ? preset.f : {};
      const pick = (n, arr) => { const v = init[n] || params.getAll(n); $$(`[name="${n}"]`, form).forEach(i => i.checked = v.includes(i.value)); };
      pick("deal"); pick("kind"); pick("type");
      const setSel = n => { form[n].value = params.get(n) || ""; if (form[n].selectedIndex < 0) form[n].value = ""; };
      setSel("gu"); dongs(); setSel("dong"); setSel("price"); setSel("rent");
      form.q.value = params.get("q") || ""; form.reco.checked = !!init.reco || params.get("reco") === "1"; form.fav.checked = params.get("fav") === "1";
      const sort = $("#sort"); sort.value = params.get("sort") || "date"; if (sort.selectedIndex < 0) sort.value = "date";
      if (matchMedia("(min-width: 800px)").matches) $("#filter-box").open = true;

      const inRange = (v, r) => { const [a, b] = r.split("-"); return v >= +a && (!b || v < +b); };
      const render = keep => {
        const g = n => $$(`[name="${n}"]:checked`, form).map(i => i.value);
        const deal = g("deal"), kind = g("kind"), type = g("type"), gu = form.gu.value, dong = form.dong.value, price = form.price.value, rent = form.rent.value;
        const words = form.q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), f = favs();
        const out = L.filter(x => {
          const ds = x.deals.filter(d => !deal.length || deal.includes(d.t));
          if (!ds.length) return false;
          if ((price || rent) && !ds.some(d => d.t === "월세" ? rent && inRange(d.m, rent) : price && inRange(d.p, price))) return false;
          const text = [x.id, x.title, x.gu, x.dong, x.kind, ...x.types].join(" ").toLowerCase();
          return (!kind.length || kind.includes(x.kind)) && type.every(t => x.types.includes(t)) && (!gu || x.gu === gu) && (!dong || x.dong === dong)
            && (!form.reco.checked || x.reco) && (!form.fav.checked || f.includes(x.id)) && words.every(w => text.includes(w));
        });
        const low = x => Math.min(...x.deals.map(d => d.t === "월세" ? Infinity : d.p));
        out.sort(sort.value === "name" ? (a, b) => a.title.localeCompare(b.title, "ko") : sort.value === "area" ? (a, b) => b.area - a.area : sort.value === "price" ? (a, b) => { const p = low(a), q = low(b); return p === q ? byDate(a, b) : p - q; } : byDate);
        $("#count").textContent = `${out.length}건`;
        $("#results").innerHTML = out.map(card).join("");
        const empty = $("#empty"); empty.hidden = out.length > 0;
        $("p", empty).textContent = form.fav.checked && !favCount() ? "아직 저장한 매물이 없습니다. 매물의 ‘저장’ 버튼을 누르면 여기에 모입니다." : "조건에 맞는 매물이 없습니다. 조건을 줄이거나 원하는 조건을 직접 의뢰해 주세요.";
        const title = preset ? preset.name : form.fav.checked ? "관심매물" : words.length ? `‘${form.q.value.trim()}’ 검색 결과` : "전체 매물";
        $("#list-title").textContent = title; document.title = `${title} | 리드앤·에스유부동산중개법인`;
        if (!keep) {
          const p = new URLSearchParams();
          deal.forEach(v => p.append("deal", v)); kind.forEach(v => p.append("kind", v)); type.forEach(v => p.append("type", v));
          Object.entries({ gu, dong, price, rent, q: form.q.value.trim(), reco: form.reco.checked ? "1" : "", fav: form.fav.checked ? "1" : "", sort: sort.value === "date" ? "" : sort.value }).forEach(([k, v]) => { if (v) p.set(k, v); });
          history.replaceState(null, "", location.pathname + (p.size ? "?" + p : ""));
        }
        paintFavs();
      };
      const change = () => { preset = null; $$(".cats a").forEach(a => a.removeAttribute("aria-current")); render(); };
      form.addEventListener("change", e => { if (e.target.name === "gu") dongs(); change(); });
      form.addEventListener("submit", e => { e.preventDefault(); change(); $("#list-head").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); });
      sort.addEventListener("change", () => render(!!preset));
      $$(".reset").forEach(b => b.addEventListener("click", () => { $$("input[type=checkbox]", form).forEach(i => i.checked = false); $$("select,input[type=search]", form).forEach(i => i.value = ""); dongs(); change(); }));
      onFav = () => { if (form.fav.checked) render(true); };
      render(true);
    },

    view() {
      const x = L.find(i => i.id === params.get("id")), el = $("#view");
      if (!x) { el.innerHTML = `<div class="wrap page"><h1>매물을 찾을 수 없습니다</h1><p>거래가 끝났거나 주소가 잘못되었습니다.</p><p><a class="btn" href="list.html">전체 매물 보기</a></p></div>`; return; }
      document.title = `${x.title} | 리드앤·에스유부동산중개법인`;
      const rows = [["매물번호", x.id], ["소재지", `${x.gu} ${x.dong}`], ["종류", x.kind], ["공급면적", `${x.supply}㎡ (${pyeong(x.supply)}평)`], ["전용면적", `${x.area}㎡ (${pyeong(x.area)}평)`], ["방 / 욕실", `${x.rooms ? x.rooms + "개" : "해당 없음"} / ${x.baths}개`], ["특징", x.types.join(", ")], ["등록일", x.date.replaceAll("-", ".")]];
      el.innerHTML = `<div class="wrap page view">
        <div class="gallery">
          <div class="big"><img id="big" src="assets/img/${x.imgs[0]}.webp" alt="${esc(x.title)} 사진 1"><button type="button" class="g-prev">이전 사진</button><button type="button" class="g-next">다음 사진</button></div>
          <div class="thumbs">${x.imgs.map((m, i) => `<button type="button" aria-label="사진 ${i + 1} 보기"><img src="assets/img/${m}-s.webp" alt=""></button>`).join("")}</div>
          ${S.sampleListings ? `<p class="hint">사진은 분위기를 보여주는 예시입니다. 실제 매물 사진이 아닙니다.</p>` : ""}
        </div>
        <div class="info">
          <h1>${esc(x.title)}</h1>
          <dl class="prices">${x.deals.map(d => `<div><dt>${d.t}</dt><dd>${dealText(d)}</dd></div>`).join("")}</dl>
          <p>${esc(x.desc)}</p>
          <table>${rows.map(r => `<tr><th scope="row">${r[0]}</th><td>${esc(r[1])}</td></tr>`).join("")}</table>
          <div class="actions"><a class="btn" href="request.html?item=${x.id}">이 매물 문의하기</a><button type="button" class="btn line" data-fav="${x.id}" data-name="${esc(x.title)}"></button><button type="button" class="btn line" id="share">주소 복사</button></div>
        </div></div>
        <section class="wrap sec"><div class="sec-head"><h2>함께 볼 만한 매물</h2><a href="list.html">전체 매물 보기</a></div><div class="grid three">${L.filter(i => i !== x && (i.gu === x.gu || i.kind === x.kind)).sort((a, b) => (b.gu === x.gu) - (a.gu === x.gu) || byDate(a, b)).slice(0, 3).map(card).join("")}</div></section>`;
      let n = 0; const th = $$(".thumbs button");
      const show = i => { n = (i + x.imgs.length) % x.imgs.length; $("#big").src = `assets/img/${x.imgs[n]}.webp`; $("#big").alt = `${x.title} 사진 ${n + 1}`; th.forEach((t, k) => t.setAttribute("aria-current", k === n)); };
      th.forEach((t, i) => t.addEventListener("click", () => show(i)));
      $(".g-prev").addEventListener("click", () => show(n - 1)); $(".g-next").addEventListener("click", () => show(n + 1)); show(0);
      $("#share").addEventListener("click", async () => toast(await copy(location.href) ? "매물 주소를 복사했습니다." : "복사하지 못했습니다. 주소창의 주소를 직접 복사해 주세요."));
    },

    request() {
      const form = $("#request"), done = $("#done"), item = L.find(i => i.id === params.get("item"));
      if (item) { form.memo.value = `[${item.id}] ${item.title} 문의합니다.\n`; form.place.value = `${item.gu} ${item.dong}`; form.who.value = item.deals.some(d => d.t === "매매" || d.t === "분양") ? "매수 문의" : "임차 문의"; form.deal.value = item.deals[0].t; form.kind.value = { "고급빌라": "빌라", "고급아파트": "아파트", "단독주택/타운하우스": "단독주택", "고급오피스텔": "오피스텔" }[item.kind] || item.kind; }
      if (params.get("who") === "own") form.who.value = "소유자";
      $("#send").textContent = S.email ? "이메일로 보내기" : "의뢰서 만들기";
      $("#send-help").textContent = S.email ? "누르면 이메일 앱이 열립니다. 보내기 전에 내용을 확인할 수 있습니다." : "입력한 내용을 의뢰서로 정리해 드립니다. 내용은 서버로 전송되거나 저장되지 않습니다.";
      const phone = form.phone;
      phone.addEventListener("input", () => phone.setCustomValidity(""));
      form.addEventListener("submit", async e => {
        e.preventDefault();
        if (!/^0\d{8,10}$/.test(phone.value.replace(/[\s-]/g, ""))) { phone.setCustomValidity("연락처를 010-0000-0000처럼 입력해 주세요."); phone.reportValidity(); return; }
        const text = [["의뢰인 유형", "who"], ["성함", "name"], ["연락처", "phone"], ["부동산 소재지 또는 희망 지역", "place"], ["부동산 종류", "kind"], ["거래 유형", "deal"], ["희망 금액", "budget"], ["문의 내용", "memo"]].map(([n, k]) => `${n}: ${form[k].value.trim() || "-"}`).join("\n");
        $("#summary").textContent = text; done.hidden = false;
        if (S.email) location.href = `mailto:${S.email}?subject=${encodeURIComponent("매물접수/의뢰 - " + form.name.value.trim())}&body=${encodeURIComponent(text)}`;
        done.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); done.focus({ preventScroll: true });
      });
      $("#copy-summary").addEventListener("click", async () => toast(await copy($("#summary").textContent) ? "의뢰서를 복사했습니다." : "복사하지 못했습니다. 내용을 직접 선택해 복사해 주세요."));
      $("#edit-summary").addEventListener("click", () => { done.hidden = true; form.name.focus(); });
    },

    magazine() {
      $("#articles").innerHTML = ARTICLES.map(a => `<article id="${a.id}"><img src="assets/img/${a.img}.webp" alt="" loading="lazy"><div><h2>${esc(a.title)}</h2><time datetime="${a.date}">${a.date.replaceAll("-", ".")}</time>${a.body.map(p => `<p>${esc(p)}</p>`).join("")}</div></article>`).join("");
      if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) requestAnimationFrame(() => t.scrollIntoView()); }
    },
    notice() { $("#notices").innerHTML = NOTICES.map((n, i) => `<details${i ? "" : " open"}><summary><span>${esc(n.title)}</span><time datetime="${n.date}">${n.date.replaceAll("-", ".")}</time></summary><p>${esc(n.body)}</p></details>`).join(""); }
  };
  if (pages[page]) pages[page]();
  paintFavs();
  addEventListener("storage", e => { if (e.key === KEY) { paintFavs(); onFav(); } });
  addEventListener("pageshow", e => { if (e.persisted) { paintFavs(); onFav(); } });
})();
