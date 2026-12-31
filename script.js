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
  if (button) {
    button.addEventListener("click", function () {
      var original = button.textContent;
      function avisar(texto) {
        button.textContent = texto;
        setTimeout(function () { button.textContent = original; }, 2600);
      }
      // Sem clipboard (ou com erro), avisa em vez de ficar mudo:
      // o e-mail continua visível para copiar na mão.
      if (!navigator.clipboard) { avisar("Copie o e-mail acima"); return; }
      navigator.clipboard.writeText("valdandaconceicao@gmail.com")
        .then(function () { avisar("Copiado ✓"); })
        .catch(function () { avisar("Não copiou: copie o e-mail acima"); });
    });
  }

  // === 5. VÍDEOS DOS APLICATIVOS (refeito do zero, 26/12/2026) ===
  // Regra do Valdan: nada toca sozinho. A pessoa clica no play
  // e assiste com som, no ritmo normal. As setas e as bolinhas
  // embaixo trocam o vídeo (pausado, mostrando a capa), e o
  // contador mostra a posição: 1 / 17, 2 / 17...
  // Só o vídeo da vez baixa: os outros esperam na capa
  // (data-src vira src quando a pessoa chega neles).
  document.querySelectorAll("[data-carrossel]").forEach(function (raiz) {
    var videos = Array.prototype.slice.call(raiz.querySelectorAll(".carrossel-video"));
    var legenda = raiz.querySelector(".carrossel-legenda");
    var contador = raiz.querySelector(".carrossel-contador");
    var pontos = Array.prototype.slice.call(raiz.querySelectorAll(".carrossel-ponto"));
    var tela = raiz.querySelector(".carrossel-tela");
    if (!videos.length) return;
    var atual = 0;

    // Capa-prévia por cima do vídeo (27/12/2026): sem ela, o
    // navegador troca o poster pelo quadro 0 preto ao carregar
    // e parece bug. A capa (quadro real do programa) fica até
    // a pessoa clicar no play; aí o vídeo carrega e toca com som.
    var capa = document.createElement("button");
    capa.type = "button";
    capa.className = "carrossel-capa";
    capa.innerHTML = '<img alt="" decoding="async"><span class="carrossel-capa-play" aria-hidden="true">&#9654;</span>';
    if (tela) tela.appendChild(capa);
    var capaImg = capa.querySelector("img");
    // Aviso de estado do vídeo (30/12/2026): carregando e erro
    // aparecem escritos, em vez de tela preta ou capa eterna.
    var aviso = document.createElement("p");
    aviso.className = "carrossel-aviso";
    aviso.setAttribute("role", "status");
    aviso.hidden = true;
    if (tela) tela.appendChild(aviso);
    function mostrarAviso(texto) { aviso.textContent = texto; aviso.hidden = !texto; }
    capa.addEventListener("click", function () {
      var video = videos[atual];
      preparar(video);
      video.dataset.iniciado = "1";
      capa.hidden = true;
      mostrarAviso("Carregando o vídeo…");
      var promessa = video.play();
      if (promessa && promessa.catch) promessa.catch(function () {
        if (video !== videos[atual]) return;
        capa.hidden = false;
        delete video.dataset.iniciado;
        mostrarAviso("Não foi possível tocar agora. Toque no play para tentar de novo.");
      });
    });

    function preparar(video) {
      // Carrega só o vídeo escolhido; os demais ficam na capa.
      if (!video.getAttribute("src") && video.dataset.src) {
        video.src = video.dataset.src;
        video.preload = "metadata";
        video.load();
      } else if (video.error) {
        // Se a conexão voltou, o botão permite tentar o carregamento outra vez.
        video.load();
      }
    }
    function ajustarPalco(video) {
      // Palco na proporção real do vídeo: sem tarja, sem amassar.
      function aplicar() {
        if (tela && video.videoWidth) tela.style.setProperty("--ar", (video.videoWidth / video.videoHeight).toFixed(4));
      }
      if (video.videoWidth) aplicar();
      else video.addEventListener("loadedmetadata", aplicar, { once: true });
    }
    function mostrar(indice) {
      atual = (indice + videos.length) % videos.length;
      videos.forEach(function (v, i) {
        v.classList.toggle("ativo", i === atual);
        if (i !== atual) v.pause();
      });
      pontos.forEach(function (ponto, i) {
        ponto.classList.toggle("ativo", i === atual);
        if (i === atual) ponto.setAttribute("aria-current", "true");
        else ponto.removeAttribute("aria-current");
      });
      if (legenda) legenda.textContent = videos[atual].dataset.legenda || "";
      if (contador) contador.textContent = (atual + 1) + " / " + videos.length;
      var gh = raiz.querySelector(".carrossel-github");
      if (gh) { var url = videos[atual].dataset.github; gh.hidden = !url; if (url) gh.href = url; }
      // Não carrega nem toca sozinho: mostra a capa-prévia e
      // quem decide assistir é a pessoa, clicando no play.
      var poster = videos[atual].getAttribute("poster") || videos[atual].dataset.poster || "";
      if (poster) {
        videos[atual].setAttribute("poster", poster);
        if (capaImg) capaImg.src = poster;
      }
      mostrarAviso("");
      capa.setAttribute("aria-label", "Assistir: " + (videos[atual].dataset.legenda || "vídeo"));
      capa.hidden = !!videos[atual].dataset.iniciado;
      ajustarPalco(videos[atual]);
    }
    videos.forEach(function (v, i) {
      // Terminou: avança para a capa do próximo, sem tocar.
      v.addEventListener("ended", function () { delete v.dataset.iniciado; mostrar(i + 1); });
      v.addEventListener("play", function () { v.dataset.iniciado = "1"; if (i === atual) capa.hidden = true; });
      // Tocando de verdade: o aviso de carregando sai.
      v.addEventListener("playing", function () { if (i === atual) mostrarAviso(""); });
      v.addEventListener("waiting", function () { if (i === atual && v.dataset.iniciado) mostrarAviso("Carregando o vídeo…"); });
      // Erro de rede/arquivo: volta a capa e explica, sem travar.
      v.addEventListener("error", function () {
        if (i !== atual) return;
        delete v.dataset.iniciado;
        capa.hidden = false;
        mostrarAviso("Este vídeo não carregou. Confira a conexão e toque no play para tentar de novo.");
      }, true);
    });
    raiz.querySelector("[data-anterior]").addEventListener("click", function () { mostrar(atual - 1); });
    raiz.querySelector("[data-proximo]").addEventListener("click", function () { mostrar(atual + 1); });
    pontos.forEach(function (ponto, i) {
      ponto.addEventListener("click", function () { mostrar(i); });
    });
    mostrar(0);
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
  document.querySelectorAll(".projects:not([data-static-list]), .diplomas:not([data-static-list])").forEach(function (trilho) {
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
  var alvos = document.querySelectorAll(".section:not(.portfolio-projects):not(.portfolio-offer):not(.portfolio-about) > *, .pillar, .project:not(.case-feature):not([data-static-list] .project), .diploma, .cert, .confianca-item");
  alvos.forEach(function (el) { el.classList.add("revelar"); });
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  alvos.forEach(function (el) { obs.observe(el); });
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".pillar, .project:not([data-static-list] .project), .diploma, .cert").forEach(function (el) {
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

/* === WHATSAPP FLUTUANTE SEM DISPUTA (30/12/2026) ===
   1 ação principal por tela: o flutuante só aparece depois
   que o hero sai da tela e some na faixa de contato (onde já
   há botões). Nas páginas de projeto, sem hero, aparece após
   rolar um pouco. Sem este script, ele fica oculto pelo CSS
   e os botões do hero/contato seguem valendo. */
(function () {
  "use strict";
  var flutuante = document.querySelector(".whatsapp-flutuante");
  if (!flutuante) return;
  var hero = document.querySelector(".hero");
  var contato = document.querySelector(".contact");
  var heroVisivel = !!hero, contatoVisivel = false, rolou = false;
  function pintar() {
    var mostrar = hero ? !heroVisivel : rolou;
    flutuante.classList.toggle("visivel", mostrar && !contatoVisivel);
  }
  if ("IntersectionObserver" in window) {
    if (hero) new IntersectionObserver(function (es) { heroVisivel = es[0].isIntersecting; pintar(); }).observe(hero);
    if (contato) new IntersectionObserver(function (es) { contatoVisivel = es[0].isIntersecting; pintar(); }).observe(contato);
  }
  if (!hero) {
    window.addEventListener("scroll", function () { rolou = window.scrollY > 400; pintar(); }, { passive: true });
  }
  pintar();
})();
