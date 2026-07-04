# Cleiton Lages Fotografias — Site Portfólio

Site institucional/portfólio para **Cleiton Lages Fotografias**, fotógrafo profissional em Contagem (MG), especializado em casamentos, debutantes e ensaios personalizados.

Construído com **React 18 + Vite + Tailwind CSS**. Sem backend — 100% estático, pronto para GitHub + Vercel.

---

## ⚠️ Antes de publicar — verifique estes 3 pontos

1. **WhatsApp — número divergente no briefing.** Recebi dois números diferentes:
   - `+55 31 99151-2130` (na seção "Identificação da empresa / Redes Sociais")
   - `+55 31 98531-0266` (na seção "Canal de Comunicação")

   Usei o **`+55 31 98531-0266`** em todos os botões e links do site (footer, botão flutuante, formulário de contato), por ser o número indicado especificamente como canal de contato. Se estiver errado, troque em **`src/data/siteData.js`**, campos `whatsappDisplay` e `whatsappHref` — é o único lugar que precisa mudar.

2. **Logo em 60×60px.** A logo enviada é uma marca "horizontal" (texto + tagline, proporção ~3:1), não um ícone quadrado. Forçá-la em uma caixa 60×60 iria distorcer ou cortar o texto. Por isso, no menu ela aparece com **altura constante** (~44px mobile / ~52px desktop) e largura proporcional — visualmente ocupa o mesmo espaço, mas sem esmagar a arte. O favicon (esse sim quadrado) foi criado como um monograma "CL" a partir da identidade preto e branco.

3. **URL final do site.** `index.html` e o `og-image`/structured data usam `https://cleitonlagesfotografias.vercel.app/` como placeholder. Depois do deploy, troque pela URL real (veja "Antes de ir ao ar" mais abaixo).

---

## 📁 Estrutura do projeto

```
cleiton-lages-fotografias/
├── index.html                 # SEO, meta tags, Open Graph, favicon
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/                    # favicon, manifest, robots.txt, og-image
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   ├── siteData.js        # ✏️ TODOS os textos e contatos ficam aqui
    │   ├── logos.js
    │   ├── heroImages.js      # carrega tudo de src/assets/hero automaticamente
    │   └── galleryImages.js   # carrega tudo de src/assets/portfolio automaticamente
    ├── assets/
    │   ├── logo/              # as 2 versões da logo (fundo claro/escuro)
    │   ├── hero/               # 8 fotos selecionadas para o slide do topo
    │   └── portfolio/          # as 79 fotos da galeria
    ├── hooks/
    │   └── useScrollY.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx            # slide com fade + zoom (Ken Burns)
        ├── About.jsx
        ├── Services.jsx
        ├── Differentials.jsx
        ├── Gallery.jsx         # grade com zoom no hover + Lightbox
        ├── Lightbox.jsx
        ├── Contact.jsx         # formulário gera link do WhatsApp
        ├── Footer.jsx
        ├── WhatsAppButton.jsx  # botão flutuante
        ├── BackToTop.jsx       # botão flutuante
        └── Icons.jsx
```

### Quer trocar as fotos?

- **Portfólio:** apague/adicione arquivos `.jpg` dentro de `src/assets/portfolio/`. A galeria se atualiza sozinha (não precisa editar nenhum componente).
- **Slide do topo (Hero):** mesma lógica em `src/assets/hero/` — hoje tem 8 fotos escolhidas do conjunto original (a pasta "Hero" enviada tinha 63 imagens, muitas repetidas do portfólio; foram selecionadas 8 com boa variedade e orientação paisagem para não deixar o slide repetitivo).
- **Textos, telefone, e-mail, redes sociais:** tudo centralizado em `src/data/siteData.js`.

---

## 💻 Rodando localmente

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou superior instalado.

```bash
# 1. instale as dependências
npm install

# 2. inicie o servidor de desenvolvimento
npm run dev
```

Abra o endereço que aparecer no terminal (geralmente `http://localhost:5173`).

Para gerar a versão de produção localmente (opcional, o Vercel faz isso automaticamente):

```bash
npm run build      # gera a pasta dist/
npm run preview    # testa a build de produção localmente
```

---

## 🚀 Subindo para o GitHub

Você mencionou o repositório `https://github.com/ant3003-br/cleitonlagesfotografias.git`. Para subir manualmente:

```bash
# dentro da pasta do projeto
git init
git add .
git commit -m "Site inicial — Cleiton Lages Fotografias"
git branch -M main
git remote add origin https://github.com/ant3003-br/cleitonlagesfotografias.git
git push -u origin main
```

Se o repositório já existir remotamente com conteúdo (ex: um README criado pelo GitHub), use antes:

```bash
git pull origin main --allow-unrelated-histories
```

> O `.gitignore` já está configurado para não subir `node_modules/` nem a pasta `dist/`.

---

## ☁️ Deploy no Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login (pode usar sua conta do GitHub).
2. Clique em **"Add New" → "Project"**.
3. Selecione o repositório `cleitonlagesfotografias`.
4. O Vercel detecta Vite automaticamente. Confirme (ou ajuste, se necessário):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build` (ou `vite build`)
   - **Output Directory:** `dist`
5. Clique em **Deploy**. Em ~1 minuto o site estará no ar em uma URL tipo `cleitonlagesfotografias.vercel.app`.

Depois disso, toda vez que você der `git push` para a branch `main`, o Vercel publica automaticamente uma nova versão.

### Domínio próprio (opcional)
Em **Project → Settings → Domains** você pode apontar um domínio próprio (ex: `cleitonlagesfotografias.com.br`), se o fotógrafo já tiver um registrado.

---

## ✅ Antes de ir ao ar (checklist)

- [ ] Confirmar o número de WhatsApp correto (ver aviso no topo deste arquivo)
- [ ] Depois do deploy, trocar a URL placeholder `cleitonlagesfotografias.vercel.app` pela URL real em:
  - `index.html` (tags `canonical`, `og:image`, `og:url`, `twitter:image` e o JSON-LD no final do `<head>`)
- [ ] Testar o botão do WhatsApp e o formulário de contato em um celular real
- [ ] Testar em pelo menos um Android e um iPhone (o WhatsApp Web/App se comporta um pouco diferente entre eles)
- [ ] Revisar os textos em `src/data/siteData.js`

---

## 🛠️ Stack técnica

- **React 18** + **Vite 5** — build rápido, sem configuração complexa
- **Tailwind CSS 3** — estilização utilitária
- Sem bibliotecas de UI/ícones externas — todos os ícones são SVG próprios (menor peso, zero dependência)
- Sem backend: o formulário de contato monta uma mensagem e abre o WhatsApp diretamente (`wa.me`), sem precisar de servidor
- Imagens otimizadas (redimensionadas e comprimidas) antes de entrar no projeto

## ♿ Acessibilidade e performance

- Navegação por teclado (Tab, Esc, setas no lightbox e no carrossel)
- `prefers-reduced-motion` respeitado (zoom/animações são desativados se o usuário pedir menos movimento no sistema)
- Contraste de cores verificado (WCAG AA)
- Imagens com `alt` descritivo e carregamento lazy (exceto a primeira foto do topo, carregada prioritariamente)
- Skip link ("Pular para o conteúdo") para leitores de tela

---

Qualquer dúvida sobre a estrutura do código, os componentes têm comentários em português explicando as partes mais específicas.
