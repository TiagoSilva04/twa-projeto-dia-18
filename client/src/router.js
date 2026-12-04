import { createRouter, createWebHistory } from 'vue-router'
import Home from './Home.vue'
import JogadorList from './entities/jogadores/JogadorList.vue'
import JogadorDetail from './entities/jogadores/JogadorDetail.vue'
import JogadorEdit from './entities/jogadores/JogadorEdit.vue'
import EquipaList from './entities/equipas/EquipaList.vue'
import EquipaDetail from './entities/equipas/EquipaDetail.vue'
import EquipaEdit from './entities/equipas/EquipaEdit.vue'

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
]

export default createRouter({ history: createWebHistory(), routes })
