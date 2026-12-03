<script setup>
import { useRoute } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { get } from './api.js'

const route = useRoute()
const { data: jogador, loading, error, retry } = useLoad(() => get(route.params.id))
</script>

<template>
  <RouterLink to="/jogadores">Voltar aos jogadores</RouterLink>
  <p v-if="loading">A carregar jogador…</p>
  <p v-else-if="error" role="alert">{{ error }} <button @click="retry">Tentar novamente</button></p>
  <article v-else>
    <h1>{{ jogador.nome }}</h1>
    <dl>
      <dt>Posição</dt><dd>{{ jogador.posicao || '—' }}</dd>
      <dt>Nacionalidade</dt><dd>{{ jogador.nacionalidade || '—' }}</dd>
      <dt>Equipa</dt><dd>{{ jogador.equipa?.nome || '—' }}</dd>
    </dl>
  </article>
</template>
