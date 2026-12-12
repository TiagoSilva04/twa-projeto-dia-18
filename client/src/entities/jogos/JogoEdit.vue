<script setup>
import { reactive, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { create, get, update } from './api.js'

const route = useRoute()
const router = useRouter()
const errosServidor = ref({})
const erroGuardar = ref('')
const aGuardar = ref(false)
const { data, loading, error, retry } = useLoad(async () => {
  if (!route.params.id) return {}
  const jogo = await get(route.params.id)
  return {
    ...jogo,
    dataJogo: jogo.dataJogo ? new Date(jogo.dataJogo).toISOString().slice(0, 10) : '',
    equipaCasa: jogo.equipaCasa?.nome || '',
    equipaFora: jogo.equipaFora?.nome || '',
    liga: jogo.liga?.nome || '',
    resultadoCasa: jogo.resultadoCasa ?? '',
    resultadoFora: jogo.resultadoFora ?? '',
  }
})
const valores = reactive({
  nome: '', dataJogo: '', hora: '', modalidade: 'Soccer', estado: 'Agendado',
  equipaCasa: '', equipaFora: '', liga: '', resultadoCasa: '', resultadoFora: '',
  local: '', descricao: '',
})
watch(data, jogo => { if (jogo) Object.assign(valores, valores, jogo) }, { immediate: true })
watch(() => route.params.id, () => { errosServidor.value = {}; erroGuardar.value = '' })

async function guardar() {
  aGuardar.value = true
  errosServidor.value = {}
  erroGuardar.value = ''
  try {
    const payload = { ...valores }
    if (payload.resultadoCasa === '') payload.resultadoCasa = null
    if (payload.resultadoFora === '') payload.resultadoFora = null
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
    <h1>{{ route.params.id ? 'Editar jogo' : 'Novo jogo' }}</h1>
    <p v-if="loading" role="status">A carregar jogo…</p>
    <p v-else-if="error" role="alert">{{ error }} <button @click="retry">Tentar novamente</button></p>
    <form v-else @submit.prevent="guardar">
      <p><label for="nome">Nome do jogo</label><input id="nome" v-model.trim="valores.nome" required minlength="3" maxlength="150" :aria-invalid="Boolean(errosServidor.nome)"><span v-if="errosServidor.nome" role="alert">{{ errosServidor.nome }}</span></p>
      <p><label for="dataJogo">Data</label><input id="dataJogo" v-model="valores.dataJogo" type="date" required :aria-invalid="Boolean(errosServidor.dataJogo)"><span v-if="errosServidor.dataJogo" role="alert">{{ errosServidor.dataJogo }}</span></p>
      <p><label for="hora">Hora</label><input id="hora" v-model="valores.hora" type="time"><span v-if="errosServidor.hora" role="alert">{{ errosServidor.hora }}</span></p>
      <p><label for="modalidade">Modalidade</label><input id="modalidade" v-model.trim="valores.modalidade" required maxlength="60"><span v-if="errosServidor.modalidade" role="alert">{{ errosServidor.modalidade }}</span></p>
      <p><label for="estado">Estado</label><select id="estado" v-model="valores.estado"><option>Agendado</option><option>Em curso</option><option>Terminado</option><option>Adiado</option><option>Cancelado</option></select><span v-if="errosServidor.estado" role="alert">{{ errosServidor.estado }}</span></p>
      <p><label for="equipaCasa">Equipa da casa (nome existente)</label><input id="equipaCasa" v-model.trim="valores.equipaCasa" required maxlength="100"><span v-if="errosServidor.equipaCasa" role="alert">{{ errosServidor.equipaCasa }}</span></p>
      <p><label for="equipaFora">Equipa visitante (nome existente)</label><input id="equipaFora" v-model.trim="valores.equipaFora" required maxlength="100"><span v-if="errosServidor.equipaFora" role="alert">{{ errosServidor.equipaFora }}</span></p>
      <p><label for="liga">Liga (opcional, nome existente)</label><input id="liga" v-model.trim="valores.liga" maxlength="100"><span v-if="errosServidor.liga" role="alert">{{ errosServidor.liga }}</span></p>
      <p><label for="resultadoCasa">Resultado casa</label><input id="resultadoCasa" v-model="valores.resultadoCasa" type="number" min="0" max="99"><span v-if="errosServidor.resultadoCasa" role="alert">{{ errosServidor.resultadoCasa }}</span></p>
      <p><label for="resultadoFora">Resultado visitante</label><input id="resultadoFora" v-model="valores.resultadoFora" type="number" min="0" max="99"><span v-if="errosServidor.resultadoFora" role="alert">{{ errosServidor.resultadoFora }}</span></p>
      <p><label for="local">Local</label><input id="local" v-model.trim="valores.local" maxlength="120"></p>
      <p><label for="descricao">Descrição</label><textarea id="descricao" v-model.trim="valores.descricao" maxlength="2000"></textarea></p>
      <p v-if="erroGuardar" role="alert">{{ erroGuardar }}</p>
      <button :disabled="aGuardar">{{ aGuardar ? 'A guardar…' : 'Guardar' }}</button>
      <RouterLink to="/jogos">Cancelar</RouterLink>
    </form>
  </main>
</template>
