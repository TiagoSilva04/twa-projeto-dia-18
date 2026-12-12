<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { list } from './api.js'
import { useLoad } from '../../composables/useLoad.js'

const pesquisa = ref('')
const termo = ref('')
const { data: jogos, loading, error, retry } = useLoad(() => list(termo.value))
function pesquisar() { termo.value = pesquisa.value }
function dataFormatada(data) {
  if (!data) return 'Data por confirmar'
  return new Date(data + 'T00:00:00').toLocaleDateString('pt-PT')
}
</script>

<template>
  <main>
    <header class="entity-heading">
      <div><h1>Jogos</h1><p>Calendário de jogos da Premier League · TheSportsDB.</p></div>
      <RouterLink class="button" to="/jogos/new">Criar jogo</RouterLink>
    </header>
    <form @submit.prevent="pesquisar">
      <label>Pesquisar <input v-model.trim="pesquisa" type="search" placeholder="Equipa, jogo ou estádio"></label>
      <button>Pesquisar</button>
    </form>
    <p v-if="loading" role="status">A carregar jogos…</p>
    <section v-else-if="error" role="alert">
      <p>Não foi possível carregar os jogos: {{ error }}</p>
      <button @click="retry">Tentar novamente</button>
    </section>
    <p v-else-if="!jogos?.length">Não foram encontrados jogos.</p>
    <ul v-else class="entity-list">
      <li v-for="jogo in jogos" :key="jogo.id">
        <RouterLink :to="'/jogos/' + jogo.id">
          <strong>{{ jogo.equipaCasa }} vs {{ jogo.equipaFora }}</strong>
          <span>{{ dataFormatada(jogo.data) }} · {{ jogo.hora || 'Hora por confirmar' }} · {{ jogo.liga }}</span>
          <span v-if="jogo.resultadoCasa !== null && jogo.resultadoCasa !== undefined">{{ jogo.resultadoCasa }} – {{ jogo.resultadoFora }}</span>
          <span v-if="jogo.localCriado" class="local-tag">Local</span>
        </RouterLink>
      </li>
    </ul>
  </main>
</template>
