# Revisão visual editorial do portfólio (31/12/2026)

**Objetivo:** reduzir o aspecto de template/slides, valorizar trabalho demonstrado e facilitar a contratação sem alterar a identidade já aprovada.

**Evidência anterior:** revisão visual da home e de concorrentes reais em desktop. Agência Tenorio: títulos naturais, texto à esquerda, divisórias e CTA claro. Impulso Studio: prova própria junto à abertura (não reproduzir gradientes). Valério Analytics: prova e conteúdo específicos em vez de frases genéricas. GravityTech: exemplo de excesso de cards repetidos que não adotaremos. Fontes observadas: https://agenciatenorio.com.br/criacao-de-sites, https://impulsostudio.com.br/, https://valerio-analytics.com.br/excel, https://www.gravitytech.com.br/. Usar princípios, não copiar identidade ou texto.

- RF-01: retirar numeração decorativa e cabeçalhos repetidos em todas as páginas. Preservar valores, quantidades, cronologia, contador de vídeo e etapas funcionais.
- RF-02: preservar fundo marfim, logo, petróleo/cobre, abertura centralizada e evitar foto humana grande. Reduzir altura do hero e mostrar prova autêntica na primeira dobra desktop.
- RF-03: oferecer um case horizontal de destaque e exemplos com composições distintas, sem alturas forçadas, etiquetas decorativas ou slides de apresentação; usar recortes WebP dos vídeos próprios publicados, sem gerar interface fictícia.
- RF-04: serviços em linhas com divisórias e ações específicas; navegação, contato, FAQ e links legíveis em 360px e desktop. CTA com 48px, foco visível e movimento reduzido.
- RF-05: aplicar linguagem visual consistente às 13 páginas, preservar conteúdo, 18 vídeos do acervo, 8 projetos, idiomas, links LinkedIn, SEO, preços, propriedade Google e sitemap.
- RF-06: manter HTML/CSS/JS sem dependência ou tracker novo; recortes sem dados pessoais, credenciais ou conteúdo de terceiro em destaque.

**Fora de escopo:** novo logo, animação 3D/áudio, anúncios, novo serviço, promoção, dados de clientes, alteração de preços, reedição dos vídeos originais ou do PDF, promessa de ranking ou conversão.

**Aceitação:** numeração decorativa zero (marcadores 01–05 e cabeçalhos tipo 01/PORTFÓLIO); 13 páginas × 2 larguras sem overflow e erros; cabeçalho marca visível/mobile, links foco visível e CTA ≥48px; prova de interface desktop acima da dobra; projetos/links e navegação preservados; testes estáticos/red-green e screenshots antes/depois.


## Gate de revisão visual e regressão

| Critério | Status | Evidência |
|---|---|---|
| Numeração editorial, títulos repetidos | PASS | Removidos 4 rótulos 01/02/03/04 e 5 ordinais das ofertas; removidos eyebrows redundantes de todas as páginas. Contadores e valores são preservados. |
| Identidade e composição | PASS | Cabeçalho sólido, marca legível em celular, hierarquia 60px desktop/36–42 mobile, CTA retangular, um case horizontal, dois exemplos distintos, oferta em linhas. |
| Prova mais cedo | PASS | Chromium em 1440px: hero 601→396px, início da prova 898→630px. Em 390px: hero 778→464px, início da prova 1144→710px. |
| Prova visual honesta | PASS | Recortes silenciosos de vídeos existentes: C-Lembre (48 s, configurações sem dados pessoais), Extrator SIGA (25 s, dados fictícios identificados) e estudo de cardápio (8 s, conteúdo ilustrativo, sem vínculo comercial). Total WebP: 73.428 bytes. Não são novos resultados medidos. |
| TDD | PASS | Red: 3 falhas do novo teste; Green: 8 testes agregados OK, incluindo links, schema, títulos, sitemap e mídia. |
| QA responsivo | PASS | Chromium: 13 páginas × 360/1440 = 26, mais 3 páginas em 390, total 29 HTTP 200; um H1, sem overflow horizontal ou erros JS. |
| Interações/teclado | PASS | 360/390/1440: foco visível via Tab real, CTA ≥48px, projetos 3+5, cinco links, carrossel 1→2→1→18→1, pôster sob demanda, teste de texto longo, PT/EN/ES, URL WhatsApp conferida sem envio. |
| Dados, SEO e segurança | PASS | Schema e metadados idênticos; URLs de hyperlinks e valores monetários preservados; nenhum novo rastreamento, dependência, anúncio ou contato externo. |
| Métricas de campo & WCAG integral | NÃO MEDIDO | Evidência visual e testes locais não certificam tráfego, conversões, desempenho de campo ou conformidade WCAG completa. |

Screenshots foram comparados antes/depois usando o mesmo viewport e navegador. A revisão de capturas valida a hierarquia e legibilidade, não uma promessa de conversão.
