---
name: web-development
description: >-
  Use this skill when developing new pages, components, layouts, or visual features for the
  "Vamos Conversar?" web platform. Covers Next.js App Router, Tailwind CSS, Swiss Brutalism design system,
  mobile-first ergonomics, and Notion Headless CMS integration patterns.
---

# Desenvolvimento Web — Vamos Conversar? (Matão - SP)

Esta skill estabelece os padrões técnicos e visuais para criar e modificar componentes e páginas na aplicação web.

## 🎨 Identidade Visual (Editorial Cívico / Swiss Brutalism)

* **Preto Profundo (`#0A0A0A`)**: Cor primária de fundo (`bg-[#0A0A0A]` ou `bg-background`).
* **Vermelho Manifesto (`#DC2626` / `#E50914`)**: Destaques, chamadas para ação, bordas de flyers e botões (`bg-manifesto`, `text-manifesto`, `border-manifesto`).
* **Branco Puro (`#FFFFFF`)**: Utilizado nos cards de alto contraste da Câmara Municipal e em títulos de grande porte.
* **Cinzas de Suporte**:
  * `#171717`: Superfície de cards secundários.
  * `#262626`: Bordas nítidas de separação.
  * `#F4F4F5`: Texto padrão para conforto de leitura.

---

## 📱 Diretrizes Mobile-First Obrigatórias

1. **Ergonomia e Áreas de Toque**:
   * Todos os botões, links de navegação e controles devem ter altura mínima de **44px** (`min-h-[44px]` ou `min-w-[44px]`).
   * No mobile, organize botões principais em coluna (`flex flex-col gap-3.5`) e expanda para linha no desktop (`md:flex-row`).
2. **Zero Quebra Horizontal (`overflow-x`)**:
   * Evite larguras fixas em pixels (`w-[500px]`); utilize larguras relativas (`w-full max-w-lg`).
   * Nunca force `overflow-x-hidden` sem conferir margens negativas (`-mx-4`).
3. **Tipografia Fluida**:
   * Títulos principais: `font-display text-3xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight`.
   * Subtítulos e corpo: `text-sm sm:text-base text-zinc-300 leading-relaxed`.

---

## 🏗️ Padrões do Next.js App Router

* **Server Components por Padrão**:
  * Páginas principais (`app/page.tsx`) devem ser componentes de servidor (`async function`).
  * Consultas ao Notion (`lib/notion.ts`) rodam estritamente no servidor.
* **Client Components Mínimos (`use client`)**:
  * Reserve `"use client"` apenas para componentes com estado ou interações no navegador (ex: modais, acordions de perguntas, gaveta de menu mobile).
* **Caching e ISR**:
  * Mantenha `export const revalidate = 3600;` nas rotas que consomem dados do Notion.

