# Climatização & Ar-Condicionado — Landing Page

Landing Page responsiva (*mobile-first*) focada em conversão pelo WhatsApp para serviços locais de **Limpeza e Higienização**, **Instalação Profissional** e **Manutenção Preventiva e Corretiva** de ar-condicionado (Split e Inverter).

## Stack

- **React + TypeScript + Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (ícones vetoriais)
- **Framer Motion** (animações sutis respeitando `prefers-reduced-motion`)

## Como rodar localmente

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run typecheck
npm run build
```

## Personalização rápida

### 1. Marca, Logo, WhatsApp, Textos e Depoimentos
Todas as informações editáveis ficam centralizadas em [`src/config/site.ts`](src/config/site.ts):

- `brand.name` e `brand.shortTagline`: nome provisório da marca.
- `brand.logoUrl`: deixe `undefined` para usar a logo vetorial `<BrandLogo />` ou informe `"/images/logo.svg"` (ou `.png`) quando tiver a logo oficial.
- `contact.whatsappNumber`: número com DDI e DDD (apenas dígitos, ex: `5519994346251`).
- `whatsappMessages`: mensagens pré-preenchidas por tipo de serviço.
- `testimonials.enabled`: altere para `false` se quiser ocultar a seção de depoimentos até coletar avaliações reais.
- `faq.items`: dúvidas frequentes (inclui formas de pagamento — atualmente configurada para Pix).

### 2. Troca de fotos reais
Substitua os arquivos demonstrativos em `public/images/` mantendo os mesmos nomes de arquivo:

- `public/images/hero-ac.jpg` — foto principal da Hero Section
- `public/images/before-cleaning.jpg` — foto da evaporadora/turbina **antes** da higienização
- `public/images/after-cleaning.jpg` — foto da evaporadora/turbina **depois** da higienização