<div align="center">

# ✶ madu.log

**Um terminal com cara de zine.**
O meu portfólio: quem eu sou, o que já construí e onde cuido para as coisas continuarem de pé.

[O que tem no site](#o-que-tem-no-site) · [Por dentro](#por-dentro) · [Editar o conteúdo](#editar-o-conteúdo) · [Publicar na Vercel](#publicar-na-vercel) · [Rodar no computador](#rodar-no-computador)

<img src="docs/inicio.png" alt="O início do site: oi, eu sou a Madu! Construo sistemas e cuido de onde eles rodam" width="900">

</div>

---

## O que é

O **madu.log** é o nome que uso em tudo (Twitter, Notion, blog) e agora também é o meu portfólio. A ideia é um site que parece um terminal, mas com cara de caderno de recortes: fita adesiva, polaroids, tirinha de cabine de fotos e efeitos sonoros que você liga se quiser.

Sou desenvolvedora full-stack de origem e trabalho com infraestrutura por escolha. O site conta essa história do código ao servidor.

Feito em **HTML, CSS e JavaScript puros**, sem framework e sem build, publicado na **Vercel**.

## O que tem no site

| | Seção | Comando | O que mostra |
| --- | --- | --- | --- |
| 👋 | **Início** | `$ whoami` | quem eu sou, em uma frase, com o foco digitando sozinho |
| 📸 | **Sobre** | `$ cat sobre.md` | a minha história, a tirinha de fotos e um terminal de verdade |
| 🌱 | **Trajetória** | `$ git log --graph` | de 2020 até hoje, cada etapa como um commit |
| 🖼️ | **Momentos** | `$ ls ~/fotos/momentos` | os commits da vida real, num varal de polaroids |
| 🛠️ | **Projetos** | `$ ls ~/projetos` | Fermenta, Pibot, Mapeamento LiDAR 2D e Chat com IA |
| 📓 | **Blog** | `$ cat README.madu` | o blog que vem aí, organizado como um sistema de arquivos Linux |
| 📦 | **Ferramentas** | `$ apt list --installed` | a stack de desenvolvimento e de infra |
| 💌 | **Contato** | `$ exit` | e-mail, LinkedIn, GitHub e CV |

<div align="center">
<img src="docs/sobre.png" alt="A seção Sobre, com a tirinha de fotos e o terminal interativo" width="820">
</div>

## Por dentro

### 💻 O terminal
Dá para digitar de verdade. Experimente `help`, `whoami`, `ls`, `stack`, `contato`, `sudo` e `clear`. Os botões embaixo rodam os comandos com um clique.

### 🔊 Os efeitos sonoros
Já vêm ligados, e o botão **som ligado** no topo desliga quando você quiser. Como o navegador só libera áudio depois da primeira interação, eles começam a tocar a partir do primeiro clique ou tecla. São sons sintetizados na hora com a Web Audio API, sem nenhum arquivo de áudio: um *pop* nos botões, um *tick* nos links, o barulho de teclado no terminal e um clique de câmera nas polaroids.

### 🖼️ As polaroids
Cada foto fica pendurada num varal com um prendedor. Quando o mouse passa por cima, ela se endireita e sobe um pouquinho.

<div align="center">
<img src="docs/momentos.png" alt="O varal de polaroids com os momentos" width="820">
</div>

### 🗂️ Os projetos
Cada card mostra o projeto de verdade: o print da Fermenta, a foto do Pibot, a varredura do LiDAR com o sensor e um exemplo do chat com IA, e pode ser filtrado por área (dev, automação, hardware). Clicando, a Fermenta abre o site no ar e os outros abrem o repositório no GitHub. O Chat com IA não tem link, porque o código é privado da empresa.

<div align="center">
<img src="docs/projetos.png" alt="Os projetos em cards com fita adesiva" width="820">
</div>

### 🧭 Navegação
O topo fica fixo enquanto você rola, com a aba da seção atual destacada, e um botão **↑ topo** aparece no canto para voltar ao início.

### ♿ Acessibilidade e movimento
Quem ativa *reduzir movimento* no sistema vê o site sem animações. Os botões têm foco visível, as fotos têm texto alternativo e o som pode ser desligado no topo.

## Celular

As seções viram uma coluna só, e as polaroids ficam duas por linha.

<div align="center">
<img src="docs/celular.png" alt="O início do site no celular" width="260">
</div>

---

## Editar o conteúdo

Tudo fica em três arquivos:

```
index.html            o conteúdo de todas as seções
assets/css/style.css  cores, animações e o ajuste para celular
assets/js/main.js     som, terminal, digitação e filtro dos projetos
assets/img/           fotos em .webp e o favicon
docs/                 as imagens deste README
```

| quero mudar… | onde |
| --- | --- |
| um texto | `index.html` |
| a imagem de um projeto | os arquivos `assets/img/proj-*.webp` (proporção 2:1, por exemplo 1280×640) |
| o link de um projeto | o `href` do card, procurando por `class="card` no `index.html` |
| o link do CV | coloque o PDF em `assets/` e aponte o botão **baixar CV** para ele (hoje está `href="#"`) |
| os comandos do terminal | o objeto `saidas` em `assets/js/main.js` |
| as frases da faixa | as `<span>` dentro de `.marquee` no `index.html` |
| as palavras que se digitam no início | a lista `focos` em `assets/js/main.js` |

> Dica: converta fotos novas para `.webp` antes de subir. Elas ficam bem menores e o site carrega mais rápido.

---

## Publicar na Vercel

Precisa só de uma conta na [Vercel](https://vercel.com), entrando com o GitHub. Tudo no plano gratuito.

1. **Add New › Project**.
2. Em *Import Git Repository*, escolha **portifolio-2026**. Se ele não aparecer, clique em **Adjust GitHub App Permissions** e libere o repositório.
3. Em **Framework Preset**, escolha **Other**. Deixe o *Build Command* vazio e o *Root Directory* como `./`.
4. **Deploy**. Em cerca de um minuto sai o endereço `portifolio-2026.vercel.app`.
5. (Opcional) Em **Settings › Domains**, troque para `madulog.vercel.app` ou ligue um domínio próprio.

Daqui em diante, cada `git push` na `main` publica a versão nova.

---

## Rodar no computador

Não precisa instalar nada. Abra o `index.html` no navegador, ou sirva a pasta para testar como no site:

```bash
python3 -m http.server 8080   # http://localhost:8080
```

<div align="center">

---

feito com ✶ por **Madu** · [LinkedIn](https://www.linkedin.com/in/maria-eduarda-crema-carlos-673a13174) · [GitHub](https://github.com/MaduhCrema)

</div>
