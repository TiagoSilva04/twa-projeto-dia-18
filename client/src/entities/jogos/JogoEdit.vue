<script setup>
import { reactive, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { get, create, update } from './api.js'
import { list as listarEquipas } from '../equipas/api.js'

const route = useRoute()
const router = useRouter()
const equipas = ref([])
const errosServidor = ref({})
const erroGuardar = ref('')
const aGuardar = ref(false)
const valores = reactive({
  nome: '', dataJogo: '', hora: '', modalidade: 'Soccer', estado: 'Agendado',
  equipaCasa: '', equipaVisitante: '', liga: 'Premier League',
  resultadoCasa: '', resultadoVisitante: '', local: '', descricao: '',
})
const { data, loading, error, retry } = useLoad(async () => {
  if (!route.params.id || route.params.id === 'new') return null
  return get(route.params.id)
})
async function carregarEquipas() {
  const resposta = await listarEquipas(1, '')
  equipas.value = resposta.items || []
}
carregarEquipas().catch(err => { erroGuardar.value = 'Não foi possível carregar as equipas: ' + err.message })
watch(data, jogo => {
  if (!jogo) return
  Object.assign(valores, {
    nome: jogo.nome || '',
    dataJogo: jogo.dataJogo ? new Date(jogo.dataJogo).toISOString().slice(0, 10) : '',
    hora: jogo.hora || '',
    modalidade: jogo.modalidade || 'Soccer',
    estado: jogo.estado || 'Agendado',
    equipaCasa: jogo.equipaCasa?._id || '',
    equipaVisitante: jogo.equipaVisitante?._id || '',
    liga: jogo.liga?.nome || '',
    resultadoCasa: jogo.resultadoCasa ?? '',
    resultadoVisitante: jogo.resultadoVisitante ?? '',
    local: jogo.local || '',
    descricao: jogo.descricao || '',
  })
}, { immediate: true })
async function guardar() {
  aGuardar.value = true; errosServidor.value = {}; erroGuardar.value = ''
  try {
    const nomeEquipa = id => equipas.value.find(e => e._id === id)?.nome || ''
    const payload = {
      ...valores,
      equipaCasa: nomeEquipa(valores.equipaCasa),
      equipaVisitante: nomeEquipa(valores.equipaVisitante),
      resultadoCasa: valores.resultadoCasa === '' ? null : Number(valores.resultadoCasa),
      resultadoVisitante: valores.resultadoVisitante === '' ? null : Number(valores.resultadoVisitante),
    }
    const jogo = route.params.id && route.params.id !== 'new'
      ? await update(route.params.id, payload)
      : await create(payload)
    await router.push('/jogos/' + jogo._id)
  } catch (err) {
    errosServidor.value = err.campos || {}
    if (!Object.keys(errosServidor.value).length) erroGuardar.value = err.message
  } finally { aGuardar.value = false }
}
</script>

<template>
  <main>
    <RouterLink to="/jogos">← Todos os jogos</RouterLink>
    <h1>{{ route.params.id && route.params.id !== 'new' ? 'Editar jogo' : 'Novo jogo' }}</h1>
    <p v-if="loading" role="status">A carregar jogo…</p>
    <p v-else-if="error" role="alert">{{ error }} <button @click="retry">Tentar novamente</button></p>
    <form v-else @submit.prevent="guardar">
      <p><label for="nome">Nome do jogo</label><input id="nome" v-model.trim="valores.nome" required minlength="3" maxlength="150"><span v-if="errosServidor.nome" role="alert">{{ errosServidor.nome }}</span></p>
      <p><label for="dataJogo">Data</label><input id="dataJogo" v-model="valores.dataJogo" type="date" required><span v-if="errosServidor.dataJogo" role="alert">{{ errosServidor.dataJogo }}</span></p>
      <p><label for="hora">Hora</label><input id="hora" v-model="valores.hora" type="time"><span v-if="errosServidor.hora" role="alert">{{ errosServidor.hora }}</span></p>
      <p><label for="modalidade">Modalidade</label><input id="modalidade" v-model.trim="valores.modalidade" required maxlength="60"><span v-if="errosServidor.modalidade" role="alert">{{ errosServidor.modalidade }}</span></p>
      <p><label for="estado">Estado</label><select id="estado" v-model="valores.estado"><option>Agendado</option><option>Em curso</option><option>Terminado</option><option>Adiado</option><option>Cancelado</option></select><span v-if="errosServidor.estado" role="alert">{{ errosServidor.estado }}</span></p>
      <p><label for="equipaCasa">Equipa da casa</label><select id="equipaCasa" v-model="valores.equipaCasa" required><option value="" disabled>Seleciona uma equipa</option><option v-for="equipa in equipas" :key="equipa._id" :value="equipa._id">{{ equipa.nome }}</option></select><span v-if="errosServidor.equipaCasa" role="alert">{{ errosServidor.equipaCasa }}</span></p>
      <p><label for="equipaVisitante">Equipa visitante</label><select id="equipaVisitante" v-model="valores.equipaVisitante" required><option value="" disabled>Seleciona uma equipa</option><option v-for="equipa in equipas" :key="equipa._id" :value="equipa._id">{{ equipa.nome }}</option></select><span v-if="errosServidor.equipaVisitante" role="alert">{{ errosServidor.equipaVisitante }}</span></p>
      <p><label for="liga">Liga (opcional)</label><input id="liga" v-model.trim="valores.liga" maxlength="100"><span v-if="errosServidor.liga" role="alert">{{ errosServidor.liga }}</span></p>
      <p><label for="resultadoCasa">Resultado casa (opcional)</label><input id="resultadoCasa" v-model="valores.resultadoCasa" type="number" min="0" max="99"><span v-if="errosServidor.resultadoCasa" role="alert">{{ errosServidor.resultadoCasa }}</span></p>
      <p><label for="resultadoVisitante">Resultado visitante (opcional)</label><input id="resultadoVisitante" v-model="valores.resultadoVisitante" type="number" min="0" max="99"><span v-if="errosServidor.resultadoVisitante" role="alert">{{ errosServidor.resultadoVisitante }}</span></p>
      <p><label for="local">Estádio/local</label><input id="local" v-model.trim="valores.local" maxlength="120"><span v-if="errosServidor.local" role="alert">{{ errosServidor.local }}</span></p>
      <p><label for="descricao">Descrição</label><textarea id="descricao" v-model.trim="valores.descricao" maxlength="2000"></textarea><span v-if="errosServidor.descricao" role="alert">{{ errosServidor.descricao }}</span></p>
      <p v-if="errosServidor.body" role="alert">{{ errosServidor.body }}</p>
      <p v-if="erroGuardar" role="alert">{{ erroGuardar }}</p>
      <button :disabled="aGuardar || !equipas.length">{{ aGuardar ? 'A guardar…' : 'Guardar' }}</button>
      <RouterLink to="/jogos">Cancelar</RouterLink>
    </form>
  </main>
</template>
