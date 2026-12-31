# Ajuste de ritmo e seção Sobre

- RF-01: corrigir espaço residual da seção Sobre em desktop, texto com 64% da largura disponível e retrato 36%, sem alterar a imagem; tablet e celular empilhados e retrato centralizado.
- RF-02: efeito translúcido apenas na barra superior, com opacidade de 86%, desfoque discreto de 12px e fundo sólido de fallback. Preservar marca, botões e foco.
- RF-03: movimento sutil em cada título de seção ao entrar no viewport e no retrato, uma única vez. Movimento de 8px em 240ms, sem esconder nada, sem alterar o layout, sem atrasar cliques e sem animação com preferência de movimento reduzido ou sem JS.
- RF-04: preservar textos, ordem dos projetos, 18 demonstrações, 8 projetos, 5 serviços, contatos, preços, URLs, metadata, canonical, sitemap e robots. Sem biblioteca, tracker ou arquivo de imagem adicional.

## Evidência de aceitação local
- PASS: Sobre em 1147 px: largura de texto 440,3 → 651,6 px; retrato de 230 → 366,5 px; margem direita residual 393,7 → 28 px. Proporção de retrato 0,8 preservada em 1440/1147/768/390. Imagem original inalterada. Em 390, imagem de 300 px centralizada x45.
- PASS: header com fundo translúcido e desfoque durante rolagem; nenhum efeito em outros elementos de conteúdo. Contraste calculado mesmo para o pior fundo preto atrás da barra: navegação 6,79:1, nome cobre 4,94:1, botão 9,75:1 (branco/petróleo).
- PASS: 13 páginas × 7 viewports = 91 HTTP200 sem overflow; 35 jornadas dos serviços com destino de orçamento conferido, sem enviar mensagens; 18 itens de carrossel por viewport; foco de teclado, âncoras e idiomas.
- PASS: movimento em Chromium nas larguras 390, 768, 1147, 1440: disparou uma vez no título, encerrou com transform none; opacidade do título e CTA sempre 1. 13/13 páginas em cada modo sem JavaScript e com preferência de movimento reduzido: títulos legíveis, efeito desativado. Âncora Sobre a 390 px: cabeçalho termina y61, seção y84, título y115. 
- PASS: 14 testes Python; sintaxe JS e diff sem whitespace inválido. Capturas reais de antes/depois conferidas em desktop, tablet e celular. Não é certificação integral WCAG ou de performance em aparelhos físicos.
