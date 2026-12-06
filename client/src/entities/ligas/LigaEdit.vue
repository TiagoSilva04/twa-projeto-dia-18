<script setup>
import { reactive, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { create, get, update } from './api.js'
const route = useRoute(); const router = useRouter()
const errosServidor = ref({}); const erroGuardar = ref(''); const aGuardar = ref(false)
const { data, loading, error, retry } = useLoad(() => route.params.id ? get(route.params.id) : {})
const valores = reactive({ nome: '', pais: '', desporto: 'Soccer', temporada: '', divisao: '', equipaCampea: '', descricao: '' })
watch(data, liga => { if (liga) Object.assign(valores, { ...valores, ...liga, equipaCampea: liga.equipaCampea?.nome || liga.equipaCampeaNome || '' }) }, { immediate: true })
watch(() => route.params.id, () => { errosServidor.value = {}; erroGuardar.value = '' })
async function guardar() {
  aGuardar.value = true; errosServidor.value = {}; erroGuardar.value = ''
  try {
    const liga = route.params.id ? await update(route.params.id, { ...valores }) : await create({ ...valores })
    await router.push('/ligas/' + liga._id)
  } catch (err) { errosServidor.value = err.campos || {}; if (!Object.keys(errosServidor.value).length) erroGuardar.value = err.message }
  finally { aGuardar.value = false }
}
</script>
<template>
  <main>
    <h1>{{ route.params.id ? 'Editar liga' : 'Nova liga' }}</h1>
    <p v-if="loading" role="status">A carregar liga…</p>
    <p v-else-if="error" role="alert">{{ error }} <button @click="retry">Tentar novamente</button></p>
    <form v-else @submit.prevent="guardar">
      <p v-for="campo in [
        { key: 'nome', label: 'Nome', required: true, maxlength: 100 },
        { key: 'pais', label: 'País', maxlength: 80 },
        { key: 'desporto', label: 'Desporto', maxlength: 60 },
        { key: 'temporada', label: 'Temporada', maxlength: 30, placeholder: '2026/2027' },
        { key: 'divisao', label: 'Divisão', maxlength: 60 },
        { key: 'equipaCampea', label: 'Equipa campeã (nome)', maxlength: 100 },
      ]" :key="campo.key">
        <label :for="campo.key">{{ campo.label }}</label>
        <input :id="campo.key" v-model.trim="valores[campo.key]" :required="campo.required" :maxlength="campo.maxlength" :placeholder="campo.placeholder" :aria-invalid="Boolean(errosServidor[campo.key])">
        <span v-if="errosServidor[campo.key]" role="alert">{{ errosServidor[campo.key] }}</span>
      </p>
      <p><label for="descricao">Descrição</label><textarea id="descricao" v-model.trim="valores.descricao" maxlength="2000"></textarea><span v-if="errosServidor.descricao" role="alert">{{ errosServidor.descricao }}</span></p>
      <p v-if="errosServidor.body" role="alert">{{ errosServidor.body }}</p><p v-if="erroGuardar" role="alert">{{ erroGuardar }}</p>
      <button :disabled="aGuardar || valores.nome.trim().length < 2">Guardar</button> <RouterLink to="/ligas">Cancelar</RouterLink>
    </form>
  </main>
</template>
