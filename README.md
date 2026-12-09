# Wagner Gomes · Tech Lead e Desenvolvedor Full Stack Sênior

**🔗 Acesse: [wagner-go.github.io](https://wagner-go.github.io)** · **🌎 English: [wagner-go.github.io/en](https://wagner-go.github.io/en/)**

Portfólio profissional com os projetos que concebi, arquitetei e desenvolvi de ponta a ponta. O destaque é a **Central W**, uma plataforma de gestão que unificou 3 ERPs isolados da mesma empresa. Ao lado dela está o **ValeIA**, um assistente de IA corporativa que roda 100% dentro da empresa, por texto e por voz.

> *Tech Lead and Senior Full Stack Developer based in Natal, Brazil. Open to remote and hybrid roles, in Brazil and abroad. [Read the portfolio in English →](https://wagner-go.github.io/en/)*

---

## O que você encontra no site

| Seção | Conteúdo |
|---|---|
| **Resultados** | Indicadores medidos pela própria plataforma em produção, com valores arredondados |
| **Projetos** | Central W e ValeIA: problema, decisões, módulos e stack |
| **Arquitetura** | Diagrama da integração entre os ERPs, o ETL, a API e a IA local |
| **Decisões técnicas** | Seis casos reais de produção: contexto, decisão e resultado |
| **Liderança** | Como conduzo a tecnologia junto à diretoria e às áreas de negócio |
| **Trajetória e stack** | Experiência, formação, certificações e competências |

## Destaques dos projetos

- **Integração de sistemas:** 3 ERPs sem comunicação entre si, incluindo um legado em Firebird 1.5, unificados por ETL (n8n), webhooks autenticados e leitura somente-consulta.
- **Plataforma em produção:** cerca de 40 mil linhas, 180+ endpoints, 13 módulos de negócio, PWA para iPhone e Android, notificações push e controle de acesso por área, setor e loja.
- **IA local e segura:** LLM e transcrição de voz rodando no próprio servidor, sem saída para a internet. A arquitetura segue a regra *"o modelo interpreta, o código calcula"*: toda resposta é conferida contra os dados reais.
- **Impacto medido:** resultados financeiros e operacionais apurados pela própria plataforma, a partir dos dados do ERP.

> Os projetos são sistemas internos. Por isso o código-fonte não é público, e o site não traz dados sensíveis, nomes de pessoas nem endereços internos.

## Como este site foi feito

- **HTML, CSS e JavaScript puros**: sem framework, sem etapa de build e sem dependências.
- **Bilíngue**: português e inglês (`/en/`), com um botão PT | EN que mantém a seção atual e marcação `hreflang` para os buscadores.
- **Responsivo**: pensado primeiro para o celular e testado em Chromium e WebKit (Safari).
- **Acessível**: HTML semântico, atributos ARIA, link para pular ao conteúdo, navegação por teclado e respeito a `prefers-reduced-motion`.
- **Diagrama de arquitetura em SVG** escrito à mão, nítido em qualquer tela.
- **Folha de estilo para impressão**: o site pode ser salvo em PDF.
- **Publicado no GitHub Pages**.

## Estrutura

```
├── index.html            # versão em português
├── en/
│   └── index.html        # versão em inglês
├── assets/
│   ├── css/style.css     # tema, layout responsivo e impressão
│   ├── js/main.js        # menu, animações, contatos e idioma
│   └── img/favicon.svg
└── .nojekyll
```

## Rodar localmente

```bash
git clone https://github.com/wagner-go/wagner-go.github.io.git
cd wagner-go.github.io
python -m http.server 8000
```

Depois, abra `http://localhost:8000` no navegador (ou `http://localhost:8000/en/` para a versão em inglês).

## Contato

- **LinkedIn:** [linkedin.com/in/wagnergomessilva](https://www.linkedin.com/in/wagnergomessilva/)
- **E-mail:** wagnergomes.gerente@gmail.com

---

© 2026 Wagner Gomes. O conteúdo e os textos deste portfólio são pessoais. O código do site pode ser usado como referência.
