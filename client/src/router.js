import { createRouter, createWebHistory } from 'vue-router'
import Home from './Home.vue'
import JogadorList from './entities/jogadores/JogadorList.vue'
import JogadorDetail from './entities/jogadores/JogadorDetail.vue'
import JogadorEdit from './entities/jogadores/JogadorEdit.vue'
import EquipaList from './entities/equipas/EquipaList.vue'
import EquipaDetail from './entities/equipas/EquipaDetail.vue'
import EquipaEdit from './entities/equipas/EquipaEdit.vue'
import LigaList from './entities/ligas/LigaList.vue'
import LigaDetail from './entities/ligas/LigaDetail.vue'
import LigaEdit from './entities/ligas/LigaEdit.vue'
import JogoList from './entities/jogos/JogoList.vue'
import JogoDetail from './entities/jogos/JogoDetail.vue'
import JogoEdit from './entities/jogos/JogoEdit.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/jogadores', component: JogadorList },
  { path: '/jogadores/new', component: JogadorEdit },
  { path: '/jogadores/:id/edit', component: JogadorEdit },
  { path: '/jogadores/:id', component: JogadorDetail },
  { path: '/equipas', component: EquipaList },
  { path: '/equipas/new', component: EquipaEdit },
  { path: '/equipas/:id/edit', component: EquipaEdit },
  { path: '/equipas/:id', component: EquipaDetail },
  { path: '/ligas', component: LigaList },
  { path: '/ligas/new', component: LigaEdit },
  { path: '/ligas/:id/edit', component: LigaEdit },
  { path: '/ligas/:id', component: LigaDetail },
  { path: '/jogos', component: JogoList },
  { path: '/jogos/new', component: JogoEdit },
  { path: '/jogos/:id/edit', component: JogoEdit },
  { path: '/jogos/:id', component: JogoDetail },
]

export default createRouter({ history: createWebHistory(), routes })
