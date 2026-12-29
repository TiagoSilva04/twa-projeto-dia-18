<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { useOnline } from '../../composables/useOnline.js'
import { list } from './api.js'

// Última pesquisa guardada no dispositivo (localStorage), para sobreviver a um F5.
const CHAVE = 'jogadores.ultimaPesquisa'
function lerUltima() {
  try { return localStorage.getItem(CHAVE) || '' } catch { return '' }
}
function guardarUltima(texto) {
  try {
    if (texto) localStorage.setItem(CHAVE, texto)
    else localStorage.removeItem(CHAVE)
  } catch { /* sem localStorage: a pesquisa funciona na mesma */ }
}

const route = useRoute()
const router = useRouter()
const online = useOnline()
const pesquisa = ref(String(route.query.q || lerUltima()))
function pesquisar() {
  guardarUltima(pesquisa.value)
  router.push({ query: pesquisa.value ? { q: pesquisa.value } : {} })
}
watch(() => route.query.q, q => { pesquisa.value = String(q || '') })
const { data, loading, error, retry } = useLoad(() =>
  list(String(route.query.page || '1'), String(route.query.q || '')))
</script>

<template>
  <h1>Jogadores</h1>
  <RouterLink to="/jogadores/new">Novo jogador</RouterLink>
  <form @submit.prevent="pesquisar">
    <label>Nome <input v-model.trim="pesquisa" type="search"></label>
    <button>Pesquisar</button>
  </form>
  <p v-if="loading">A carregar jogadores…</p>
  <p v-else-if="error" role="alert">
    {{ online ? error : 'Sem rede: esta lista ainda não foi aberta neste dispositivo.' }}
    <button @click="retry">Tentar novamente</button>
  </p>
  <p v-else-if="!data.items.length">Nenhum jogador encontrado.</p>
  <ul v-else>
    <li v-for="item in data.items" :key="item._id">
      <RouterLink :to="'/jogadores/' + item._id">{{ item.nome }}</RouterLink>
    </li>
  </ul>
  <nav v-if="!loading && !error && data?.pages > 1" aria-label="Paginação">
    <RouterLink v-if="data.page > 1" :to="{ query: { ...route.query, page: data.page - 1 } }">Anterior</RouterLink>
    <span>Página {{ data.page }} de {{ data.pages }}</span>
    <RouterLink v-if="data.page < data.pages" :to="{ query: { ...route.query, page: data.page + 1 } }">Seguinte</RouterLink>
  </nav>
</template>
