# Supermercado_APP

App web responsivo em formato de PWA para divulgar promocoes de supermercado, com vitrine publica mobile-first e painel administrativo protegido por login.

## O que foi construido

- Catalogo publico com filtros por categoria e cards de promocoes
- Tela de detalhe da promocao
- Botao de WhatsApp com mensagem pronta
- Painel admin com login
- CRUD de promocoes
- Configuracoes basicas da loja
- Upload de imagem para promocoes
- Backend Node.js + Express
- Persistencia local em arquivo JSON para a V1
- PWA com `manifest`, `service worker` e icones PNG/SVG

## Estrutura

```txt
.
|-- backend/
|   |-- data/store.json
|   |-- uploads/
|   `-- src/
|-- frontend/
|   |-- public/
|   `-- src/
|-- PLANS.md
|-- README.md
`-- package.json
```

## Requisitos

- Node.js 20+
- npm 10+

## Como rodar

Instale as dependencias:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Em um terminal, suba o backend:

```bash
cd backend
npm run dev
```

Em outro terminal, suba o frontend:

```bash
cd frontend
npm run dev -- --host 127.0.0.1
```

URLs locais:

- Frontend: `http://127.0.0.1:5173`
- Backend: `http://localhost:4000`

## Build de producao

```bash
cd frontend
npm run build
```

## Credenciais iniciais do admin

- Email: `admin@soujp.com`
- Senha: `123456`

## Persistencia e uploads

- Os dados da aplicacao ficam em [backend/data/store.json](/c:/Users/fabio/Supermercado_APP/backend/data/store.json)
- As imagens enviadas ficam em `backend/uploads/`

Para resetar o estado local da V1, basta remover `backend/data/store.json` e iniciar o backend novamente. O arquivo sera recriado com os dados seed.

## Rotas principais

Publicas:

- `/`
- `/categoria/:slug`
- `/promocao/:id`

Admin:

- `/admin/login`
- `/admin`
- `/admin/promocoes`
- `/admin/promocoes/nova`
- `/admin/promocoes/:id/editar`
- `/admin/configuracoes`

## API principal

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/promotions`
- `GET /api/promotions/:id`
- `GET /api/categories`
- `GET /api/settings`
- `POST /api/uploads`
- `GET /api/promotions/admin/all`
- `POST /api/promotions/admin`
- `PUT /api/promotions/admin/:id`
- `PATCH /api/promotions/admin/:id/toggle`
- `DELETE /api/promotions/admin/:id`

## Validacoes executadas

- `npm run build` no frontend
- `GET /api/health`
- `GET /api/promotions`
- `POST /api/auth/login`
- Fluxo admin automatizado com:
  criar categoria
  subir imagem
  criar promocao
  validar exibicao publica
  desativar promocao
  validar remocao da vitrine publica
  excluir promocao
  excluir categoria
- `GET` e `PUT` de configuracoes
- Resposta HTTP `200` nas rotas:
  `/`
  `/admin/login`
  `/promocao/promo-tomate`

## Observacoes importantes

- A V1 usa banco local em arquivo JSON por decisao de escopo para reduzir setup e acelerar validacao comercial.
- A validacao visual no browser embutido do ambiente nao foi possivel porque o `iab` nao estava disponivel nesta sessao.
- O deploy ainda nao foi configurado.

## Solucao de problemas

- Se o `nodemon` mostrar `app crashed`, confira se a porta `4000` ja esta em uso.
- O backend agora informa isso explicitamente com a mensagem `Porta 4000 em uso`.
- Para trocar a porta temporariamente no Windows PowerShell:

```powershell
$env:PORT=4001
npm run dev
```

## Proximos passos recomendados

1. Rodar uma checagem manual em navegador real e em celular.
2. Configurar deploy do backend e frontend.
3. Trocar a persistencia local por banco gerenciado quando a V1 sair do ambiente local.
