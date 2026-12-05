# Guia de Hospedagem Externa — CLASSICAL MUSIC ACADEMY

Este pacote contém o código-fonte integral do projeto (frontend React/Vite/Tailwind + backend Node.js/Express + imagens locais em `src/assets/` + configuração Firebase).

---

## 1. Requisitos e Comandos de Compilação

- **Node.js:** versão 20 ou superior (recomendado Node 22 LTS).
- **Instalar dependências:**
  ```bash
  npm install --include=dev
  ```
- **Verificar tipos e gerar build de produção (`dist/`):**
  ```bash
  npm run lint
  npm run build
  ```
- **Iniciar o servidor em produção (porta `PORT` ou `3000`):**
  ```bash
  npm start
  ```

---

## 2. Sobre Hospedagem (Cloudflare Pages vs. Servidor Node.js Completo)

O projeto possui duas camadas integradas:
1. **Frontend estático (`npm run build` → pasta `dist/`):** SPA em React 19, Vite 8 e Tailwind CSS v4, com todas as imagens locais (`src/assets/`) copiadas automaticamente para `dist/src/assets/`.
2. **Backend Express (`server.ts`):** responsável por todas as rotas `/api/*`, entrega protegida de cadernos digitais (`/api/digital-download/:slug`), checkout e webhook da Stripe (`/api/checkout`, `/api/stripe/webhook`), verificação de tokens Firebase e persistência local em `data/academy-db.json` (criado automaticamente na primeira execução a partir de `src/data/`).

### Publicando no **Cloudflare Pages** (100% gratuito, sem cartão):
- O projeto já inclui **catálogo estático embutido** (fallback automático caso `/api/catalog` não exista) e a regra SPA em `public/_redirects` (`/* /index.html 200`).
- **Configuração no Cloudflare Pages:**
  - **Build command:** `npm install --include=dev && npm run build`
  - **Build output directory:** `dist`
- No Cloudflare Pages, o site abre completo com banner, slogan *"A ARTE DA MÚSICA. A CIÊNCIA DO SOM."*, todos os 23 compositores, 8 eras, teoria, instrumentos, grandes obras, cursos, laboratório de áudio, busca global e login Google via Firebase.
- **Importante:** Apenas recursos que dependem exclusivamente de servidor backend (checkout Stripe em `/api/checkout`, envio de e-mails Resend em `/api/newsletter` e `/api/contact`, e downloads protegidos `/api/digital-download/*`) requerem hospedagem Node.js ativa (`server.ts`).

### Publicando em **Servidor Node.js Completo** (100% das APIs, ex.: Render gratuito):
- Publique o repositório completo em uma hospedagem Node.js (como **Render** usando o arquivo `render.yaml` incluído, **Railway**, **Fly.io** ou **VPS**). Nessas plataformas, o comando `npm start` serve tanto o frontend compilado em `dist/` quanto todas as APIs `/api/*`, Stripe e downloads protegidos.

---

## 3. Integrações Externas e Variáveis de Ambiente

Veja os nomes completos no arquivo `.env.example`. Nenhuma chave secreta está chumbada no código:

| Variável | Serviço | Obrigatória? | Finalidade |
|---|---|---|---|
| `APP_URL` | Hospedagem | Recomendada em produção | URL pública final do site (ex.: `https://sua-academia.onrender.com`), usada em redirecionamentos da Stripe, `sitemap.xml`, `robots.txt` e links de cancelamento da newsletter. |
| `SESSION_SECRET` | Servidor Express | Recomendada | Segredo HMAC-SHA256 para assinar sessões locais (se omitido, gera um valor aleatório a cada reinício). |
| `ADMIN_PASSCODE` | Console Admin | Opcional | Código alternativo para acesso administrativo direto além do e-mail bootstrap do Google. |
| `STRIPE_SECRET_KEY` | Stripe | Para cobranças reais | Chave secreta da Stripe (`sk_live_...` ou `sk_test_...`) usada em `/api/checkout` e `/api/checkout/verify`. |
| `STRIPE_WEBHOOK_SECRET` | Stripe | Para cobranças reais | Segredo `whsec_...` do webhook apontado para `SUA_URL/api/stripe/webhook`. |
| `RESEND_API_KEY` | Resend | Opcional (e-mails reais) | Envio automático de boas-vindas na newsletter e alertas de mensagens do formulário de contato. |
| `EMAIL_FROM` | Resend | Opcional | Endereço remetente verificado no seu domínio no Resend. |
| `VITE_GA_ID` | Google Analytics 4 | Opcional | ID de métrica GA4 (ex.: `G-XXXXXXXXXX`). |
| `VITE_ADSENSE_CLIENT` | Google AdSense | Opcional | Client ID (`ca-pub-...`) quando `adsenseEnabled` estiver ligado no Admin. |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console | Opcional | Meta tag de verificação do Search Console. |

---

## 4. Passo Obrigatório no Firebase Authentication ao Mudar de Domínio

O projeto já inclui a configuração pública do Firebase em `firebase-applet-config.json` e as regras em `firestore.rules`. Ao hospedar em um domínio próprio ou novo endereço (ex.: `.onrender.com` ou `.pages.dev`):

1. Acesse o [Console do Firebase](https://console.firebase.google.com) no projeto `project-05f546ae-9541-479f-af0`.
2. Vá em **Authentication → Settings → Authorized domains**.
3. Adicione o novo domínio público publicado na lista para que o login com Google funcione sem bloqueio.
