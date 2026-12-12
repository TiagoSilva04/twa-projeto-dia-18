<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { get, create, update } from './api.js'
import { list as listarEquipas } from '../equipas/api.js'
import JogoForm from './JogoForm.vue'

const route = useRoute()
const router = useRouter()
const equipas = ref([])
const erroEquipas = ref('')
const errosServidor = ref({})
const erroGuardar = ref('')
const aGuardar = ref(false)
const { data, loading, error, retry } = useLoad(async () => {
  if (!route.params.id) return {}
  return get(route.params.id)
})
async function carregarEquipas() {
  try {
    const resposta = await listarEquipas(1, '')
    equipas.value = resposta.items || []
  } catch (err) {
    erroEquipas.value = 'Não foi possível carregar as equipas: ' + err.message
  }
}
carregarEquipas()
watch(() => route.params.id, () => {
  errosServidor.value = {}
  erroGuardar.value = ''
})
async function guardar(valores) {
  aGuardar.value = true
  errosServidor.value = {}
  erroGuardar.value = ''
  try {
    const nomeEquipa = id => equipas.value.find(e => e._id === id)?.nome || ''
    const payload = {
      ...valores,
      equipaCasa: nomeEquipa(valores.equipaCasa),
      equipaVisitante: nomeEquipa(valores.equipaVisitante),
      resultadoCasa: valores.resultadoCasa === '' ? null : Number(valores.resultadoCasa),
      resultadoVisitante: valores.resultadoVisitante === '' ? null : Number(valores.resultadoVisitante),
    }
    const jogo = route.params.id ? await update(route.params.id, payload) : await create(payload)
    await router.push('/jogos/' + jogo._id)
  } catch (err) {
    errosServidor.value = err.campos || {}
    if (!Object.keys(errosServidor.value).length) erroGuardar.value = err.message
  } finally {
    aGuardar.value = false
  }
}
</script>

<template>
  <main>
    <RouterLink to="/jogos">← Todos os jogos</RouterLink>
    <h1>{{ route.params.id ? 'Editar jogo' : 'Novo jogo' }}</h1>
    <p v-if="loading" role="status">A carregar jogo…</p>
    <p v-else-if="error" role="alert">{{ error }} <button @click="retry">Tentar novamente</button></p>
    <p v-else-if="erroEquipas" role="alert">{{ erroEquipas }}</p>
    <JogoForm v-else :key="route.params.id || 'novo'" :inicial="{
      nome: data.nome || '',
      dataJogo: data.dataJogo ? new Date(data.dataJogo).toISOString().slice(0, 10) : '',
      hora: data.hora || '',
      modalidade: data.modalidade || 'Soccer',
      estado: data.estado || 'Agendado',
      equipaCasa: data.equipaCasa?._id || '',
      equipaVisitante: data.equipaVisitante?._id || '',
      liga: data.liga?.nome || '',
      resultadoCasa: data.resultadoCasa ?? '',
      resultadoVisitante: data.resultadoVisitante ?? '',
      local: data.local || '',
      descricao: data.descricao || '',
    }" :equipas="equipas" :erros-servidor="errosServidor" :a-guardar="aGuardar" @save="guardar" />
    <p v-if="erroGuardar" role="alert">{{ erroGuardar }}</p>
    <RouterLink to="/jogos">Cancelar</RouterLink>
  </main>
</template>
