# LegalOS - Mockup navegavel

Este diretorio contem uma camada estatica de revisao visual para as 171 telas HTML geradas no lote GPT 5.5.

## Arquivos principais

- `index.html`: entrada do mockup navegavel.
- `assets/legalos-screens.js`: manifesto das telas e caminhos.
- `assets/app.js`: navegacao, filtros, iframe e registro de apontamentos.
- `assets/styles.css`: interface do revisor.

## Como usar

Abra pelo servidor local a partir da pasta raiz do lote:

```bash
python3 -m http.server 8071
```

Depois acesse:

```text
http://127.0.0.1:8071/05-integracao-mockup-navegavel/
```

Os apontamentos ficam no `localStorage` do navegador e podem ser exportados em Markdown pelo botao `Exportar relatorio`.

## Apontamento por botão ou função

O painel de revisão permite registrar críticas gerais da tela ou críticas vinculadas a um elemento específico.

Fluxo recomendado:

1. Abra a tela no revisor.
2. Clique em `Selecionar na tela`.
3. Clique no botão, link, campo ou função dentro do iframe.
4. Escreva a crítica na janela pequena de feedback rápido.
5. Salve o apontamento.

O usuário pode escrever em linguagem simples, sem conhecer termos técnicos. O sistema salva junto com o apontamento: tela, módulo, arquivo, viewport, tipo do elemento, rótulo, seletor técnico, posição aproximada e link/destino quando houver. A seção `Mapa de botões e funções` também lista os elementos clicáveis detectados na tela e permite selecionar o alvo pelo próprio mapa.

O relatório também traz os comentários Antigravity na seção `Comentários Antigravity`, além da auditoria automática e dos apontamentos manuais.
