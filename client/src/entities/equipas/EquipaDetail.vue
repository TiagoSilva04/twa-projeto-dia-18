<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { get, remove } from './api.js'
import { useLoad } from '../../composables/useLoad.js'

const route = useRoute()
const { data: equipa, loading, error, retry } = useLoad(() => get(route.params.id))
const confirmacao = computed(() => equipa.value?.jogadores?.length
  ? `A equipa tem ${equipa.value.jogadores.length} jogador(es) associado(s) e não pode ser apagada.`
  : 'Apagar esta equipa?')

async function apagar() {
  if (!window.confirm(confirmacao.value) || equipa.value?.jogadores?.length) return
  try { await remove(route.params.id); window.location.assign('/equipas') }
  catch (err) { window.alert(err.message) }
}
</script>

<template>
  <main>
    <p v-if="loading" role="status">A carregar equipa…</p>
    <section v-else-if="error" role="alert"><p>{{ error }}</p><button @click="retry">Tentar novamente</button></section>
    <article v-else-if="equipa">
      <RouterLink to="/equipas">← Todas as equipas</RouterLink>
      <h1>{{ equipa.nome }}</h1>
      <p v-for="(valor, rotulo) in { País: equipa.pais, Competição: equipa.competicao, Modalidade: equipa.modalidade, Estádio: equipa.estadio, 'Ano de formação': equipa.anoFormacao }" :key="rotulo" v-show="valor"><strong>{{ rotulo }}:</strong> {{ valor }}</p>
      <p v-if="equipa.descricao">{{ equipa.descricao }}</p>
      <p><RouterLink :to="`/equipas/${equipa._id}/edit`">Editar</RouterLink> <button @click="apagar">Apagar</button></p>
      <h2>Jogadores associados</h2>
      <p v-if="!equipa.jogadores?.length">Ainda sem jogadores associados.</p>
      <ul v-else><li v-for="jogador in equipa.jogadores" :key="jogador._id">{{ jogador.nome }}</li></ul>
    </article>
  </main>
</template>
