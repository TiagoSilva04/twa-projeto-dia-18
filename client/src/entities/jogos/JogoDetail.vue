<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { get } from './api.js'
import { useLoad } from '../../composables/useLoad.js'

const route = useRoute()
const { data: jogo, loading, error, retry } = useLoad(() => get(route.params.id))
function dataFormatada(data) {
  return data ? new Date(data + 'T00:00:00').toLocaleDateString('pt-PT') : 'Por confirmar'
}
</script>

<template>
  <main>
    <p v-if="loading" role="status">A carregar jogo…</p>
    <section v-else-if="error" role="alert">
      <p>{{ error }}</p><button @click="retry">Tentar novamente</button>
    </section>
    <article v-else-if="jogo">
      <RouterLink to="/jogos">← Todos os jogos</RouterLink>
      <p v-if="jogo.localCriado" class="local-tag">Jogo local</p>
      <h1>{{ jogo.nome }}</h1>
      <img v-if="jogo.imagem" :src="jogo.imagem" :alt="'Imagem de ' + jogo.nome" style="max-width: 100%; height: auto">
      <dl>
        <dt>Data</dt><dd>{{ dataFormatada(jogo.data) }}</dd>
        <dt>Hora</dt><dd>{{ jogo.hora || 'Por confirmar' }}</dd>
        <dt>Modalidade</dt><dd>{{ jogo.modalidade || '—' }}</dd>
        <dt>Liga</dt><dd>{{ jogo.liga || '—' }}</dd>
        <dt>Época</dt><dd>{{ jogo.temporada || '—' }}</dd>
        <dt>Casa</dt><dd>{{ jogo.equipaCasa || '—' }}</dd>
        <dt>Visitante</dt><dd>{{ jogo.equipaFora || '—' }}</dd>
        <dt>Resultado</dt><dd>{{ jogo.resultadoCasa ?? '—' }} – {{ jogo.resultadoFora ?? '—' }}</dd>
        <dt>Estádio</dt><dd>{{ jogo.local || '—' }}</dd>
        <dt>Estado</dt><dd>{{ jogo.estado || '—' }}</dd>
      </dl>
      <p v-if="jogo.descricao">{{ jogo.descricao }}</p>
    </article>
  </main>
</template>
