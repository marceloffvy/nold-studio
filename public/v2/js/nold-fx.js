/* Nold · efeito dos títulos: o mesmo acabamento do logo (as letras derretem um pouco nas junções, a borda esfumaça
   e um brilho leve em volta). Vale para todo título grande em Hebrinks (36 px ou mais).
   O filtro é proporcional ao tamanho da letra: um por faixa de tamanho, criado na hora.
   Uso fora do portal: incluir este arquivo; para forçar num elemento, data-fx; para tirar, data-fx="nao". */
(function () {
  var NS = "http://www.w3.org/2000/svg", defs = null, feitos = {};
  var P = { derrete: .012, limiar: .42, borda: .005, brilho: .04, forca: .34, min: 36 };

  function base() {
    if (defs) return defs;
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true"); svg.setAttribute("width", "0"); svg.setAttribute("height", "0");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    defs = document.createElementNS(NS, "defs"); svg.appendChild(defs); document.body.appendChild(svg);
    return defs;
  }

  function filtro(tam) {
    var k = Math.round(tam / 4) * 4, id = "nold-fx-" + k;
    if (feitos[id]) return id;
    var d = (P.derrete * k).toFixed(2), b = (P.borda * k).toFixed(2), g = (P.brilho * k).toFixed(2);
    var w = .14, slope = (1 / w).toFixed(2), inter = (-(P.limiar - w / 2) / w).toFixed(3);
    var f = document.createElementNS(NS, "filter");
    f.setAttribute("id", id); f.setAttribute("x", "-15%"); f.setAttribute("y", "-35%"); f.setAttribute("width", "130%"); f.setAttribute("height", "170%");
    f.setAttribute("color-interpolation-filters", "sRGB");
    f.innerHTML =
      '<feGaussianBlur in="SourceGraphic" stdDeviation="' + d + '" result="b"/>' +
      '<feComponentTransfer in="b" result="m"><feFuncA type="linear" slope="' + slope + '" intercept="' + inter + '"/></feComponentTransfer>' +
      '<feGaussianBlur in="m" stdDeviation="' + b + '" result="s"/>' +
      '<feGaussianBlur in="m" stdDeviation="' + g + '" result="g"/>' +
      '<feComponentTransfer in="g" result="g2"><feFuncA type="linear" slope="' + P.forca + '"/></feComponentTransfer>' +
      '<feMerge><feMergeNode in="g2"/><feMergeNode in="s"/></feMerge>';
    base().appendChild(f); feitos[id] = 1;
    return id;
  }

  function temTexto(el) {
    for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) return true;
    return false;
  }

  function aplica(raiz) {
    var todos = (raiz || document.body).querySelectorAll("h1,h2,h3,p,span,b,em,div,a,figcaption,li,[data-fx]");
    for (var i = 0; i < todos.length; i++) {
      var el = todos[i];
      if (el.dataset.fx === "nao" || el.closest("[data-fx='nao'],svg,button,input,textarea,select")) continue;
      var cs = getComputedStyle(el), tam = parseFloat(cs.fontSize);
      var titulo = el.hasAttribute("data-fx") || (/hebrinks/i.test(cs.fontFamily) && tam >= P.min && temTexto(el));
      if (!titulo) continue;
      var pai = el.parentElement && el.parentElement.closest("[data-fx-on]");
      if (pai) continue;                       // o filtro do título já cobre o itálico de dentro
      el.style.filter = "url(#" + filtro(tam) + ")"; el.setAttribute("data-fx-on", "");
    }
  }

  function refaz() {
    document.querySelectorAll("[data-fx-on]").forEach(function (el) { el.style.filter = ""; el.removeAttribute("data-fx-on"); });
    aplica();
  }

  var t;
  function depois() { clearTimeout(t); t = setTimeout(refaz, 180); }
  window.NoldFx = { aplica: aplica, refaz: refaz };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { aplica(); }); });
  else (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { aplica(); });
  window.addEventListener("resize", depois);
  document.addEventListener("input", depois);
})();
