<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { useOnline } from '../../composables/useOnline.js'
import JogadorForm from './JogadorForm.vue'
import { create, get, update } from './api.js'

const route = useRoute()
const router = useRouter()
const online = useOnline()
const errosServidor = ref({})
const erroGuardar = ref('')
const aGuardar = ref(false)
const { data, loading, error, retry } = useLoad(async () => {
  if (!route.params.id) return {}
  const jogador = await get(route.params.id)
  return {
    nome: jogador.nome,
    posicao: jogador.posicao,
    nacionalidade: jogador.nacionalidade,
    equipa: jogador.equipa?.nome || '',
  }
})

watch(() => route.params.id, () => {
  errosServidor.value = {}
  erroGuardar.value = ''
})

async function guardar(dados) {
  aGuardar.value = true
  errosServidor.value = {}
  erroGuardar.value = ''
  try {
    const jogador = route.params.id ? await update(route.params.id, dados) : await create(dados)
    await router.push('/jogadores/' + jogador._id)
  } catch (err) {
    errosServidor.value = err.campos || {}
    if (!Object.keys(errosServidor.value).length) {
      erroGuardar.value = navigator.onLine ? err.message
        : 'Sem rede: o jogador não foi guardado. Tenta outra vez quando houver ligação.'
    }
  } finally {
    aGuardar.value = false
  }
}
</script>

<template>
  <h1>{{ route.params.id ? 'Editar jogador' : 'Novo jogador' }}</h1>
  <p v-if="loading">A carregar jogador…</p>
  <p v-else-if="error" role="alert">
    {{ online ? error : 'Sem rede: não é possível editar agora.' }}
    <button @click="retry">Tentar novamente</button>
  </p>
  <JogadorForm v-else :key="route.params.id || 'novo'" :inicial="data"
    :erros-servidor="errosServidor" :a-guardar="aGuardar" @save="guardar" />
  <p v-if="erroGuardar" role="alert">{{ erroGuardar }}</p>
  <RouterLink to="/jogadores">Cancelar</RouterLink>
</template>
