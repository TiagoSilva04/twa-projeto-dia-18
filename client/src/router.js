import { createRouter, createWebHistory } from 'vue-router'
import Home from './Home.vue'
import JogadorList from './entities/jogadores/JogadorList.vue'
import JogadorDetail from './entities/jogadores/JogadorDetail.vue'
import JogadorEdit from './entities/jogadores/JogadorEdit.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/jogadores', component: JogadorList },
  { path: '/jogadores/new', component: JogadorEdit },
  { path: '/jogadores/:id/edit', component: JogadorEdit },
  { path: '/jogadores/:id', component: JogadorDetail },
]

export default createRouter({ history: createWebHistory(), routes })
