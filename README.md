# Cleiton Lages Fotografias — Site Portfólio

Site institucional/portfólio para **Cleiton Lages Fotografias**, fotógrafo profissional em Contagem (MG), especializado em casamentos, debutantes e ensaios personalizados.

Construído com **React 18 + Vite + Tailwind CSS + React Router**. Sem backend — 100% estático, pronto para GitHub + Vercel.

---

## ⚠️ Antes de publicar — verifique estes pontos

1. **WhatsApp / Telefone.** Confirmado: o único número de contato é **`+55 31 98531-0266`**, usado em todos os botões, no formulário e agora também no campo "Telefone". Tudo centralizado em `src/data/siteData.js`.

2. **Logo no menu.** Aumentada conforme pedido (agora `h-11` no mobile / `h-14` no desktop). Como a arte é uma marca horizontal (não um ícone quadrado), ela cresce mantendo a proporção — sem distorcer.

3. **Categorização das fotos existentes.** As 79 fotos originais foram organizadas nas 10 categorias por mim, com base numa revisão visual de cada uma. **Não tenho como saber o contexto real de cada ensaio** (por exemplo, se uma foto de casal é "Pré Casamento" ou já é "Pós Casamento"), então essa primeira organização é um ponto de partida — revise as pastas em `src/assets/portfolio/` e mova fotos entre categorias se necessário (veja seção abaixo).

4. **URL final do site.** `index.html` usa `https://cleitonlagesfotografias.vercel.app/` como placeholder. Depois do deploy, troque pela URL real (tags `canonical`, `og:image`, `og:url`, `twitter:image` e o JSON-LD).

---

## 📁 Onde entram as fotos (respondendo sua pergunta)

Você sugeriu `public\images\portfolio\<categoria>`. Recomendo usar um caminho diferente — **dentro de `src/assets`**, não em `public`:

```
src/assets/portfolio/casamento/
src/assets/portfolio/pos-casamento/
src/assets/portfolio/casal/
src/assets/portfolio/familia/
src/assets/portfolio/gestante/
src/assets/portfolio/sensual/
src/assets/portfolio/feminino/
src/assets/portfolio/masculino/
src/assets/portfolio/editorial/
src/assets/portfolio/infantil/
```

**Por quê não `public/`?** Dentro de `public/`, o Vite não sabe listar sozinho quais arquivos existem — você teria que editar um arquivo de código toda vez que adicionasse ou removesse uma foto, informando o nome exato de cada uma. Usando `src/assets/portfolio/<categoria>/`, o site já vem configurado para **detectar sozinho** todos os `.jpg` que estiverem dentro de cada pasta (mesmo esquema que já usei no restante do site). Ou seja: **basta arrastar os arquivos de foto para dentro da pasta da categoria certa e enviar ao GitHub — nenhum código precisa ser tocado.**

- Cada álbum na página `/portfolio` e a foto de capa são gerados automaticamente a partir do que estiver dentro de cada pasta.
- Um álbum sem nenhuma foto simplesmente não aparece com capa (mostra "Em breve").
- Os nomes dos arquivos podem ser quaisquer (`.jpg`); não precisa seguir a numeração que usei.
- Formatos aceitos: `.jpg`/`.jpeg`. Se quiser usar `.png` ou `.webp`, me avise — é uma linha para ajustar em `src/data/albums.js` e `src/data/galleryImages.js`.

> 💡 Dica de peso de arquivo: comprima as fotos antes de subir (1200–1600px de largura já é ótimo para tela cheia). Fotos direto da câmera/celular sem compressão deixam o site lento e pesado no GitHub.

---

## 📁 Estrutura do projeto

```
cleiton-lages-fotografias/
├── index.html                 # SEO, meta tags, Open Graph, favicon
├── vercel.json                 # necessário p/ rotas funcionarem no Vercel (não apague)
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/                    # favicon, manifest, robots.txt, og-image
└── src/
    ├── main.jsx                # ponto de entrada (BrowserRouter)
    ├── App.jsx                 # define as rotas do site
    ├── index.css
    ├── data/
    │   ├── siteData.js         # ✏️ TODOS os textos, contatos e coberturas
    │   ├── logos.js
    │   ├── heroImages.js       # carrega tudo de src/assets/hero automaticamente
    │   ├── galleryImages.js    # prévia da Home (todas as fotos, todas categorias)
    │   └── albums.js           # agrupa as fotos por categoria (para /portfolio)
    ├── assets/
    │   ├── logo/                # as 2 versões da logo (fundo claro/escuro)
    │   ├── hero/                 # 8 fotos selecionadas para o slide do topo
    │   └── portfolio/
    │       ├── casamento/
    │       ├── pos-casamento/
    │       ├── casal/
    │       ├── familia/
    │       ├── gestante/
    │       ├── sensual/
    │       ├── feminino/
    │       ├── masculino/
    │       ├── editorial/
    │       └── infantil/
    ├── hooks/
    │   └── useScrollY.js
    ├── pages/
    │   ├── Home.jsx               # rota "/"       — página inicial completa
    │   ├── ServicosPage.jsx       # rota "/servicos"           — lista as 10 coberturas
    │   ├── PortfolioAlbunsPage.jsx # rota "/portfolio"         — grid dos 10 álbuns
    │   └── AlbumPage.jsx          # rota "/portfolio/:slug"    — galeria de um álbum
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx              # slide com fade + zoom (Ken Burns)
        ├── About.jsx
        ├── Services.jsx          # visão geral (Home) — link para a página completa
        ├── Differentials.jsx
        ├── Gallery.jsx           # prévia na Home — link para "/portfolio"
        ├── MasonryGallery.jsx    # grade + zoom + Lightbox (reutilizada nos álbuns)
        ├── Lightbox.jsx
        ├── Contact.jsx           # formulário gera link do WhatsApp
        ├── Footer.jsx
        ├── WhatsAppButton.jsx    # botão flutuante
        ├── BackToTop.jsx         # botão flutuante
        ├── ScrollManager.jsx     # rola a página ao trocar de rota
        └── Icons.jsx
```

### Como o site está organizado agora

- **Home (`/`)**: Hero, Sobre, visão geral de Serviços (3 blocos), Diferenciais, prévia do Portfólio (12 fotos) e Contato — tudo em uma página, como antes.
- **Serviços (`/servicos`)**: página própria, listando as 10 coberturas oferecidas, cada uma com um link direto para o álbum correspondente (quando ele já tiver fotos).
- **Portfólio (`/portfolio`)**: grade com os 10 álbuns (um por categoria), mostrando a foto de capa e a quantidade de fotos de cada um.
- **Álbum (`/portfolio/casamento`, `/portfolio/gestante`, etc.)**: galeria completa daquele tema, em grade masonry — clicar em qualquer foto abre o Lightbox em tela cheia, com setas para navegar (igual ao efeito já usado na Home).

### Quer trocar/adicionar fotos?

- **Álbuns do portfólio:** solte arquivos `.jpg` dentro da subpasta certa em `src/assets/portfolio/<categoria>/`. Aparecem automaticamente no álbum e na prévia da Home.
- **Slide do topo (Hero):** mesma lógica em `src/assets/hero/`.
- **Textos, contato, nomes/descrições das coberturas:** tudo centralizado em `src/data/siteData.js`.

---

## 💻 Rodando localmente

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou superior instalado.

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (geralmente `http://localhost:5173`).

```bash
npm run build      # gera a pasta dist/
npm run preview    # testa a build de produção localmente
```

---

## 🚀 Subindo para o GitHub

```bash
git init
git add .
git commit -m "Site — Cleiton Lages Fotografias"
git branch -M main
git remote add origin https://github.com/ant3003-br/cleitonlagesfotografias.git
git push -u origin main
```

Se o repositório já existir remotamente com conteúdo:

```bash
git pull origin main --allow-unrelated-histories
```

> O `.gitignore` já está configurado para não subir `node_modules/` nem `dist/`.

---

## ☁️ Deploy no Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login (pode usar sua conta do GitHub).
2. **"Add New" → "Project"** → selecione o repositório.
3. O Vercel detecta Vite automaticamente:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. **Deploy**.

> ⚠️ **Importante:** o arquivo `vercel.json` incluído no projeto é o que garante que páginas como `/servicos` ou `/portfolio/casamento` funcionem ao serem acessadas diretamente (ou atualizadas com F5). Sem ele, o Vercel tentaria achar um arquivo físico nesse caminho e mostraria erro 404. Não delete esse arquivo.

Depois do primeiro deploy, todo `git push` na branch `main` publica uma nova versão automaticamente.

---

## ✅ Checklist antes de ir ao ar

- [ ] Revisar as 10 pastas em `src/assets/portfolio/` — mover fotos entre categorias se a organização inicial não bater com a real
- [ ] Depois do deploy, trocar a URL placeholder em `index.html` pela URL real
- [ ] Testar o WhatsApp e o formulário de contato em um celular real
- [ ] Testar a navegação entre páginas (Serviços, Portfólio, álbuns) depois do deploy — inclusive dando F5 dentro de uma página interna
- [ ] Revisar os textos e descrições das coberturas em `src/data/siteData.js`

---

## 🛠️ Stack técnica

- **React 18** + **Vite 5** + **React Router 6** (navegação entre páginas)
- **Tailwind CSS 3**
- Sem bibliotecas de ícones externas — SVGs próprios
- Sem backend: contato via link direto do WhatsApp (`wa.me`)
- Imagens otimizadas antes de entrar no projeto

## ♿ Acessibilidade e performance

- Navegação por teclado (Tab, Esc, setas no lightbox e no carrossel)
- `prefers-reduced-motion` respeitado
- Contraste de cores verificado (WCAG AA)
- Imagens com `alt` descritivo e lazy loading
- Skip link para leitores de tela

---

Qualquer dúvida sobre a estrutura do código, os componentes têm comentários em português explicando as partes mais específicas.
