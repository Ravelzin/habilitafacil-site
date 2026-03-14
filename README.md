# Habilita Fácil - Site Institucional

Site institucional do **Habilita Fácil**, plataforma que conecta autoescolas (CFCs), instrutores autônomos e alunos para o processo de habilitação (CNH).

## Stack

- **Next.js 16** (App Router, Static Export)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** (animações)
- **Radix UI** (componentes acessíveis)

## Desenvolvimento

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Build & Deploy

O site é exportado como HTML estático para hospedagem no **Cloudflare Pages**.

```bash
npm run build
```

A pasta `out/` gerada contém o site pronto para upload.

### Deploy automático (Cloudflare Pages)

Conecte o repositório com as seguintes configurações:

| Campo | Valor |
|-------|-------|
| Build command | `npm run build` |
| Output directory | `out` |

## Estrutura

```
app/
├── page.tsx                    # Home
├── cnh-2026/                   # Guia CNH 2026 por estado
├── como-funciona/              # Como funciona
├── diferenciais/               # Diferenciais
├── faq/                        # Perguntas frequentes
├── contato/                    # Formulário de contato
├── termos-de-uso/              # Termos de uso
└── politica-de-privacidade/    # Política de privacidade

components/                     # Componentes reutilizáveis
public/                         # Assets estáticos
```
