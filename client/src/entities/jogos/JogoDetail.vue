<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { get, remove } from './api.js'
import { useLoad } from '../../composables/useLoad.js'

const route = useRoute()
const router = useRouter()
const aApagar = ref(false)
const erroApagar = ref('')
const { data: jogo, loading, error, retry } = useLoad(() => get(route.params.id))
function dataFormatada(valor) {
  return new Date(valor).toLocaleString('pt-PT', { dateStyle: 'long', timeStyle: 'short' })
}
async function apagar() {
  if (!window.confirm('Queres apagar este jogo?')) return
  aApagar.value = true
  erroApagar.value = ''
  try {
    await remove(route.params.id)
    await router.push('/jogos')
  } catch (err) {
    erroApagar.value = err.message
  } finally {
    aApagar.value = false
  }
}
</script>

<template>
  <main>
    <p v-if="loading" role="status">A carregar jogo…</p>
    <section v-else-if="error" role="alert"><p>{{ error }}</p><button @click="retry">Tentar novamente</button></section>
    <article v-else-if="jogo">
      <RouterLink to="/jogos">← Todos os jogos</RouterLink>
      <h1>{{ jogo.equipaCasa?.nome }} vs {{ jogo.equipaFora?.nome }}</h1>
      <dl>
        <dt>Data</dt><dd>{{ dataFormatada(jogo.dataJogo) }}</dd>
        <dt>Hora</dt><dd>{{ jogo.hora || '—' }}</dd>
        <dt>Modalidade</dt><dd>{{ jogo.modalidade }}</dd>
        <dt>Estado</dt><dd>{{ jogo.estado }}</dd>
        <dt>Resultado</dt><dd>{{ jogo.resultadoCasa ?? '—' }} – {{ jogo.resultadoFora ?? '—' }}</dd>
        <dt>Liga</dt><dd>{{ jogo.liga?.nome || '—' }}</dd>
        <dt>Local</dt><dd>{{ jogo.local || '—' }}</dd>
      </dl>
      <p v-if="jogo.descricao">{{ jogo.descricao }}</p>
      <p><RouterLink :to="'/jogos/' + jogo._id + '/edit'">Editar</RouterLink> <button :disabled="aApagar" @click="apagar">Apagar</button></p>
      <p v-if="erroApagar" role="alert">{{ erroApagar }}</p>
    </article>
  </main>
</template>
