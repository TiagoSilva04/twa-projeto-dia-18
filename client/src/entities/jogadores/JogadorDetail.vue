<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { get, remove } from './api.js'

const route = useRoute()
const router = useRouter()
const aApagar = ref(false)
const erroApagar = ref('')
const { data: jogador, loading, error, retry } = useLoad(() => get(route.params.id))
async function apagar() {
  if (!window.confirm('Queres apagar este jogador?')) return
  aApagar.value = true
  erroApagar.value = ''
  try {
    await remove(route.params.id)
    await router.push('/jogadores')
  } catch (err) {
    erroApagar.value = err.message
  } finally {
    aApagar.value = false
  }
}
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
    <RouterLink :to="'/jogadores/' + jogador._id + '/edit'">Editar</RouterLink>
    <button :disabled="aApagar" @click="apagar">Apagar</button>
    <p v-if="erroApagar" role="alert">{{ erroApagar }}</p>
  </article>
</template>
