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

  // === 5. CARROSSEL DE VÍDEOS DOS APLICATIVOS ===
  // Um vídeo de cada vez, mudo e em loop, trocando sozinho
  // quando o clipe termina (ou nas setas/pontos). Cuidados:
  // - o arquivo só baixa quando a seção chega perto da tela
  //   (data-src vira src na hora certa: página leve);
  // - fora da tela, o vídeo pausa (não gasta bateria/dados);
  // - quem ligou "reduzir movimento" vê só o pôster e troca
  //   manualmente pelas setas, sem tocar sozinho.
  document.querySelectorAll("[data-carrossel]").forEach(function (raiz) {
    var videos = Array.prototype.slice.call(raiz.querySelectorAll(".carrossel-video"));
    var legenda = raiz.querySelector(".carrossel-legenda");
    var pontos = Array.prototype.slice.call(raiz.querySelectorAll(".carrossel-ponto"));
    if (!videos.length) return;
    var atual = 0, naTela = false, somLigado = false;

    function preparar(video) {
      if (!video.src && video.dataset.src) {
        video.src = video.dataset.src;
        video.playbackRate = 1.15; // vitrine um pouco mais rápida (pedido do Valdan)
        // Pula o primeiro quadro preto de abertura: a vitrine
        // já nasce mostrando o aplicativo, não uma tela preta.
        video.addEventListener("loadedmetadata", function () {
          if (video.currentTime < 0.6 && video.duration > 2) video.currentTime = 0.6;
        }, { once: true });
      }
    }
    var tela = raiz.querySelector(".carrossel-tela");
    function ajustarPalco(video) {
      // Palco assume a proporção real do vídeo (16:9 do C-Lembre,
      // 9:16 dos demais): sem tarja preta e sem amassar.
      function aplicar() {
        if (tela && video.videoWidth) tela.style.setProperty("--ar", (video.videoWidth / video.videoHeight).toFixed(4));
      }
      if (video.videoWidth) aplicar();
      else video.addEventListener("loadedmetadata", aplicar, { once: true });
    }
    function mostrar(indice, tocar) {
      atual = (indice + videos.length) % videos.length;
      videos.forEach(function (v, i) {
        v.classList.toggle("ativo", i === atual);
        if (i !== atual) v.pause();
      });
      pontos.forEach(function (p, i) { p.classList.toggle("ativo", i === atual); });
      if (legenda) legenda.textContent = videos[atual].dataset.legenda || "";
      var gh = raiz.querySelector(".carrossel-github");
      if (gh) { var url = videos[atual].dataset.github; gh.hidden = !url; if (url) gh.href = url; }
      videos.forEach(function (v) { v.muted = !somLigado; });
      ajustarPalco(videos[atual]);
      preparar(videos[atual]);
      preparar(videos[(atual + 1) % videos.length]); // próximo já fica pronto
      if (tocar && naTela && !reduceMotion) {
        videos[atual].play().catch(function () { /* navegador barrou: fica o pôster */ });
      }
    }
    videos.forEach(function (v, i) {
      v.addEventListener("ended", function () { mostrar(i + 1, true); });
    });
    raiz.querySelector("[data-anterior]").addEventListener("click", function () { mostrar(atual - 1, true); });
    raiz.querySelector("[data-proximo]").addEventListener("click", function () { mostrar(atual + 1, true); });
    pontos.forEach(function (p, i) {
      p.addEventListener("click", function () { mostrar(i, true); });
    });
    var botaoSom = raiz.querySelector(".carrossel-som");
    if (botaoSom) botaoSom.addEventListener("click", function () {
      somLigado = !somLigado;
      videos.forEach(function (v) { v.muted = !somLigado; });
      botaoSom.textContent = somLigado ? "🔊 Silenciar" : "🔇 Ouvir a narração";
      botaoSom.setAttribute("aria-pressed", somLigado ? "true" : "false");
      if (somLigado) videos[atual].play().catch(function () {});
    });

    mostrar(0, false);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          naTela = entry.isIntersecting;
          if (naTela && !reduceMotion) {
            preparar(videos[atual]);
            videos[atual].play().catch(function () {});
          } else {
            videos[atual].pause();
          }
        });
      }, { threshold: 0.35 }).observe(raiz);
    }
  });
})();

/* === CARROSSEL AUTOMÁTICO DE CARTÕES ===
   Transforma as grades de projetos e de formação em trilhos
   que passam sozinhos a cada 4 segundos, com setas, pontinhos
   e barra de progresso. Pausa quando o mouse está em cima,
   quando a pessoa toca/arrasta, quando sai da tela e para
   quem prefere menos movimento (acessibilidade). */
(function () {
  "use strict";
  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".projects, .diplomas").forEach(function (trilho) {
    var cartoes = Array.prototype.slice.call(trilho.children);
    if (cartoes.length < 2) return;
    trilho.classList.add("trilho");
    var wrap = document.createElement("div");
    wrap.className = "trilho-wrap";
    trilho.parentNode.insertBefore(wrap, trilho);
    wrap.appendChild(trilho);

    var controles = document.createElement("div");
    controles.className = "trilho-controles";
    controles.innerHTML =
      '<button type="button" class="trilho-seta" data-dir="-1" aria-label="Anterior">‹</button>' +
      '<div class="trilho-pontos"></div>' +
      '<button type="button" class="trilho-seta" data-dir="1" aria-label="Próximo">›</button>';
    wrap.appendChild(controles);
    var progresso = document.createElement("div");
    progresso.className = "trilho-progresso";
    progresso.innerHTML = '<div class="trilho-progresso-barra"></div>';
    wrap.appendChild(progresso);
    var barra = progresso.firstChild;
    var caixaPontos = controles.querySelector(".trilho-pontos");
    var pontos = cartoes.map(function (_, i) {
      var p = document.createElement("button");
      p.type = "button"; p.className = "trilho-ponto";
      p.setAttribute("aria-label", "Ir para o item " + (i + 1));
      p.addEventListener("click", function () { ir(i, true); });
      caixaPontos.appendChild(p);
      return p;
    });

    var atual = 0, ultimo = 0, rolandoAuto = false, timer = null, inicio = 0, pausado = false, naTela = false;
    var DURACAO = 4000;

    function posicao(c) {
      /* Posição real do cartão dentro do trilho, medida na tela
         (offsetLeft engana quando há seção com respiro). */
      return c.getBoundingClientRect().left - trilho.getBoundingClientRect().left + trilho.scrollLeft;
    }
    function centro(i) {
      var c = cartoes[i];
      return posicao(c) - (trilho.clientWidth - c.clientWidth) / 2;
    }
    function pintar() {
      cartoes.forEach(function (c, i) { c.classList.toggle("ativo", i === atual); });
      pontos.forEach(function (p, i) { p.classList.toggle("ativo", i === atual); });
    }
    function ir(i, manual) {
      atual = (i + cartoes.length) % cartoes.length;
      var voltaLoop = Math.abs(atual - ultimo) > 1;
      rolandoAuto = true;
      trilho.scrollTo({ left: centro(atual), behavior: (reduzMovimento || voltaLoop) ? "auto" : "smooth" });
      ultimo = atual;
      setTimeout(function () { rolandoAuto = false; pintar(); }, voltaLoop ? 60 : 650);
      pintar();
      if (manual) reiniciar();
    }
    function passo(agora) {
      if (!pausado && naTela && !reduzMovimento) {
        var pct = Math.min(100, ((agora - inicio) / DURACAO) * 100);
        barra.style.width = pct + "%";
        if (pct >= 100) { ir(atual + 1, false); inicio = agora; }
      }
      timer = requestAnimationFrame(passo);
    }
    function reiniciar() { inicio = performance.now(); barra.style.width = "0"; }
    controles.querySelectorAll(".trilho-seta").forEach(function (s) {
      s.addEventListener("click", function () { ir(atual + Number(s.dataset.dir), true); });
    });
    /* Setas laterais, no meio da altura dos cartões. */
    [-1, 1].forEach(function (dir) {
      var s = document.createElement("button");
      s.type = "button";
      s.className = "trilho-seta-lateral " + (dir < 0 ? "esquerda" : "direita");
      s.textContent = dir < 0 ? "‹" : "›";
      s.setAttribute("aria-label", dir < 0 ? "Anterior" : "Próximo");
      s.addEventListener("click", function () { ir(atual + dir, true); });
      wrap.appendChild(s);
    });
    ["mouseenter", "touchstart", "focusin"].forEach(function (ev) {
      wrap.addEventListener(ev, function () { pausado = true; }, { passive: true });
    });
    ["mouseleave", "touchend", "focusout"].forEach(function (ev) {
      wrap.addEventListener(ev, function () { pausado = false; reiniciar(); }, { passive: true });
    });
    /* O destaque acompanha o cartão que está no centro AGORA,
       quadro a quadro — nunca fica um cartão apagado no meio. */
    trilho.addEventListener("scroll", function () {
      if (rolandoAuto) return;
      var meio = trilho.scrollLeft + trilho.clientWidth / 2, melhor = 0, dist = 1e9;
      cartoes.forEach(function (c, i) {
        var d = Math.abs(posicao(c) + c.clientWidth / 2 - meio);
        if (d < dist) { dist = d; melhor = i; }
      });
      if (melhor !== atual) { atual = melhor; pintar(); }
    }, { passive: true });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        naTela = es[0].isIntersecting;
        if (naTela) reiniciar();
      }, { threshold: 0.3 }).observe(wrap);
    } else { naTela = true; }
    pintar(); reiniciar();
    requestAnimationFrame(function () { trilho.scrollLeft = centro(0); pintar(); });
    timer = requestAnimationFrame(passo);
  });
})();

/* Movimento quase 3D (26/12/2026): seções/cartões surgem
   subindo e endireitando ao entrar na tela; cartões inclinam
   de leve com o mouse no desktop. Desligado p/ reduced-motion. */
(function () {
  "use strict";
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduz || !("IntersectionObserver" in window)) return;
  var alvos = document.querySelectorAll(".section > *, .pillar, .project, .diploma, .cert, .confianca-item");
  alvos.forEach(function (el) { el.classList.add("revelar"); });
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  alvos.forEach(function (el) { obs.observe(el); });
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".pillar, .project, .diploma, .cert").forEach(function (el) {
      el.classList.add("inclinar");
      el.addEventListener("mousemove", function (ev) {
        var r = el.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width - 0.5;
        var y = (ev.clientY - r.top) / r.height - 0.5;
        el.style.transform = "perspective(900px) rotateY(" + (x * 5) + "deg) rotateX(" + (-y * 5) + "deg) translateY(-3px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }
})();
