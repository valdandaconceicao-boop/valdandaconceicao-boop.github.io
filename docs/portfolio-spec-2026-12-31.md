# Spec: portfólio orientado à contratação

**Objetivo:** facilitar que pequenos negócios encontrem Valdan, identifiquem o serviço e decidam pedir orçamento após ver o trabalho funcionando.

- RF-01: identidade aprovada de petróleo/cobre, fundo claro, abertura centralizada; proposta e CTA de WhatsApp acima da dobra; alternativa por e-mail e provas reais.
- RF-02: cinco serviços com linguagem de resultado, links para páginas específicas; informações de escopo, propriedade e custo existentes preservadas.
- RF-03: três projetos reais em destaque com imagem existente, problema e solução; todos os outros projetos e 18 vídeos existentes acessíveis, sem autoplay obrigatório.
- RF-04: títulos editoriais de até 60 e descrições de até 155 caracteres, H1 único, canonical, hreflang, sitemap e dados estruturados coerentes; sem promessa de posicionamento.
- RF-05: responsividade, interação por teclado, redução de movimento, sem dados do visitante coletados pelo site; nenhuma nova dependência ou chamada de terceiros.
- RF-06: preservar links públicos e páginas de demonstração, formulário externo inexistente, contato autorizado, arquivos e preços publicados.

**Fora de escopo:** publicar anúncios, mudar preços ou identidade, prometer vendas/posicionamento, abrir contas de clientes, alterar vídeo/material protegido ou fabricar clientes/dados. LinkedIn e Search Console são independentes da entrega técnica.

**Critérios objetivos:** 13 páginas HTML públicas com 1 H1, títulos e descrições dentro das metas editoriais, canonical coerente e sitemap válido; links locais para arquivos/âncoras válidos; 18 itens nos carrosséis; links WhatsApp presentes e reais; 3 estudos destacados e 8 projetos preservados; sem novo erro JS nem barra horizontal em 360/1440px quando ambiente de navegador disponível.


## Referências observadas (31/12/2026)

- [Impulso Studio](https://impulsostudio.com.br/): ofertas específicas e provas; adaptamos o princípio, não o conteúdo.
- [Visuapp](https://visuapp.com.br/): escolha de landing page vs. site institucional, objetivo e titularidade.
- [PH Web Studio](https://phwebstudio.com.br/): contato e briefing por WhatsApp, sem coleta desnecessária.
- [Gravity Tech](https://www.gravitytech.com.br/): cases organizados por problema e solução.
- [Agência Tenorio](https://agenciatenorio.com.br/criacao-de-sites): MEIs e Zona Sul, fatores de orçamento.
- [Valério Analytics](https://valerio-analytics.com.br/excel): dores específicas de planilhas e relatórios.
- [Dois I](https://doisi.net/servicos/desenvolvimento-de-aplicativos/): públicos-alvo e escopo de apps.
- [Cinegraphya](https://www.cinegraphya.com.br/edicao-de-video/): briefing dos vídeos, quantidade e revisão.

Sem acesso aos dados internos dos concorrentes, não inferimos tráfego, vendas ou conversão. A referência para o trabalho é a arquitetura de conteúdo observável, não copiar design ou promessas. A indexação e o reenvio de sitemap devem ser acompanhados no Search Console após publicação. Preservamos a verificação, o robots.txt e o endereço original do sitemap, validamos XML e renovamos datas de modificação das 13 páginas efetivamente editadas.


## Gate de verificação

| Critério | Status | Evidência |
| --- | --- | --- |
| Spec, escopo, testes objetivos | PASS | RF-01 a RF-06 e testes abaixo |
| Identidade e conversão | PASS | Cabeçalho, cor petróleo/cobre, fundo claro e abertura centralizada preservados. CTA principal de WhatsApp contextual e secundário para provas. |
| TDD e regressão | PASS | `python -B -m unittest discover -s tests -v` — antes 14 falhas; depois 4 testes agregados OK, incluindo validação das 13 páginas, schema, links/âncoras, 18 vídeos e 8 projetos. |
| SEO editorial | PASS | Antes 1/13 páginas atingia simultaneamente metas de título/descrição; depois 13/13. H1 único, canonical individual, hreflang EN/ES/PT, XML do sitemap com 13 URLs. |
| QA real no navegador | PASS | Chromium 158 temporário: 26 verificações HTTP 200 (13 páginas × 360px/1440px), sem overflow horizontal, sem erro JS de página; screenshots revisados. |
| Interações | PASS | Ambos tamanhos: links e mensagem de WhatsApp conferidos sem enviar; navegação por âncora, abertura dos 5 projetos restantes, 5 links de serviços, carrossel 1→2→1→18→1 e pôster sob demanda; EN→ES→PT. |
| Acessibilidade | PASS parcial | Teclado/controles nativos, links de salto, foco visível, redução de movimento e cor petróleo/cobre sobre fundo previamente validadas; verificação CSS e visual 360/1440. Não equivale à auditoria integral WCAG. |
| Segurança e privacidade | PASS parcial | CSP existente, links externos com noopener, nenhum fluxo novo de coleta, sem publicação de credenciais; imagens/vídeos existentes preservados. Amostra de 85 quadros de 17 vídeos não é certificação do conteúdo completo. |
| Ranking e conversão real | PENDENTE | Dados só após publicação e acompanhamento; nenhuma promessa de posição ou volume de conversão. |

A análise técnica não certifica desempenho de campo, conversões, segurança integral de todo o conteúdo legado nem indexação. Publicação e reenvio de sitemap devem ser conferidos separadamente.
