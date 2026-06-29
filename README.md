# Futura Casa App

Protótipo Next.js do aplicativo **Futura Casa**, preparado para rodar no GitHub e na Vercel.

## O que está incluído

- Landing/app em tela única com navegação por módulos.
- Mapa de lotes interativo.
- Simulador lote + casa.
- Módulo Minha Obra com marcos, chamados e protocolo.
- Marketplace com curadoria.
- Painel de gestão para loteadora.
- Identidade visual inspirada na Futura Casa: fundo escuro, creme, coral, verde profundo, cards arredondados e comunicação simples.
- Manifest PWA básico e ícone SVG.

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Build de produção

```bash
npm run build
npm run start
```

## Publicar na Vercel

1. Crie um repositório no GitHub.
2. Suba estes arquivos para o repositório.
3. Na Vercel, importe o repositório.
4. Framework: Next.js.
5. Build command: `npm run build`.
6. Output: padrão da Vercel para Next.js.

## Onde alterar conteúdo

- Dados de lotes, casas, etapas e serviços: `app/page.jsx`
- Cores, espaçamentos e visual: `app/globals.css`
- Metadados do app: `app/layout.jsx`
- Ícone e manifest: `public/`
