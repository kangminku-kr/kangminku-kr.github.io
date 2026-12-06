// Full press coverage table (data/press.json, newest first). Titles and outlets stay in the original Korean.
(function () {
  var L = {
    ko: { s: { "정책활동": "정책활동", "학술연구": "학술연구", "학회·단체": "학회·단체", "기고": "기고" }, h: ["날짜", "활동", "매체", "유형", "제목"], all: "전체", n: "건",
          a: { "정책활동": "정책활동", "학술연구": "학술연구", "학회·단체": "학회·단체", "기고": "기고" },
          t: { "기사": "기사", "기사(인용)": "기사(인용)", "기사(언급)": "기사(언급)", "단독인터뷰": "단독인터뷰", "인물기사": "인물기사", "기고": "기고", "토론": "토론", "수상기사": "수상기사", "방송": "방송" } },
    en: { s: { "정책활동": "Policy", "학술연구": "Research", "학회·단체": "Societies", "기고": "Op-eds" }, h: ["Date", "Activity", "Outlet", "Type", "Title"], all: "All", n: "",
          a: { "정책활동": "Policy", "학술연구": "Research", "학회·단체": "Societies", "기고": "Op-eds" },
          t: { "기사": "Article", "기사(인용)": "Article (quoted)", "기사(언급)": "Article (mentioned)", "단독인터뷰": "Interview", "인물기사": "Profile", "기고": "Op-ed", "토론": "Roundtable", "수상기사": "Award", "방송": "Broadcast" } },
    ja: { s: { "정책활동": "政策活動", "학술연구": "学術研究", "학회·단체": "学会・団体", "기고": "寄稿" }, h: ["日付", "活動", "媒体", "種類", "見出し"], all: "すべて", n: "件",
          a: { "정책활동": "政策活動", "학술연구": "学術研究", "학회·단체": "学会・団体", "기고": "寄稿" },
          t: { "기사": "記事", "기사(인용)": "記事（引用）", "기사(언급)": "記事（言及）", "단독인터뷰": "インタビュー", "인물기사": "人物記事", "기고": "寄稿", "토론": "座談会", "수상기사": "受賞記事", "방송": "放送" } },
    fr: { s: { "정책활동": "Action publique", "학술연구": "Recherche", "학회·단체": "Sociétés savantes", "기고": "Tribunes" }, h: ["Date", "Activité", "Média", "Type", "Titre"], all: "Tout", n: "",
          a: { "정책활동": "Action publique", "학술연구": "Recherche", "학회·단체": "Sociétés savantes", "기고": "Tribunes" },
          t: { "기사": "Article", "기사(인용)": "Article (cité)", "기사(언급)": "Article (mentionné)", "단독인터뷰": "Entretien", "인물기사": "Portrait", "기고": "Tribune", "토론": "Table ronde", "수상기사": "Prix", "방송": "Télévision" } },
    de: { s: { "정책활동": "Politik", "학술연구": "Forschung", "학회·단체": "Fachgesellschaften", "기고": "Gastbeiträge" }, h: ["Datum", "Tätigkeit", "Medium", "Art", "Titel"], all: "Alle", n: "",
          a: { "정책활동": "Politik", "학술연구": "Forschung", "학회·단체": "Fachgesellschaften", "기고": "Gastbeiträge" },
          t: { "기사": "Artikel", "기사(인용)": "Artikel (zitiert)", "기사(언급)": "Artikel (erwähnt)", "단독인터뷰": "Interview", "인물기사": "Porträt", "기고": "Gastbeitrag", "토론": "Gesprächsrunde", "수상기사": "Auszeichnung", "방송": "Rundfunk" } },
    es: { s: { "정책활동": "Política", "학술연구": "Investigación", "학회·단체": "Sociedades", "기고": "Columnas" }, h: ["Fecha", "Actividad", "Medio", "Tipo", "Título"], all: "Todo", n: "",
          a: { "정책활동": "Política", "학술연구": "Investigación", "학회·단체": "Sociedades", "기고": "Columnas" },
          t: { "기사": "Artículo", "기사(인용)": "Artículo (cita)", "기사(언급)": "Artículo (mención)", "단독인터뷰": "Entrevista", "인물기사": "Perfil", "기고": "Columna", "토론": "Mesa redonda", "수상기사": "Premio", "방송": "Televisión" } },
    ru: { s: { "정책활동": "Политика", "학술연구": "Исследования", "학회·단체": "Общества", "기고": "Колонки" }, h: ["Дата", "Деятельность", "СМИ", "Тип", "Заголовок"], all: "Все", n: "",
          a: { "정책활동": "Политика", "학술연구": "Исследования", "학회·단체": "Общества", "기고": "Колонки" },
          t: { "기사": "Статья", "기사(인용)": "Статья (цитата)", "기사(언급)": "Статья (упоминание)", "단독인터뷰": "Интервью", "인물기사": "Очерк", "기고": "Авторская колонка", "토론": "Круглый стол", "수상기사": "Награда", "방송": "ТВ" } }
  };
  function fmt(d) { return d.length === 8 ? d.slice(0, 4) + "-" + d.slice(4, 6) + "-" + d.slice(6) : d.length === 6 ? d.slice(0, 4) + "-" + d.slice(4) : d; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  document.querySelectorAll(".mk-press").forEach(function (box) {
    var lang = box.getAttribute("data-lang") || "en", T = L[lang] || L.en;
    fetch(box.getAttribute("data-src"), { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (d) {
      var items = d.items, cur = null, pager = null;
      var bar = el("div", "mk-press-f"), count = el("span", "mk-press-n");
      var acts = [null].concat(Object.keys(T.a).filter(function (a) { return items.some(function (i) { return i.a === a; }); }));
      var table = el("table", "mk-press-t"), thead = el("thead"), tr = el("tr"), tbody = el("tbody");
      T.h.forEach(function (h) { tr.appendChild(el("th", null, h)); });
      thead.appendChild(tr); table.appendChild(thead); table.appendChild(tbody);
      function draw() {
        tbody.textContent = "";
        var shown = items.filter(function (i) { return !cur || i.a === cur; });
        shown.forEach(function (i) {
          var r = el("tr");
          r.appendChild(el("td", "d", fmt(i.d)));
          r.appendChild(el("td", "a", (T.s && T.s[i.a]) || T.a[i.a] || i.a));
          r.appendChild(el("td", "o", i.o));
          r.appendChild(el("td", "y", T.t[i.t] || i.t));
          var c = el("td", "h"), a = el("a", null, i.h); a.href = i.u; a.target = "_blank"; a.rel = "noopener";
          c.appendChild(a); if (i.s) c.appendChild(el("div", "s", i.s)); r.appendChild(c); tbody.appendChild(r);
        });
        count.textContent = shown.length.toLocaleString("en-US") + (T.n ? T.n : "");
        if (pager) pager.reset();
        bar.querySelectorAll("button").forEach(function (b, k) { b.setAttribute("aria-pressed", acts[k] === cur ? "true" : "false"); });
      }
      acts.forEach(function (a) {
        var b = el("button", null, a ? T.a[a] : T.all); b.type = "button";
        b.addEventListener("click", function () { cur = a; draw(); var dd = box.closest("details"); if (dd) dd.open = true; });
        bar.appendChild(b);
      });
      bar.appendChild(count);
      // 버튼은 접기(목록 펼치기) 바깥 위에 둔다. 버튼을 누르면 목록이 펼쳐진다.
      var det = box.closest("details");
      if (det) det.parentNode.insertBefore(bar, det); else box.appendChild(bar);
      var wrap = el("div", "mk-press-w"); wrap.appendChild(table); box.appendChild(wrap);
      pager = window.mkPager ? window.mkPager(tbody, wrap, lang) : null;  // 10/20/50/100개씩 보기, 기본은 PC 100, 휴대폰 20
      draw();
    }).catch(function () { box.style.display = "none"; });
  });
})();
