<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { get, remove } from './api.js'
import { useLoad } from '../../composables/useLoad.js'
const route = useRoute(); const router = useRouter()
const aApagar = ref(false); const erroApagar = ref('')
const { data: liga, loading, error, retry } = useLoad(() => get(route.params.id))
async function apagar() {
  if (!window.confirm('Queres apagar esta liga?')) return
  aApagar.value = true; erroApagar.value = ''
  try { await remove(route.params.id); await router.push('/ligas') }
  catch (err) { erroApagar.value = err.message }
  finally { aApagar.value = false }
}
</script>
<template>
  <main>
    <p v-if="loading" role="status">A carregar liga…</p>
    <section v-else-if="error" role="alert"><p>{{ error }}</p><button @click="retry">Tentar novamente</button></section>
    <article v-else-if="liga">
      <RouterLink to="/ligas">← Todas as ligas</RouterLink>
      <h1>{{ liga.nome }}</h1>
      <dl><template v-for="(valor, rotulo) in { País: liga.pais, Desporto: liga.desporto, Temporada: liga.temporada, Divisão: liga.divisao, 'Equipa campeã': liga.equipaCampea?.nome || liga.equipaCampeaNome }" :key="rotulo"><dt>{{ rotulo }}</dt><dd>{{ valor || '—' }}</dd></template></dl>
      <p v-if="liga.descricao">{{ liga.descricao }}</p>
      <p><RouterLink :to="`/ligas/${liga._id}/edit`">Editar</RouterLink> <button :disabled="aApagar" @click="apagar">Apagar</button></p>
      <p v-if="erroApagar" role="alert">{{ erroApagar }}</p>
    </article>
  </main>
</template>
