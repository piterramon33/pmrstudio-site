// 404 page: shows the texts in the visitor's language (same choice as the main site).
(function () {
  "use strict";
  var T = {
    es: {
      doc: "Página no encontrada | PMR Studio",
      title: "Esta página no existe",
      text: "Puede que el enlace sea viejo o esté mal escrito. El resto del sitio está acá nomás.",
      home: "Volver al inicio",
      cases: "Ver casos reales",
      wa: "Escribir por WhatsApp"
    },
    it: {
      doc: "Pagina non trovata | PMR Studio",
      title: "Questa pagina non esiste",
      text: "Il link potrebbe essere vecchio o scritto male. Il resto del sito è qui.",
      home: "Torna alla home",
      cases: "Vedi casi reali",
      wa: "Scrivi su WhatsApp"
    },
    pt: {
      doc: "Página não encontrada | PMR Studio",
      title: "Esta página não existe",
      text: "O link pode ser antigo ou ter sido digitado errado. O resto do site está aqui.",
      home: "Voltar ao início",
      cases: "Ver casos reais",
      wa: "Falar pelo WhatsApp"
    }
  };

  var lang = "en";
  try {
    var stored = (localStorage.getItem("pmr_lang") || "").toLowerCase();
    if (stored === "en" || T[stored]) {
      lang = stored;
    } else {
      var prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
      for (var i = 0; i < prefs.length; i++) {
        var two = String(prefs[i] || "").toLowerCase().slice(0, 2);
        if (two === "en" || T[two]) { lang = two; break; }
      }
    }
  } catch (_) {}

  var d = T[lang];
  if (!d) return; // English is already in the HTML

  document.documentElement.lang = lang;
  document.title = d.doc;
  var els = document.querySelectorAll("[data-t]");
  for (var j = 0; j < els.length; j++) {
    var k = els[j].getAttribute("data-t");
    if (d[k]) els[j].textContent = d[k];
  }
})();
