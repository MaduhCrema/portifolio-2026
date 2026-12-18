# madu.log — portfólio

Portfólio pessoal da Madu (Maria Eduarda Crema Carlos): desenvolvedora full-stack e analista de infraestrutura.

Site estático, sem build: HTML, CSS e JavaScript puros.

## Estrutura

```
index.html            página única (todas as seções)
assets/css/style.css  estilos, animações e responsivo
assets/js/main.js     efeitos sonoros, terminal, digitação e filtro de projetos
assets/img/           fotos (webp) e favicon
```

## Rodar localmente

Abra o `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Onde editar

- **Textos e seções:** `index.html`
- **Projetos:** procure por `class="card` no `index.html`. Para trocar o placeholder `[ print / GIF do projeto ]` por uma imagem, coloque o arquivo em `assets/img/` e troque a `<div class="ph" …>` por `<img class="thumb" src="assets/img/SEU-ARQUIVO.webp" alt="…">`.
- **Resultado dos projetos:** o texto dentro de `<p class="res">`.
- **Link do CV:** o botão `baixar CV` (hoje `href="#"`). Coloque o PDF em `assets/` e aponte para ele.
- **Comandos do terminal:** objeto `saidas` em `assets/js/main.js`.

## Deploy

Hospedado na Vercel como site estático (Framework Preset: **Other**, sem comando de build). Cada push na branch `main` gera um deploy novo.
