// Table pager: 10 / 20 / 50 / 100 rows per page. Default 100 on PC, 20 on phones (2026-12-06). Used by the media press table and the blog listings.
(function () {
  var LBL = { ko: "개씩 보기", en: "per page", ja: "件ずつ表示", fr: "par page", de: "pro Seite", es: "por página", ru: "на странице" };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  // tbody: table body whose <tr> children are paged. mount: element after which the controls are placed.
  window.mkPager = function (tbody, mount, lang, start) {
    var size = start || (window.matchMedia("(max-width: 767.98px)").matches ? 20 : 100), page = 0;
    var ui = el("div", "mk-pager");
    var sel = el("select"); sel.setAttribute("aria-label", LBL[lang] || LBL.en);
    [10, 20, 50, 100].forEach(function (n) { var o = el("option", null, String(n)); o.value = n; sel.appendChild(o); });
    var lab = el("label", "mk-pager-size"); lab.appendChild(sel); lab.appendChild(el("span", null, " " + (LBL[lang] || LBL.en)));
    var prev = el("button", null, "‹"), next = el("button", null, "›"), info = el("span", "mk-pager-info");
    prev.type = next.type = "button"; prev.setAttribute("aria-label", "previous"); next.setAttribute("aria-label", "next");
    var nav = el("span", "mk-pager-nav"); nav.appendChild(prev); nav.appendChild(info); nav.appendChild(next);
    sel.value = String(size);
    ui.appendChild(lab); ui.appendChild(nav);
    mount.parentNode.insertBefore(ui, mount.nextSibling);

    function apply() {
      var rows = Array.prototype.filter.call(tbody.children, function (r) { return r.tagName === "TR"; });
      var pages = Math.max(1, Math.ceil(rows.length / size));
      if (page >= pages) page = pages - 1;
      rows.forEach(function (r, i) { r.style.display = (i >= page * size && i < (page + 1) * size) ? "" : "none"; });
      info.textContent = (page + 1) + " / " + pages;
      prev.disabled = page === 0; next.disabled = page >= pages - 1;
      ui.style.display = rows.length > 10 ? "" : "none";
    }
    sel.addEventListener("change", function () { size = +sel.value; page = 0; apply(); });
    prev.addEventListener("click", function () { if (page > 0) { page--; apply(); } });
    next.addEventListener("click", function () { page++; apply(); });
    return { reset: function () { page = 0; apply(); }, apply: apply };
  };

  // Blog: Quarto listing tables (list.js adds/removes rows when filtering), paged the same way.
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".quarto-listing-table").forEach(function (tbl) {
      var tbody = tbl.querySelector("tbody"); if (!tbody) return;
      var lang = (document.documentElement.lang || "en").slice(0, 2);
      var p = window.mkPager(tbody, tbl, lang);
      p.apply();
      new MutationObserver(function () { p.reset(); }).observe(tbody, { childList: true });
    });
  });
})();
