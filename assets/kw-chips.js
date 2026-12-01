// Research interest keywords with counts (data/interest_keywords.json, refreshed daily).
(function () {
  var T = {
    "정신건강": ["Mental Health", "メンタルヘルス", "Santé mentale", "Psychische Gesundheit", "Salud mental", "Психическое здоровье"],
    "사회역학·지역보건": ["Social Epidemiology and Community Health", "社会疫学と地域保健", "Épidémiologie sociale et santé communautaire", "Sozialepidemiologie und kommunale Gesundheit", "Epidemiología social y salud comunitaria", "Социальная эпидемиология и общественное здоровье"],
    "보건의료체계·정책": ["Health Systems and Policy", "保健医療制度と政策", "Systèmes et politiques de santé", "Gesundheitssysteme und -politik", "Sistemas y políticas de salud", "Системы и политика здравоохранения"],
    "양적 연구방법": ["Quantitative Methods", "量的研究方法", "Méthodes quantitatives", "Quantitative Methoden", "Métodos cuantitativos", "Количественные методы"],
    "감염병·재난·위기": ["Infectious Disease, Disaster and Crisis", "感染症・災害・危機", "Maladies infectieuses, catastrophes et crises", "Infektionskrankheiten, Katastrophen und Krisen", "Enfermedades infecciosas, desastres y crisis", "Инфекционные болезни, катастрофы и кризисы"],
    "보건의료인력": ["Health Workforce", "保健医療人材", "Personnels de santé", "Gesundheitspersonal", "Recursos humanos en salud", "Кадры здравоохранения"],
    "의료서비스공급": ["Health Service Delivery", "医療サービス提供", "Offre de soins", "Gesundheitsversorgung", "Prestación de servicios de salud", "Оказание медицинской помощи"],
    "개론·비교제도": ["Comparative Health Systems", "比較保健医療制度", "Systèmes de santé comparés", "Vergleichende Gesundheitssysteme", "Sistemas de salud comparados", "Сравнительные системы здравоохранения"],
    "방법론": ["Research Methodology", "研究方法論", "Méthodologie de recherche", "Forschungsmethodik", "Metodología de investigación", "Методология исследований"],
    "재정·보험·지속가능성": ["Health Financing, Insurance and Sustainability", "財政・保険・持続可能性", "Financement, assurance et durabilité", "Finanzierung, Versicherung und Nachhaltigkeit", "Financiación, seguros y sostenibilidad", "Финансирование, страхование и устойчивость"],
    "산업보건·직업의학": ["Occupational Health and Medicine", "産業保健と産業医学", "Santé et médecine du travail", "Arbeitsschutz und Arbeitsmedizin", "Salud y medicina del trabajo", "Гигиена и медицина труда"],
    "도시보건·건강도시": ["Urban Health and Healthy Cities", "都市保健と健康都市", "Santé urbaine et villes-santé", "Urbane Gesundheit und Gesunde Städte", "Salud urbana y ciudades saludables", "Городское здоровье и здоровые города"],
    "환경보건": ["Environmental Health", "環境保健", "Santé environnementale", "Umweltgesundheit", "Salud ambiental", "Гигиена окружающей среды"],
    "복지국가·사회정책": ["Welfare State and Social Policy", "福祉国家と社会政策", "État-providence et politiques sociales", "Wohlfahrtsstaat und Sozialpolitik", "Estado de bienestar y política social", "Государство всеобщего благосостояния и социальная политика"]
  };
  var IDX = { en: 0, ja: 1, fr: 2, de: 3, es: 4, ru: 5 };
  document.querySelectorAll(".mk-kw").forEach(function (box) {
    var lang = box.getAttribute("data-lang") || "en";
    fetch(box.getAttribute("data-src"), { cache: "no-cache" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        d.items.forEach(function (it) {
          var name = lang === "ko" ? it.ko : (T[it.ko] || [])[IDX[lang]];
          if (!name) return;  // no translation yet: skip rather than show Korean
          var s = document.createElement("span");
          s.className = "mk-kw-i";
          s.appendChild(document.createTextNode(name + " "));
          var n = document.createElement("span");
          n.className = "n";
          n.textContent = it.n.toLocaleString("en-US");
          s.appendChild(n);
          box.appendChild(s);
        });
      })
      .catch(function () { box.style.display = "none"; });
  });
})();
