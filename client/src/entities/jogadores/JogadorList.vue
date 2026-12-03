<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { list } from './api.js'

const route = useRoute()
const pesquisa = ref(String(route.query.q || ''))
const { data, loading, error, retry } = useLoad(() => list(1, String(route.query.q || '')))
</script>

<template>
  <h1>Jogadores</h1>
  <RouterLink to="/jogadores/new">Novo jogador</RouterLink>
  <form @submit.prevent="$router.push({ query: pesquisa ? { q: pesquisa } : {} })">
    <label>Nome <input v-model.trim="pesquisa" type="search"></label>
    <button>Pesquisar</button>
  </form>
  <p v-if="loading">A carregar jogadores…</p>
  <p v-else-if="error" role="alert">{{ error }} <button @click="retry">Tentar novamente</button></p>
  <p v-else-if="!data.items.length">Nenhum jogador encontrado.</p>
  <ul v-else>
    <li v-for="item in data.items" :key="item._id">
      <RouterLink :to="'/jogadores/' + item._id">{{ item.nome }}</RouterLink>
      <span v-if="item.local"> (local)</span>
    </li>
  </ul>
</template>
