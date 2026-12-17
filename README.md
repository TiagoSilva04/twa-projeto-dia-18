# TWA 2026/27 — projeto · project template

**Tecnologias Web Avançadas** · Licenciatura em Engenharia Informática · ISLA Gaia · 2026/27 · David Vaz ([@davidmgvaz](https://github.com/davidmgvaz))

**PT** — Repositório inicial do projeto de grupo. Cria o vosso a partir dele com **Use this template** (nome `twa-projeto-<dia|noite>-<nn>`, **privado**, com `davidmgvaz` como colaborador) e preencham a secção **Grupo** abaixo até **domingo 18/10**.
**EN** — Starter repository for the group project. Create yours from it with **Use this template** (name it `twa-projeto-<dia|noite>-<nn>`, **private**, with `davidmgvaz` as collaborator) and fill in the **Group** section below by **Sunday 18/10**.

## Grupo · Group

**Turma:** Dia

| Membro · Member | Nº | Entidade · Entity | Endpoints da API pública (lista · um item) · Public API endpoints (list · one item) |
|---|---|---|---|
| Tiago Silva | a22409037 | Equipas | `search_all_teams.php?l=English_Premier_League` · `lookupteam.php?id=...` |
| Eduardo Sousa | a22409045 | Jogadores | `searchplayers.php?p=...` · `lookupplayer.php?id=...` |
| Diogo Costa | a22409971 | Ligas | `all_leagues.php?c=England` · `lookupleague.php?id=...` |
| Diogo Silva | a22410741 | Jogos | eventsseason.php?id=4328&s=2026-2027 · lookupevent.php?id=... |

**Uma entidade por membro**, de ponta a ponta: ecrãs Vue (M1), modelo e endpoints (M2), secção do relatório (M3) — e as perguntas da parte B do teste são sobre *a tua* entidade. · **One entity per member**, end to end: Vue screens (M1), model and endpoints (M2), report section (M3) — and your part B test questions are about *your* entity.

## Tema · Theme

| | |
|---|---|
| **Tema · Theme** | Desporto |
| **API pública (M1) · Public API (M1)** | TheSportsDB |
| **URL base da API · API base URL** | `https://www.thesportsdb.com/api/v1/json/123` |
| **Entidades (uma por membro) · Entities (one per member)** | Equipas · Jogadores · Ligas · Jogos |

Temas propostos (documentação · URL base) · Proposed themes (docs · base URL):

| Tema · Theme | Entidades · Entities | API pública (M1) · Public API (M1) |
|---|---|---|
| Pokédex e equipas · Pokédex & teams | Pokémon · Treinador/Trainer · Equipa/Team · Torneio/Tournament · Troca/Trade | [PokéAPI](https://pokeapi.co/) · `https://pokeapi.co/api/v2/` |
| Séries de TV · TV series | Série/Series · Episódio/Episode · Ator/Actor · Watchlist · Review | [TVMaze](https://www.tvmaze.com/api) · `https://api.tvmaze.com/` |
| Biblioteca · Library | Livro/Book · Autor/Author · Leitor/Reader · Empréstimo/Loan · Editora/Publisher | [Open Library](https://openlibrary.org/developers/api) · `https://openlibrary.org/` |
| Receitas · Recipes | Receita/Recipe · Ingrediente/Ingredient · Categoria/Category · Plano semanal/Weekly plan · Utilizador/User | [TheMealDB](https://www.themealdb.com/api.php) · `https://www.themealdb.com/api/json/v1/1/` |
| Museu · Museum | Obra/Artwork · Artista/Artist · Exposição/Exhibition · Coleção/Collection · Visitante/Visitor | [Art Institute of Chicago](https://api.artic.edu/docs/) · `https://api.artic.edu/api/v1/` |
| Meteorologia local · Local weather | Cidade/City · Estação/Station · Observação/Observation · Alerta/Alert · Utilizador/User | [Open-Meteo](https://open-meteo.com/en/docs) · `https://api.open-meteo.com/v1/` |
| Música · Music | Artista/Artist · Álbum/Album · Faixa/Track · Playlist · Utilizador/User | [MusicBrainz](https://musicbrainz.org/doc/MusicBrainz_API) · `https://musicbrainz.org/ws/2/` |
| Lançamentos espaciais · Space launches | Lançamento/Launch · Foguetão/Rocket · Agência/Agency · Missão/Mission · Plataforma/Pad | [Launch Library 2](https://ll.thespacedevs.com/docs/) · `https://ll.thespacedevs.com/2.3.0/` (15 pedidos/hora · 15 requests/hour) |
| Desporto · Sports | Equipa/Team · Jogador/Player · Jogo/Match · Liga/League · Época/Season | [TheSportsDB](https://www.thesportsdb.com/free_sports_api) · `https://www.thesportsdb.com/api/v1/json/123/` (chave de teste `123` · test key `123`) |

**PT** — Escolham um tema da lista publicada no Moodle (*Temas do projeto*) ou proponham o vosso. Um tema próprio é aceite se a API pública **permitir CORS** e **não exigir chave**: ao entregar o URL do repositório no Moodle, escrevam o nome do tema e o URL da API no texto online da entrega; o docente aprova ou recusa no comentário de feedback. Até à aprovação, não contem com o tema.
**EN** — Pick a theme from the list published on Moodle (*Project themes*) or propose your own. An own theme is accepted if the public API **allows CORS** and **needs no key**: when submitting the repository URL on Moodle, write the theme name and the API URL in the submission's online text; the lecturer approves or refuses it in the feedback comment. Do not count on the theme until it is approved.

## Como correr

Requisitos: Node.js 22 LTS, npm e MongoDB Community Server local. Com o MongoDB a correr, num terminal:

```sh
cd server
cp .env.example .env
npm install
npm run seed
npm run dev
```

Noutro terminal, a partir da raiz:

```sh
cd client
npm install
npm run dev
```

Abrir o endereço indicado pelo Vite (habitualmente `http://localhost:5173`) e escolher **Jogadores**, **Equipas**, **Ligas** ou **Jogos**. O seed carrega pelo menos dez equipas, dez ligas e uma equipa adicional usada pelos jogadores. O servidor guarda a referência à equipa e devolve o nome no detalhe.

## API de Equipas

| Método | Endpoint | Resultado |
|---|---|---|
| GET | `/api/equipas?page=1&q=Arsenal` | Lista paginada (10 por página), com pesquisa por nome, país, modalidade ou competição |
| GET | `/api/equipas/:id` | Detalhe com jogadores associados |
| POST | `/api/equipas` | Cria equipa e devolve 201 |
| PUT | `/api/equipas/:id` | Atualiza equipa e devolve 200 |
| DELETE | `/api/equipas/:id` | Apaga equipa e devolve 204; devolve 409 se tiver jogadores associados |

Os campos de equipa são `nome` (obrigatório), `pais`, `modalidade`, `competicao`, `anoFormacao`, `estadio`, `urlEmblema` e `descricao`. Erros de validação devolvem 400 em JSON com mensagens por campo; IDs inválidos ou inexistentes devolvem 404 em JSON. A pesquisa e paginação são feitas no servidor.

Os endpoints públicos usados no M1 foram `search_all_teams.php?l=English_Premier_League` (lista, limitada a 10 resultados na chave gratuita) e `lookupteam.php?id=...` (um item). A integração M2 passa a usar os dados locais persistidos no MongoDB. O seed inclui dez equipas de exemplo e pode ser executado novamente sem inserir duplicados.

## API de Jogadores

| Método | Endpoint | Resultado |
|---|---|---|
| GET | `/api/jogadores?page=1&q=Ronaldo` | Lista paginada, com pesquisa por nome |
| GET | `/api/jogadores/:id` | Jogador com os dados da equipa |
| POST | `/api/jogadores` | Cria o jogador e devolve 201 |
| PUT | `/api/jogadores/:id` | Atualiza o jogador e devolve 200 |
| DELETE | `/api/jogadores/:id` | Elimina o jogador e devolve 204 |

No POST e no PUT, enviar um JSON com `nome`, `posicao`, `nacionalidade` e `equipa` (nome da equipa existente). Os erros de validação devolvem 400 com mensagens por campo. Os IDs mal formados ou inexistentes devolvem 404.

## API de Ligas

| Método | Endpoint | Resultado |
|---|---|---|
| GET | `/api/ligas?page=1&q=Portugal` | Lista paginada (10 por página), com pesquisa por nome, país, desporto, temporada ou divisão |
| GET | `/api/ligas/:id` | Detalhe da liga e equipa campeã associada, quando indicada |
| POST | `/api/ligas` | Cria uma liga e devolve 201 |
| PUT | `/api/ligas/:id` | Atualiza uma liga e devolve 200 |
| DELETE | `/api/ligas/:id` | Apaga uma liga e devolve 204 |

Os campos são `nome` (obrigatório), `pais`, `desporto`, `temporada`, `divisao`, `equipaCampea` (nome de uma equipa já existente, opcional) e `descricao`. A referência à equipa campeã é guardada como relação Mongoose para `Equipa`. Erros de validação devolvem 400 em JSON; IDs inválidos ou inexistentes devolvem 404.

No M1, a página também permite consultar ligas públicas na TheSportsDB por país (`all_leagues.php?c=...`) e consultar uma liga pelo identificador (`lookupleague.php?id=...`, função disponível na API da entidade). Os resultados públicos apresentados são apenas de consulta e não são guardados automaticamente. A chave usada é `123`. No M2, o CRUD usa a API local e MongoDB. O seed de `server/data/ligas.json` insere dez ligas sem duplicar registos quando é executado novamente.

## API pública de Jogos

A entidade Jogos consultou a TheSportsDB v1 no M1, com a chave pública gratuita 123 (a chave de teste 3 pode estar desativada). No M2, a persistência e o CRUD passam pela API local Express/MongoDB descrita abaixo.

| Função | Endpoint | Limite gratuito |
|---|---|---|
| list() | eventsseason.php?id=4328&s=2026-2027 | 15 eventos por pedido |
| get(id) | lookupevent.php?id=... | 1 evento por pedido |

No M1, a lista consultava a época 2026–2027 da Premier League (ID 4328), sem paginação, devido ao limite gratuito de 15 eventos por pedido. A API v1 permite 30 pedidos por minuto; ao exceder o limite responde com HTTP 429 e é necessário aguardar um minuto. A versão M2 substitui a persistência em memória pelo CRUD local.

## Quem fez o quê

| Membro | Entidade | Contribuição nesta versão |
|---|---|---|
| Eduardo Sousa | Jogadores | Ecrãs Vue, rotas, API CRUD, modelo Mongoose e dados iniciais. Base do servidor e ligação ao Vite para testar esta entidade. |
| Tiago Silva | Equipas | Ecrãs Vue, API CRUD, modelo Mongoose, pesquisa/paginação, relação com Jogadores e seed de equipas. |
| Diogo Costa | Ligas | Ecrãs Vue, rotas, consulta da TheSportsDB, API CRUD, modelo Mongoose, relação opcional com a equipa campeã e seed de ligas. |
| Diogo Silva | Jogos | Lista paginada, detalhe, formulário reutilizável, CRUD Express/MongoDB, relações com Equipas e Ligas e seed idempotente. |

## O que corrigimos do M1

Substituímos os itens de exemplo pelos ecrãs de Jogadores e Equipas e ligámos as rotas à navegação. As equipas e as ligas M1 consultam a TheSportsDB; a versão M2 passa a ler e guardar dados pela API local. O modelo mínimo de Equipa do PR de Jogadores foi ampliado na mesma coleção, mantendo o campo e a referência `Jogador.equipa`. O seed prepara equipas e uma amostra de jogadores em `server/data/`.


## Jogos — arranque local e testes de aceitação

### Configuração

Requisitos: Node.js 22 ou superior, npm e MongoDB Community Server a correr localmente em `127.0.0.1:27017`.

O exemplo de configuração está em `server/.env.example`. Copia-o para `server/.env` e ajusta a URI se necessário:

```sh
cd server
cp .env.example .env
npm install
npm run seed
npm run dev
```

O ficheiro `server/.env` é ignorado pelo Git através da regra `.env` na raiz do repositório. Não publiques credenciais nem adiciones o ficheiro real ao commit.

Noutro terminal, inicia o cliente:

```sh
cd client
npm install
npm run dev
```

Abre o URL indicado pelo Vite (por omissão, `http://localhost:5173`). O proxy já configurado em `client/vite.config.js` encaminha os pedidos `/api` para o servidor Express, usando a porta definida em `server/.env` (por omissão, 3000).

### Endpoints CRUD

| Método | Endpoint | Comportamento |
|---|---|---|
| GET | `/api/jogos?page=1&q=Arsenal` | Lista paginada (10 por página); pesquisa por jogo, equipa, modalidade, estado ou local |
| GET | `/api/jogos/:id` | Devolve um jogo com as relações de equipa da casa, equipa visitante e liga preenchidas |
| POST | `/api/jogos` | Cria um jogo e responde 201 |
| PUT | `/api/jogos/:id` | Atualiza um jogo e responde 200 |
| DELETE | `/api/jogos/:id` | Elimina um jogo e responde 204 |

Para POST/PUT, enviar `nome`, `dataJogo` (`AAAA-MM-DD`), `modalidade`, `equipaCasa` e `equipaVisitante`. As equipas são enviadas pelos nomes existentes em `equipas`; o servidor resolve-as para ObjectIds. `hora`, `estado`, `resultadoCasa`, `resultadoVisitante`, `liga`, `local` e `descricao` são opcionais conforme as validações do modelo. As respostas de validação usam HTTP 400 e JSON; identificadores inválidos ou jogos inexistentes usam HTTP 404. Os erros gerais continuam a passar pelo middleware comum do servidor.

### Seed e persistência

Com o MongoDB local ligado, executa o seed duas vezes:

```sh
cd server
npm run seed
npm run seed
```

O seed de Jogos usa `updateOne` com `upsert: true` e `$setOnInsert`, com o nome do jogo como chave, e o modelo declara um índice único em `nome`. A segunda execução deve manter a mesma quantidade de documentos, sem duplicar os jogos de exemplo. As equipas são semeadas antes dos jogos; as referências `equipaCasa` e `equipaVisitante` são resolvidas para documentos reais da coleção `equipas`.

### Roteiro de verificação manual no navegador

1. Abre **Jogos** e confirma que a lista apresenta jogos e os nomes das duas equipas.
2. Abre um jogo e confirma que aparecem equipa da casa, equipa visitante e liga (quando associada).
3. Cria um jogo escolhendo duas equipas diferentes; confirma que surge no detalhe e na lista.
4. Tenta criar um jogo com a mesma equipa nos dois lados ou com uma equipa inexistente; confirma a mensagem de validação junto ao campo.
5. Edita o jogo e altera data, resultado ou local; confirma que os valores atualizados aparecem no detalhe.
6. Reinicia apenas o processo Express (`Ctrl+C`, depois `npm run dev`) e volta a abrir o jogo. O registo deve continuar presente, por estar guardado no MongoDB.
7. Elimina o jogo criado e confirma que desaparece da lista.

### O que foi corrigido/evoluiu desde M1

- A criação em memória foi substituída por persistência MongoDB através da API Express.
- A lista passou a ter pesquisa e paginação no servidor; a listagem M1 da TheSportsDB estava limitada a 15 eventos por pedido no plano gratuito.
- Criação, edição e eliminação passaram a usar endpoints CRUD locais.
- As equipas da casa e visitante passaram a ser referências Mongoose para a entidade Equipas; a liga é uma relação opcional.
- A criação e edição usam o mesmo formulário e apresentam erros de validação do servidor junto dos campos.
- A integração reutiliza a ligação MongoDB, o servidor Express, o middleware de erros e o proxy Vite já existentes no projeto.

## O que corrigimos do M2

- **Jogos:** a entidade passou a usar a nossa API (modelo, rotas, seed, criar, editar e apagar) em vez da TheSportsDB, com relações a Equipas e Ligas.
- **Equipas:** já é possível guardar uma equipa sem ano de formação (o campo é opcional).
- **Declaração de IA:** passou a cobrir todas as entidades (secção abaixo).

## Declaração de IA

Usámos ferramentas de IA generativa como apoio ao desenvolvimento, como a UC recomenda; o código foi revisto pelo grupo.

| Entidade | Membro | Uso de IA |
|---|---|---|
| Equipas | Tiago Silva | _a confirmar pelo membro_ |
| Jogadores | Eduardo Sousa | _a confirmar pelo membro_ |
| Ligas | Diogo Costa | _a confirmar pelo membro_ |
| Jogos | Diogo Silva | Apoio na implementação e na documentação da entidade (ver «Utilização e verificação de ajuda de IA»). |
| Correções do M2 | Grupo | A correção do ano de formação das Equipas e esta secção do README foram feitas com apoio de IA (Claude). |

### Contribuição — Jogos

**Diogo Silva — Jogos:** implementação da listagem paginada/pesquisável, detalhe, criação, edição e eliminação; formulário reutilizável; API cliente; modelo Mongoose e endpoints Express; relações com Equipas e Ligas; dados de seed e documentação. Código da entidade em `client/src/entities/jogos/` e `server/src/entities/jogos/`; integração nas rotas do cliente, montagem da API e seed partilhados.

### Utilização e verificação de ajuda de IA

Foi utilizada ajuda de IA para estruturar e implementar componentes Vue, API cliente, modelo Mongoose, router Express, validações, seed e documentação da entidade Jogos. Também foi usada para rever a integração em `client/src/App.vue`, `client/src/router.js`, `server/src/app.js`, `server/src/seed.js`, `client/vite.config.js`, `.gitignore` e `server/.env.example`.

A verificação feita nesta branch foi uma revisão estática dos imports, rotas, configuração do proxy, reutilização de `ligarMongo()`, middleware comum, referências às duas equipas e lógica idempotente do seed. **Não foi possível executar nesta sessão** o clone limpo, build, testes de navegador, seed contra MongoDB real ou reinício do servidor: o ambiente não conseguiu aceder a `github.com` e não dispõe de MongoDB/Docker. Esses testes ficam por executar localmente seguindo os passos acima; não são apresentados como testes já aprovados.

---

## API M2 de Jogos

A entidade Jogos passa a usar a API local Express/MongoDB. O modelo Mongoose chama-se `Jogo` e usa a coleção `jogos`, com `timestamps: true`. Os campos relacionais acordados nesta implementação são `equipaCasa` e `equipaVisitante`, ambos `ObjectId` com `ref: 'Equipa'`; a equipa é o modelo `Equipa` já existente em `server/src/entities/equipas/model.js` e a coleção é `equipas`. A relação opcional à liga usa `ref: 'Liga'`.

| Método | Endpoint | Resultado |
|---|---|---|
| GET | `/api/jogos?page=1&q=Arsenal` | Lista paginada, com equipas e liga preenchidas |
| GET | `/api/jogos/:id` | Detalhe com `populate('equipaCasa')` e `populate('equipaVisitante')` |
| POST | `/api/jogos` | Cria jogo (201); recebe os nomes de equipas existentes |
| PUT | `/api/jogos/:id` | Atualiza jogo (200) |
| DELETE | `/api/jogos/:id` | Elimina jogo (204) |

Os campos principais são `nome`, `dataJogo`, `hora`, `modalidade`, `estado`, `resultadoCasa`, `resultadoVisitante`, `equipaCasa`, `equipaVisitante`, `liga`, `local` e `descricao`. A data é obrigatória; a hora e os resultados são opcionais, permitindo jogos ainda não realizados. Os resultados só são apresentados quando existem. O modelo aplica validações de comprimento, enumeração, formato da hora, resultados inteiros não negativos, referências obrigatórias e timestamps.

O formulário carrega as equipas existentes através de `GET /api/equipas` e envia os nomes selecionados; o servidor resolve esses nomes para os respetivos ObjectIds antes de guardar. O detalhe e a lista recebem as duas equipas através de `populate`.


A listagem usa 10 registos por página e aceita `q` para pesquisar nome do jogo, equipa, modalidade, estado ou local. A interface reutiliza o mesmo formulário para criar e editar e pede confirmação antes de eliminar. Erros de validação são enviados como JSON com HTTP 400; IDs inválidos ou inexistentes respondem com HTTP 404 em JSON. Os erros de campo são apresentados junto aos respetivos campos no formulário.

O seed de Jogos contém 10 registos. A inserção usa `updateOne` com `upsert: true` e `$setOnInsert`, identificando cada jogo pelo nome; o modelo também define um índice único nesse campo. Assim, executar o seed novamente não insere cópias dos mesmos jogos. A idempotência foi verificada na estrutura do código, mas a execução repetida contra MongoDB real continua pendente.

O seed `server/data/jogos.json` usa nomes de equipas e liga existentes em `equipas.json` e `ligas.json`; `server/src/seed.js` resolve os nomes e guarda as referências MongoDB. Os jogos do seed são dados demonstrativos, não um calendário oficial.

**A validar com Tiago antes de integrar:** confirmar que aceita os nomes `equipaCasa` e `equipaVisitante` e o modelo/coleção `Equipa`/`equipas` (que já são os identificadores usados no código atual); confirmar também que o seed de Equipas mantém os nomes usados em `server/data/jogos.json`. Se Tiago já tiver uma convenção diferente na sua branch de Equipas, ajustar estes identificadores e os dados iniciais em conjunto antes do merge.

## Declaração de IA

Foi usada ajuda de IA na implementação e revisão da entidade Jogos. A IA foi usada em client/src/entities/jogos/api.js, JogoList.vue, JogoDetail.vue, JogoEdit.vue, JogoForm.vue, server/src/entities/jogos/model.js, server/src/entities/jogos/router.js e nos dados iniciais server/data/jogos.json. A integração com a estrutura partilhada foi revista em client/src/router.js, client/src/App.vue, server/src/app.js, server/src/seed.js e README.md. O build e a execução no browser devem ser confirmados localmente antes da entrega.
