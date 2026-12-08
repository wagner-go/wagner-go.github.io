# Portfólio · Wagner Gomes

Site estático (HTML, CSS e JS, sem build). Pronto para o GitHub Pages.

## Estrutura

```
index.html              página única
assets/css/style.css    visual
assets/js/main.js       menu, animações e CONTATOS (edite aqui)
assets/img/favicon.svg  ícone da aba
.nojekyll               avisa o GitHub Pages para servir os arquivos como estão
```

## Antes de publicar

1. Em `assets/js/main.js`, preencha `linkedin` e `github` no objeto `CONTATO`. Link vazio esconde o botão.
2. Confira os números da seção "Resultado medido" com a empresa (são indicadores internos, arredondados).

## Publicar no GitHub Pages (grátis)

1. Crie um repositório público chamado `SEU-USUARIO.github.io` (ou qualquer nome, como `portfolio`).
2. Envie o conteúdo desta pasta para a branch `main`.
3. No repositório: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root)**.
4. Em 1 ou 2 minutos o site fica em `https://SEU-USUARIO.github.io` (ou `https://SEU-USUARIO.github.io/portfolio`).

Domínio próprio (opcional): em Settings → Pages → Custom domain, e um registro CNAME no provedor do domínio.

## Saber quem visitou (opcional, grátis)

1. Crie uma conta em https://www.goatcounter.com e escolha um código (ex.: `wagnergomes`).
2. No `<head>` do `index.html`, troque `SEU-CODIGO` e tire o comentário da linha do `goatcounter`.
3. Mande um link diferente para cada empresa: `https://seu-site/?de=empresa-x`.
   No painel do GoatCounter aparece a visita com esse endereço, então você sabe qual empresa abriu.

Não é preciso guardar IP: ele quase nunca identifica a empresa e é dado pessoal pela LGPD.

## Ver no computador

Na pasta do portfólio: `npx serve -l 3000 .` e abra http://localhost:3000
