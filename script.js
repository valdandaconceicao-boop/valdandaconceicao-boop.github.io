// ============================================================
// script.js — Os movimentos pequenos do site pessoal do Valdan
// ============================================================
// O que este arquivo faz:
//   Três coisas simples: (1) mostra o ano atual no rodapé,
//   (2) revela as seções suavemente conforme a pessoa rola a
//   página e (3) faz o botão "Copiar e-mail" funcionar.
//
// O que ele recebe e o que entrega:
//   Recebe: a página já montada pelo navegador (o HTML pronto).
//   Entrega: só efeitos visuais. Nenhum dado sai do navegador,
//   nada é enviado para servidor nenhum.
//
// Como testar:
//   Abrir o site, rolar a página devagar (as seções devem
//   aparecer com um movimento suave), conferir o ano no rodapé
//   e clicar em "Copiar e-mail" (o botão muda para "Copiado ✓").
//
// Regra da casa: comentário em português simples, explicando
// o porquê (skill codigo-comentado-valdan).
// ============================================================

(function () {
  // === 1. AVISAR O CSS QUE O JAVASCRIPT ESTÁ ATIVO ===
  // A classe "js" no <html> liga os efeitos que dependem de JS
  // (como a revelação ao rolar). Sem JS, o site continua
  // completo e legível — o efeito é enfeite, nunca requisito.
  document.documentElement.classList.add("js");

  // === 2. ANO ATUAL NO RODAPÉ ===
  // Pega o ano de hoje e escreve no rodapé, para o "© 2026"
  // nunca ficar velho quando o ano virar.
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // === 3. REVELAR AS SEÇÕES AO ROLAR ===
  // Cada bloco com a classe "reveal" começa escondido e aparece
  // quando entra na tela. IntersectionObserver é o "vigia" do
  // navegador: ele avisa quando um elemento aparece na tela,
  // sem precisar ficar conferindo a rolagem na mão.
  //
  // Respeito a quem prefere menos movimento: se a pessoa ligou
  // "reduzir movimento" no aparelho (prefers-reduced-motion),
  // tudo aparece direto, sem animação.
  var targets = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (el) { observer.observe(el); });
    // Rede de segurança: se algo falhar, depois de 2,5 segundos
    // tudo aparece de qualquer jeito. Conteúdo escondido para
    // sempre seria pior do que perder o efeito.
    setTimeout(function () {
      targets.forEach(function (el) { el.classList.add("visible"); });
    }, 2500);
  } else {
    targets.forEach(function (el) { el.classList.add("visible"); });
  }

  // === 4. BOTÃO "COPIAR E-MAIL" ===
  // Copia o e-mail para a área de transferência (clipboard =
  // a memória de "copiar e colar" do aparelho) e mostra
  // "Copiado ✓" por 2,2 segundos, para a pessoa saber que deu
  // certo. Se o navegador não tiver clipboard, o botão
  // simplesmente não faz nada — o e-mail continua visível
  // e clicável do mesmo jeito.
  var button = document.getElementById("copy-email");
  if (button && navigator.clipboard) {
    button.addEventListener("click", function () {
      navigator.clipboard.writeText("valdandaconceicao@gmail.com").then(function () {
        var original = button.textContent;
        button.textContent = "Copiado ✓";
        setTimeout(function () { button.textContent = original; }, 2200);
      });
    });
  }
})();
