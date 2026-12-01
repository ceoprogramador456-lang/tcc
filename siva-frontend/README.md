# SIVA — Front-end

Front-end público do SIVA (página inicial), autenticação, área administrativa e painel
operacional — todos ligados à API real do back-end.

## Stack

| Item | Versão |
|---|---|
| React | 19 |
| Vite | 8 |
| TypeScript | 6 |
| Tailwind CSS | 4 (`@tailwindcss/vite`) |
| React Router | 7 |
| Lucide React | 1 (ícones) |
| Motion | 13 (lista animada de atividades e diálogos) |
| Fontsource | Inter |
| Oxlint | lint |

## Como rodar

```bash
npm install

# terminal 1 — back-end (a API precisa estar no ar para o login funcionar)
cd .. && npm run dev:mock     # http://localhost:3000, sem MySQL

# terminal 2 — front-end
npm run dev                   # http://localhost:5173
```

Configure a URL da API (padrão: `http://localhost:3000/api`):

```bash
cp .env.example .env
```

> A CORS do back-end é configurada por `CORS_ORIGIN` (ver `../.env.example`).
> O padrão do repositório já é `http://localhost:5173`.

### Credenciais de teste (modo mock do back-end)

| Perfil | E-mail | Senha | Acesso |
|---|---|---|---|
| Administrador | `super@siva.com` | `senha123` | `/admin` + `/painel` |
| Gestor | `carla.mendes@aquaplas.com` | `senha123` | `/painel` |
| Técnico | `diego.ramos@aquaplas.com` | `senha123` | `/painel` (somente leitura) |

## Scripts

```bash
npm run dev       # servidor de desenvolvimento
npm run build     # typecheck (tsc -b) + build de produção em dist/
npm run lint      # oxlint
npm run preview   # serve o build de produção
```

## Rotas

| Rota | Acesso | Descrição |
|---|---|---|
| `/` | público | Página inicial institucional |
| `/login` | público | Autenticação |
| `/admin` | ADMIN | Dashboard administrativo, Empresas, Usuários |
| `/painel` | qualquer autenticado | Dashboard operacional (consumo, atividades) |
| `/painel/setores` | qualquer autenticado | Setores da empresa + ativos do setor |
| `/painel/ativos` | qualquer autenticado | Ativos, com vínculo por setor |
| `/painel/esp32` | qualquer autenticado | Dispositivos, comunicação e fluxo do token |
| `/painel/sensores` | qualquer autenticado | Sensores, ativação e estado de comunicação |

O guard de rota (`<RequireAdmin>` / `<RequireAuthenticated>`) é apenas UX: **a autorização
real é sempre validada no back-end** (RBAC por `tipo` + isolamento multiempresa). O front
esconde as ações que o servidor recusaria (ex.: `TECNICO` não vê botões de escrita).

## Contrato de autenticação

Confirmado em `../src/modules/auth` (back-end):

| Item | Valor |
|---|---|
| Endpoint | `POST /api/auth/login` |
| Body | `{ email: string, senha: string }` |
| Resposta 200 | `{ success: true, data: { token, user } }` |
| Erros | `401` credenciais inválidas · `403` usuário inativo · `422` validação (Zod) · `429` rate limit |
| Mecanismo | JWT stateless (HS256, 8h) via header `Authorization: Bearer <token>` |
| Sessão | `GET /api/auth/me` revalida o token ao abrir o app |

Não há cookie de sessão, refresh token nem logout no servidor: o front-end guarda o
JWT em `localStorage` (chave `siva.auth.session`) e o descarta no logout.

## Endpoints consumidos

| Recurso | Endpoints | Permissão |
|---|---|---|
| Dashboard | `GET /api/dashboard/overview` (`?empresaId=`), `GET /api/dashboard/admin-summary` | overview: autenticado · admin-summary: ADMIN |
| Setores | `GET /api/sectors?empresaId=`, `GET /:id`, `POST`, `PATCH /:id`, `DELETE /:id` | leitura: autenticado · escrita: ADMIN, GESTOR |
| Ativos | `GET /api/assets?empresaId=&setorId=&criticidade=`, `GET /:id`, `POST`, `PATCH /:id`, `DELETE /:id` | leitura: autenticado · escrita: ADMIN, GESTOR |
| ESP32 | `GET /api/devices?empresaId=&setorId=`, `GET /:id`, `POST`, `PATCH /:id`, `DELETE /:id` | leitura: autenticado · escrita: ADMIN, GESTOR |
| Sensores | `GET /api/sensors?empresaId=&ativoId=&esp32Id=&ativoStatus=`, `GET /:id`, `POST`, `PATCH /:id`, `DELETE /:id` | leitura: autenticado · escrita: ADMIN, GESTOR |
| Empresas / Usuários | `GET/POST/PATCH/DELETE /api/companies`, `/api/users`, `PATCH /api/users/:id/status` | ver `docs/API.md` |

Regras de negócio replicadas no front (o back-end continua sendo a fonte da verdade):
- `ADMIN` → sem empresa e sem especialidade;
- `GESTOR` → empresa obrigatória, sem especialidade;
- `TECNICO` → empresa e especialidade obrigatórias;
- e-mail duplicado → `409`; recursos com vínculos → `409` (usar inativação quando existir).

## Token do ESP32

- O token é **gerado pelo servidor** (`randomBytes(24)`, ~192 bits) e devolvido **uma única
  vez**, na resposta de criação.
- O banco guarda apenas o **SHA-256** do token (`esp32.token_hash`); o hash nunca sai da API.
- A tela de ESP32 exibe o token em um diálogo com botão de copiar e o aviso de exibição única.
  Ao fechar, o valor sai do estado — a edição de um dispositivo **não** gera token novo.
- Listagens e consultas **nunca** trazem o token (nem o hash).

## Estado de comunicação

- `online` é calculado pelo back-end a partir de `ultimoContato` (janela de 10 minutos).
- "Estar cadastrado" ≠ "estar online": um sensor pode estar **ativo** com o ESP32 **offline**.
  As duas informações aparecem separadas na interface.

## Estrutura

```text
src/
  components/   # brand (logo), shell (sidebar/topbar) e ui (Trama DS: Button, Card, DataTable, Modal, Bento, ...)
  config/       # env (URL da API)
  features/
    admin/      # área administrativa (layout, guard, dashboard, empresas, usuários)
    auth/       # contexto, hooks, componentes e persistência da sessão
    landing/    # seções da página inicial
    panel/      # área operacional (layout, guard, dashboard, setores, ativos, esp32, sensores)
  hooks/        # use-async-data, use-theme
  styles/       # motion.css (primitivas de movimento) e bento.css (grade de cartões)
  theme/        # tema claro/escuro (preferência, persistência, aplicação)
  pages/        # LandingPage, LoginPage, ForbiddenPage, NotFoundPage
  services/
    api/        # cliente HTTP (fetch + normalização de erro)
    auth/ assets/ catalog/ companies/ dashboard/ devices/ sectors/ sensors/ users/
  types/        # contratos da API
  utils/        # cn, formatação pt-BR
```

A área administrativa e a operacional são carregadas sob demanda (`React.lazy`), isolando as
tabelas e as animações do bundle público.

## Design system (Trama DS)

O front-end segue o **Trama Design System** (TRP Imports). Camadas: tokens → primitivos →
componentes → telas; cada camada só usa a de baixo. Nenhuma tela usa cor literal.

### Tokens (`src/index.css`)

- **Superfícies em degraus**: `shell` (fundo do app) → `paper` (página) → `paper2` (cartão/bloco) →
  `paper3`/`paper4` (poço/realce). Profundidade vem do contraste e da borda de 1 px; **sombra só em
  diálogo e menu**.
- **Texto**: `ink`, `ink-secondary`, `ink-tertiary` (4,5:1), `ink-light` (placeholder/ícone).
- **Linhas**: `line`, `line-strong` (campos/botões), `line-light` (divisores internos).
- **Cor de ação única**: `accent` (`#4662d5`), `accent-hover`, `accent-text`; vale para o botão
  principal, links e foco (anel de 2 px). Verde, laranja, vermelho, azul etc. só com significado, em
  pares fundo + texto: `tag-green-*`, `tag-orange-*`, `tag-red-*`, `tag-blue-*`, `tag-gray-*`…
- **Escala**: texto 11/12/**13**/16/20/24/32/40/52 px (`text-xs` … `text-5xl`), controle de 32 px,
  raio 4 px (controles) e 8 px (cartões). Fonte Inter 400/500/600.
- **Tema claro e escuro**: classe `.light` / `.dark` no `<html>`. A preferência (`light`, `dark` ou
  sistema) fica em `localStorage` (`siva.theme`), com fallback se o armazenamento falhar, e é
  aplicada antes do primeiro render (`src/theme/init-theme.ts`). Botão de alternância no cabeçalho
  (`ThemeToggle`). A landing é sempre escura.

### Componentes (`src/components/ui`)

`Button` (+ `buttonStyles`), `IconButton`, `Tag`/`Badge`, `Card`, `DataTable`, `Pagination`,
`EmptyState`, `AlertMessage`, `LoadingBlock` e `Skeleton*` (esqueleto, o único movimento que se
repete), `Progress`, `RollingNumber` (número que rola), `Modal`/`ConfirmDialog`, campos
(`FormField`, `NativeSelect`, `form-styles`), `Bento` (`BentoGrid`, `BentoTile`, `BentoStat`,
`BentoLink`, `BentoRow`) e `ThemeToggle`. O shell das áreas autenticadas está em
`src/components/shell` (`AppShell`, `AppSidebar`, `AppTopbar`).

### Movimento e acessibilidade

Movimento curto (≤ 320 ms), sem mola; entrada escalonada dos cartões; `prefers-reduced-motion`
desliga animações e transições (CSS global + `useReducedMotion`). Foco visível em todos os
controles, rótulos e erros associados nos campos, link "Ir para o conteúdo" no shell.

## Identidade (logo)

- `assets/logo.png` — arquivo original fornecido (1024×1024, RGBA).
- `src/assets/siva-logo.png` — mesmo arquivo com as margens transparentes
  removidas (recorte de bounding box do canal alfa; a arte não foi alterada). A arte é branca: no
  tema claro o `BrandLogo` a escurece por filtro CSS; no escuro fica como está.
- `public/siva-logo.png` — favicon quadrado (256×256) recortado da gota da marca.

## Observações de operação

- O back-end limita a **100 requisições por minuto** por IP (`RATE_LIMIT_MAX`).
  A UI trata o `429` com mensagem própria e botão desabilitado durante o envio.
- O servidor de produção precisa de fallback de SPA (redirecionar rotas desconhecidas
  para `index.html`).
