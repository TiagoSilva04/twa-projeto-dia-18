<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { useOnline } from '../../composables/useOnline.js'
import { get, remove } from './api.js'

const route = useRoute()
const online = useOnline()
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
    erroApagar.value = navigator.onLine ? err.message : 'Sem rede: não foi possível apagar o jogador.'
  } finally {
    aApagar.value = false
  }
}
</script>

<template>
  <RouterLink to="/jogadores">Voltar aos jogadores</RouterLink>
  <p v-if="loading">A carregar jogador…</p>
  <p v-else-if="error" role="alert">
    {{ online ? error : 'Sem rede: este jogador ainda não foi aberto neste dispositivo.' }}
    <button @click="retry">Tentar novamente</button>
  </p>
  <article v-else>
    <h1>{{ jogador.nome }}</h1>
    <dl>
      <dt>Posição</dt><dd>{{ jogador.posicao || '—' }}</dd>
      <dt>Nacionalidade</dt><dd>{{ jogador.nacionalidade || '—' }}</dd>
      <dt>Equipa</dt><dd>{{ jogador.equipa?.nome || '—' }}</dd>
    </dl>
    <RouterLink v-if="online" :to="'/jogadores/' + jogador._id + '/edit'">Editar</RouterLink>
    <button :disabled="aApagar || !online" @click="apagar">Apagar</button>
    <p v-if="!online">Sem rede: só podes consultar. Editar e apagar voltam quando houver ligação.</p>
    <p v-if="erroApagar" role="alert">{{ erroApagar }}</p>
  </article>
</template>
