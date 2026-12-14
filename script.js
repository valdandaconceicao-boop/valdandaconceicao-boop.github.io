// Pequenos toques: revelação ao rolar, ano atual e copiar e-mail.
(function () {
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  var alvos = document.querySelectorAll(".secao-cabeca, .cargo, .projeto, .pilares li, .formacao-lista li");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visivel");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    alvos.forEach(function (el) { el.classList.add("revelar"); obs.observe(el); });
  }

  var botao = document.getElementById("copiar-email");
  if (botao && navigator.clipboard) {
    botao.addEventListener("click", function () {
      navigator.clipboard.writeText("valdandaconceicao@gmail.com").then(function () {
        var original = botao.textContent;
        botao.textContent = "Copiado ✓";
        setTimeout(function () { botao.textContent = original; }, 2200);
      });
    });
  }
})();
