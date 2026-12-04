<script setup>
import { reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { create, get, update } from './api.js'

const route = useRoute()
const router = useRouter()
const errosServidor = ref({})
const erroGuardar = ref('')
const aGuardar = ref(false)
const { data, loading, error, retry } = useLoad(async () => route.params.id ? get(route.params.id) : {})
const valores = reactive({ nome: '', pais: '', modalidade: '', competicao: '', anoFormacao: '', estadio: '', urlEmblema: '', descricao: '' })
watch(data, equipa => { if (equipa) Object.assign(valores, { ...valores, ...equipa, anoFormacao: equipa.anoFormacao || '' }) }, { immediate: true })
watch(() => route.params.id, () => { errosServidor.value = {}; erroGuardar.value = '' })

async function guardar() {
  aGuardar.value = true
  errosServidor.value = {}
  erroGuardar.value = ''
  const dados = { ...valores, anoFormacao: valores.anoFormacao === '' ? null : Number(valores.anoFormacao) }
  try {
    const equipa = route.params.id ? await update(route.params.id, dados) : await create(dados)
    await router.push('/equipas/' + equipa._id)
  } catch (err) {
    errosServidor.value = err.campos || {}
    if (!Object.keys(errosServidor.value).length) erroGuardar.value = err.message
  } finally { aGuardar.value = false }
}
</script>

<template>
  <main>
    <h1>{{ route.params.id ? 'Editar equipa' : 'Nova equipa' }}</h1>
    <p v-if="loading" role="status">A carregar equipa…</p>
    <p v-else-if="error" role="alert">{{ error }} <button @click="retry">Tentar novamente</button></p>
    <form v-else @submit.prevent="guardar">
      <p v-for="campo in [
        { key: 'nome', label: 'Nome', required: true, maxlength: 100 },
        { key: 'pais', label: 'País', maxlength: 80 },
        { key: 'modalidade', label: 'Modalidade', maxlength: 60 },
        { key: 'competicao', label: 'Competição', maxlength: 100 },
        { key: 'anoFormacao', label: 'Ano de formação', type: 'number', min: 1800, max: 2100 },
        { key: 'estadio', label: 'Estádio', maxlength: 120 },
        { key: 'urlEmblema', label: 'URL do emblema', type: 'url', maxlength: 500 },
      ]" :key="campo.key">
        <label :for="campo.key">{{ campo.label }}</label>
        <input :id="campo.key" v-model.trim="valores[campo.key]" :type="campo.type || 'text'" :required="campo.required" :minlength="campo.required ? 2 : undefined" :maxlength="campo.maxlength" :min="campo.min" :max="campo.max" :step="campo.type === 'number' ? 1 : undefined" :aria-invalid="Boolean(errosServidor[campo.key])">
        <span v-if="errosServidor[campo.key]" role="alert">{{ errosServidor[campo.key] }}</span>
      </p>
      <p><label for="descricao">Descrição</label><textarea id="descricao" v-model.trim="valores.descricao" maxlength="2000"></textarea><span v-if="errosServidor.descricao" role="alert">{{ errosServidor.descricao }}</span></p>
      <p v-if="errosServidor.body" role="alert">{{ errosServidor.body }}</p>
      <p v-if="erroGuardar" role="alert">{{ erroGuardar }}</p>
      <button :disabled="aGuardar || !valores.nome.trim() || valores.nome.trim().length > 100">Guardar</button>
      <RouterLink to="/equipas">Cancelar</RouterLink>
    </form>
  </main>
</template>
