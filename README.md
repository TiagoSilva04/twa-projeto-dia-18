# TWA 2026/27 — projeto · project template

**Tecnologias Web Avançadas** · Licenciatura em Engenharia Informática · ISLA Gaia · 2026/27 · David Vaz ([@davidmgvaz](https://github.com/davidmgvaz))

**PT** — Repositório inicial do projeto de grupo. Cria o vosso a partir dele com **Use this template** (nome `twa-projeto-<dia|noite>-<nn>`, **privado**, com `davidmgvaz` como colaborador) e preencham a secção **Grupo** abaixo até **domingo 18/10**.
**EN** — Starter repository for the group project. Create yours from it with **Use this template** (name it `twa-projeto-<dia|noite>-<nn>`, **private**, with `davidmgvaz` as collaborator) and fill in the **Group** section below by **Sunday 18/10**.

## Grupo · Group

**Turma:** Dia

| Membro · Member | Nº | Entidade · Entity | Endpoints da API pública (lista · um item) · Public API endpoints (list · one item) |
|---|---|---|---|
| Tiago Silva | a22409037 | Equipas | … |
| Eduardo Sousa | a22409045 | Jogadores | `searchplayers.php?p=...` · `lookupplayer.php?id=...` |
| Diogo Costa | a22409971 | Ligas | … |
| Diogo Silva | a22410741 |Jogos | … |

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

Abrir o endereço indicado pelo Vite (habitualmente `http://localhost:5173`) e escolher **Jogadores**. Para testar o formulário, usar a equipa **Seleção de Portugal**, criada pelo seed. O servidor guarda a referência à equipa e devolve o nome no detalhe. O modelo mínimo `Equipa` usa a coleção `equipas` e deve ser integrado com o modelo do Tiago quando a funcionalidade de Equipas entrar no projeto.

## API de Jogadores

| Método | Endpoint | Resultado |
|---|---|---|
| GET | `/api/jogadores?page=1&q=Ronaldo` | Lista paginada, com pesquisa por nome |
| GET | `/api/jogadores/:id` | Jogador com os dados da equipa |
| POST | `/api/jogadores` | Cria o jogador e devolve 201 |
| PUT | `/api/jogadores/:id` | Atualiza o jogador e devolve 200 |
| DELETE | `/api/jogadores/:id` | Elimina o jogador e devolve 204 |

No POST e no PUT, enviar um JSON com `nome`, `posicao`, `nacionalidade` e `equipa` (nome da equipa existente). Os erros de validação devolvem 400 com mensagens por campo. Os IDs mal formados ou inexistentes devolvem 404.

## Quem fez o quê

| Membro | Entidade | Contribuição nesta versão |
|---|---|---|
| Eduardo Sousa | Jogadores | Ecrãs Vue, rotas, API CRUD, modelo Mongoose e dados iniciais. Base do servidor e ligação ao Vite para testar esta entidade. |
| Tiago Silva | Equipas | Entidade atribuída. Nesta versão está incluído o modelo mínimo usado pela relação de Jogadores. |
| Diogo Costa | Ligas | Entidade atribuída. |
| Diogo Silva | Jogos | Entidade atribuída. |

## O que corrigimos do M1

Substituímos os itens de exemplo pelos ecrãs de Jogadores e ligámos as rotas à navegação. A versão M2 passou a ler e guardar dados pela API local. O seed carrega uma amostra de jogadores da Seleção de Portugal, preparada em `server/data/jogadores.json`.

## Declaração de IA

Foi usado o ChatGPT para implementar os ecrãs e a API de Jogadores, a configuração do servidor, o seed e os passos de arranque neste README. Foi verificada a compilação com `npm run build`. Com MongoDB local, foram testados o seed duas vezes, os cinco métodos da API através do proxy do Vite, a pesquisa e paginação, a relação com Equipas, as respostas 400 e 404 e a persistência após reiniciar o servidor.
