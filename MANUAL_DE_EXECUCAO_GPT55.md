# Manual de execucao - telas individuais no GPT 5.5

## Objetivo

Esta pasta organiza a geracao individual de 171 telas HTML do LegalOS no GPT 5.5. Cada tela tem um prompt proprio e deve ser salva em arquivos separados para revisao visual e posterior consolidacao.

## Pasta raiz

```text
<LOCAL_SOURCE_REPO>/work/gpt55-html-telas-individuais-legalos-2026-06-19
```

## Fluxo recomendado

1. Abra `00-prompts-individuais/INDICE_GERAL.md`.
2. Escolha uma tela, preferencialmente seguindo a ordem do indice.
3. Abra o arquivo `.md` do prompt individual.
4. Copie o trecho a partir de "Prompt para colar no GPT 5.5".
5. Cole no GPT 5.5.
6. Salve a resposta completa em `01-respostas-brutas-gpt55/<modulo>/<slug>_v01.md`.
7. Extraia somente o HTML completo e salve em `02-html-gerado/<modulo>/<slug>_v01.html`.
8. Abra o HTML no navegador e revise visualmente.
9. Se precisar ajustes, gere `_v02`, `_v03`; nao sobrescreva versoes aprovadas.
10. Quando a tela estiver boa, copie para `04-telas-aprovadas/<modulo>/<slug>.html`.
11. Atualize `STATUS_TELAS.md`.

## Ordem sugerida

Priorize primeiro:

1. `juridico-ficha-de-processo`
2. `juridico-lista-de-processos`
3. `pessoas-ficha-de-pessoa-juridica`
4. `comunicacoes-caixa-inteligente`
5. `documentos-explorador-de-documentos`
6. `producao-base-de-conhecimento-juridica`
7. `chat-ia-chat-principal`
8. `administracao-perfis-e-permissoes`
9. `administracao-certificado-digital`
10. `portal-upload-de-documentos`

Depois siga os demais modulos pelo indice geral.

## Regras de seguranca

- Nao salve nada na raiz do sistema real.
- Nao altere `index.html`, `style.css` ou `app.js` do LegalOS real.
- Use somente dados ficticios.
- Nao misture resposta bruta com HTML aprovado.
- Nao sobrescreva tela aprovada; gere nova versao.

## Como eu posso consolidar depois

Quando houver um lote de telas aprovadas em `04-telas-aprovadas/`, posso transformar essas telas em um mockup navegavel unico dentro de `05-integracao-mockup-navegavel/`.
