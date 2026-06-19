# App de Promocoes para Supermercado

Este arquivo esta sendo usado como documento vivo da V1.

## Purpose / Big Picture

Construir um app simples de promocoes para supermercado, com cara de app mobile, mas entregue primeiro como PWA/web app responsivo e vendavel.

O foco desta versao e:

- vitrine publica de promocoes
- painel administrativo simples
- upload de imagem
- cadastro e controle de promocoes
- experiencia mobile-first

Nao entraram nesta versao:

- carrinho
- pagamento online
- delivery
- programa de pontos
- notificacoes push avancadas
- app nativo Android/iOS
- integracao com estoque

## Current Architecture

- Frontend: React + Vite + React Router
- Backend: Node.js + Express
- Autenticacao: JWT
- Upload: Multer
- Persistencia local da V1: arquivo JSON em `backend/data/store.json`
- PWA: `manifest.json`, `sw.js`, icones PNG/SVG

## Progress

- [x] Verificar a estrutura atual do projeto
- [x] Criar estrutura frontend e backend
- [x] Configurar frontend com React e layout mobile-first
- [x] Configurar backend com Node.js e Express
- [x] Configurar banco de dados local para a V1
- [x] Implementar rotas publicas
- [x] Implementar autenticacao do admin
- [x] Implementar rotas administrativas
- [x] Implementar upload de imagens
- [x] Integrar frontend e backend
- [x] Configurar PWA
- [x] Testar fluxo principal localmente
- [x] Atualizar README.md
- [x] Atualizar PLANS.md com o progresso
- [ ] Preparar deploy

## Surprises & Discoveries

- Descoberta: o repositorio estava praticamente vazio, com apenas documentacao inicial.
- Descoberta: para rodar o backend neste ambiente foi preciso sair do sandbox, porque o processo Node falhava ao resolver o caminho acima da workspace.
- Descoberta: o browser embutido `iab` nao estava disponivel nesta sessao, entao a validacao visual completa precisou ser substituida por validacao HTTP e testes do fluxo principal via API.
- Descoberta: o `PLANS.md` ainda listava itens fora do escopo da V1, como app nativo para celular, e foi alinhado de volta ao objetivo real do produto.
- Descoberta: o crash visto no `nodemon` nesta rodada estava associado a conflito de porta, com `localhost:4000` ja ocupado.
- Descoberta: no painel admin faltava um caminho visivel de retorno para a vitrine publica de promocoes.
- Descoberta: o banner de destaque da semana nao era desejado nesta etapa e a home ficou melhor sem essa camada extra.
- Descoberta: o painel admin ainda estava com opcoes a mais para a operacao desta V1, especialmente `Resumo` e `Banners`.
- Descoberta: depois da simplificacao visual, ainda restavam sobras tecnicas da antiga estrutura de banners e resumo no codigo.
- Descoberta: a API de ativar/desativar respondia corretamente, mas o feedback visual do botao no admin era fraco e podia parecer que nada tinha acontecido.
- Descoberta: as promocoes seedadas ainda estavam sem imagens consistentes, o que deixava a grade principal com placeholders demais.
- Descoberta: o cadastro de promocao precisava deixar mais explicito quando a imagem realmente vai aparecer no card publico.
- Descoberta: o conjunto de categorias base ainda nao refletia toda a organizacao comercial desejada para a loja.
- Descoberta: mesmo apos remover o banner, ainda haviam textos da home sugerindo destaque semanal.
- Descoberta: a tela de categorias no admin tambem ficou fora do fluxo ideal da V1 e precisava sair da interface principal.
- Descoberta: a lista comercial de categorias ainda evoluiu mais um passo com a inclusao de `Farmácia`.
- Descoberta: as categorias estavam chegando pela API, mas o layout em uma faixa horizontal podia esconder quase todas no mobile.
- Mudanca relevante: a V1 foi implementada em monorepo simples com `frontend/` e `backend/`.
- Mudanca relevante: a persistencia local foi resolvida com arquivo JSON seedado para reduzir setup e deixar a V1 reproduzivel.
- Mudanca relevante: o PWA recebeu manifesto, service worker e icones PNG reais para melhorar a instalacao em navegadores moveis.

## Decision Log

- Decisao: manter o escopo estritamente na V1 comercial.
  Motivo: entregar um produto vendavel antes de abrir frentes como carrinho, checkout ou delivery.

- Decisao: usar React no frontend e Express no backend.
  Motivo: segue o direcionamento do plano original e reduz risco de implementacao.

- Decisao: usar persistencia em arquivo JSON nesta primeira versao.
  Motivo: reduz dependencia de infraestrutura externa, simplifica setup local e acelera validacao do produto.

- Decisao: seedar o sistema com dados iniciais e um admin padrao.
  Motivo: deixar o projeto funcional logo apos instalar dependencias e subir os dois servidores.

- Decisao: manter rotas separadas para publico e admin.
  Motivo: simplifica protecao de acesso e deixa o fluxo do painel mais claro.

- Decisao: tratar imagens vazias com placeholders visuais no frontend.
  Motivo: garante uma vitrine consistente mesmo antes de o admin subir fotos reais.

- Decisao: manter a entrega mobile como PWA responsivo, sem abrir frente nativa Android/iOS nesta etapa.
  Motivo: o escopo da V1 pede um app instalavel na tela inicial do celular, nao um aplicativo nativo.

- Decisao: tratar falha de inicializacao do backend com mensagem amigavel para conflito de porta.
  Motivo: reduz tempo de diagnostico quando o `nodemon` cai por `EADDRINUSE`.

- Decisao: adicionar um atalho persistente do painel admin para a vitrine publica.
  Motivo: o usuario do painel precisa conseguir voltar rapidamente para as promocoes sem depender do navegador.

- Decisao: remover o banner de destaque da semana da home publica.
  Motivo: simplifica a vitrine e deixa o foco total nas promocoes e categorias.

- Decisao: simplificar o painel admin removendo `Resumo` e `Banners` da navegacao.
  Motivo: deixa a operacao mais objetiva e concentra a V1 no gerenciamento direto de promocoes, categorias e configuracoes.

- Decisao: remover tambem as sobras de codigo da feature de banners e da tela de resumo.
  Motivo: manter o repositorio coerente com a interface final da V1 e reduzir manutencao desnecessaria.

- Decisao: atualizar a lista de promocoes localmente logo apos o toggle no admin.
  Motivo: o usuario precisa perceber a mudanca imediatamente ao ativar ou desativar uma promocao.

- Decisao: incluir imagens locais para as promocoes seedadas.
  Motivo: garante que a vitrine publica mostre imagens dos produtos sem depender de links externos instaveis.

- Decisao: exigir imagem em novas promocoes e mostrar previa no formulario admin.
  Motivo: reduz erros de cadastro e deixa claro qual foto aparecera no card publico.

- Decisao: alinhar as categorias padrao com a lista comercial completa informada pelo usuario.
  Motivo: facilita o cadastro das promocoes e deixa a navegacao publica mais aderente ao supermercado real.

- Decisao: retirar tambem os textos residuais de destaque semanal da home.
  Motivo: a linguagem da interface precisa acompanhar a simplificacao visual pedida para a V1.

- Decisao: remover `Categorias` da interface do painel admin.
  Motivo: a operacao da V1 fica mais direta quando o painel fica concentrado em promocoes e configuracoes.

- Decisao: incluir `Farmácia` nas categorias base da loja.
  Motivo: a estrutura comercial precisa cobrir tambem esse setor para o cadastro de promocoes.

- Decisao: exibir as categorias publicas com quebra de linha em vez de depender de rolagem horizontal.
  Motivo: deixa todas as categorias visiveis de imediato e evita a sensacao de que elas nao apareceram.

## Validation Log

Validacoes executadas nesta etapa:

- `npm install` em `backend/`
- `npm install` em `frontend/`
- `npm run build` em `frontend/`
- `GET /api/health`
- `GET /api/promotions`
- `POST /api/auth/login`
- revalidacao posterior com novo `npm run build` em `frontend/`
- revalidacao posterior de `GET /api/health`, `GET /api/promotions` e `POST /api/auth/login`
- verificacao posterior de conflito de porta em `localhost:4000` e ajuste do backend para mensagem amigavel de inicializacao
- ajuste do layout admin para incluir retorno direto para a vitrine publica
- ajuste da home publica para remover a secao visual de destaque da semana
- ajuste do painel admin para abrir direto em `Promocoes` e remover `Resumo` e `Banners` da navegacao
- limpeza do codigo residual de banners e da antiga tela de resumo
- ajuste do botao de ativar/desativar para refletir a mudanca imediatamente na lista do admin
- ajuste dos dados seedados para que as promocoes principais tenham imagens reais na vitrine
- ajuste do formulario admin para exigir imagem em novos produtos e mostrar previa do card
- ajuste das categorias base para refletirem a lista completa da operacao da loja
- ajuste dos textos da home para remover referencias restantes a destaque semanal
- ajuste do painel admin para remover tambem `Categorias` da navegacao e do roteamento
- ajuste das categorias base para incluir `Farmácia`
- ajuste visual da faixa de categorias para mostrar todas sem depender de scroll horizontal
- fluxo automatizado de admin cobrindo:
  criar categoria
  subir imagem
  criar promocao
  validar promocao publica
  desativar promocao
  validar remocao da vitrine
  excluir promocao
  excluir categoria
- leitura e atualizacao de configuracoes
- verificacao HTTP `200` para:
  `/`
  `/admin/login`
  `/promocao/promo-tomate`

## Acceptance Status

Status dos criterios de aceitacao:

- [x] O cliente consegue acessar o catalogo pelo celular via web responsiva
- [x] As promocoes aparecem corretamente
- [x] O botao de WhatsApp gera conversa com mensagem pronta
- [x] O admin consegue fazer login
- [x] O admin consegue cadastrar promocao com imagem
- [x] A promocao cadastrada pode aparecer na pagina publica
- [x] O admin consegue editar, excluir, ativar e desativar promocoes
- [x] O layout foi construido como mobile-first e responsivo
- [x] O app possui configuracao de PWA instalavel
- [x] O projeto tem README com instrucoes de uso
- [x] O PLANS.md foi atualizado

Observacao:

- A validacao visual em browser real dentro desta sessao ficou parcial por indisponibilidade do `iab`, mas o fluxo funcional local foi validado por build, respostas HTTP e exercicio das rotas principais.

## Artifacts and Notes

Arquivos-chave desta V1:

- `frontend/src/App.jsx`
- `frontend/src/pages/`
- `frontend/src/components/`
- `frontend/public/manifest.json`
- `frontend/public/sw.js`
- `backend/src/routes/`
- `backend/src/data/store.js`
- `backend/data/store.json`
- `README.md`
- `PLANS.md`

Credenciais iniciais:

- email: `admin@soujp.com`
- senha: `123456`

## Remaining Work

- Configurar deploy do frontend
- Configurar deploy do backend
- Rodar teste manual visual em navegador real e em celular
- Definir estrategia de persistencia para ambiente hospedado

## Outcomes & Retrospective

Construido nesta etapa:

- app publico com home, categoria e detalhe da promocao
- cards de produto com preco, categoria e CTA para WhatsApp
- painel admin com login e rotas protegidas
- CRUD de promocoes
- configuracoes basicas da loja
- upload de imagens
- backend Express funcional
- seed inicial com dados e admin
- PWA instalavel com icones e service worker

O que funcionou bem:

- arquitetura simples permitiu fechar a V1 inteira no mesmo repositorio
- persistencia local acelerou muito a entrega
- o fluxo principal ficou validavel sem depender de servicos externos

O que ainda merece uma rodada seguinte:

- deploy
- revisao visual em dispositivo real
- endurecimento de seguranca e persistencia para ambiente de producao
