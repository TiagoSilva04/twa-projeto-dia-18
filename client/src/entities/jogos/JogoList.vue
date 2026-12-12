<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { list } from './api.js'
import { useLoad } from '../../composables/useLoad.js'

const route = useRoute()
const router = useRouter()
const pesquisa = ref(String(route.query.q || ''))
watch(() => route.query.q, q => { pesquisa.value = String(q || '') })
const { data, loading, error, retry } = useLoad(() =>
  list(String(route.query.page || '1'), String(route.query.q || '')))
function pesquisar() {
  router.push({ query: pesquisa.value ? { q: pesquisa.value } : {} })
}
function dataFormatada(valor) {
  return new Date(valor).toLocaleDateString('pt-PT')
}
</script>

<template>
  <main>
    <header class="entity-heading">
      <div><h1>Jogos</h1><p>Calendário e resultados de jogos.</p></div>
      <RouterLink class="button" to="/jogos/new">Criar jogo</RouterLink>
    </header>
    <form @submit.prevent="pesquisar">
      <label>Pesquisar <input v-model.trim="pesquisa" type="search" placeholder="Jogo, equipa, liga ou estado"></label>
      <button>Pesquisar</button>
    </form>
    <p v-if="loading" role="status">A carregar jogos…</p>
    <section v-else-if="error" role="alert"><p>{{ error }}</p><button @click="retry">Tentar novamente</button></section>
    <p v-else-if="!data?.items?.length">Não foram encontrados jogos.</p>
    <template v-else>
      <ul class="entity-list">
        <li v-for="jogo in data.items" :key="jogo._id">
          <RouterLink :to="'/jogos/' + jogo._id">
            <strong>{{ jogo.equipaCasa?.nome || 'Equipa por definir' }} vs {{ jogo.equipaFora?.nome || 'Equipa por definir' }}</strong>
            <span>{{ dataFormatada(jogo.dataJogo) }} · {{ jogo.hora || 'Hora por definir' }} · {{ jogo.estado }}</span>
            <span v-if="jogo.resultadoCasa !== undefined && jogo.resultadoFora !== undefined">Resultado: {{ jogo.resultadoCasa }}–{{ jogo.resultadoFora }}</span>
            <span>{{ jogo.liga?.nome || jogo.nome }}</span>
          </RouterLink>
        </li>
      </ul>
      <nav class="pagination" aria-label="Paginação">
        <RouterLink v-if="data.page > 1" :to="{ query: { ...route.query, page: data.page - 1 } }">Anterior</RouterLink>
        <span>Página {{ data.page }} de {{ data.pages }}</span>
        <RouterLink v-if="data.page < data.pages" :to="{ query: { ...route.query, page: data.page + 1 } }">Seguinte</RouterLink>
      </nav>
    </template>
  </main>
</template>
