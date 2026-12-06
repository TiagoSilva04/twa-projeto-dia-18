<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { list, listPublicas } from './api.js'
import { useLoad } from '../../composables/useLoad.js'

const page = ref(1)
const q = ref('')
const { data, loading, error, retry } = useLoad(() => list(page.value, q.value))
const paisPublico = ref('England')
const ligasPublicas = ref([])
const loadingPublicas = ref(false)
const erroPublicas = ref('')
async function pesquisarPublicas() {
  loadingPublicas.value = true; erroPublicas.value = ''; ligasPublicas.value = []
  try { ligasPublicas.value = await listPublicas(paisPublico.value) }
  catch (err) { erroPublicas.value = `Não foi possível consultar a TheSportsDB: ${err.message}` }
  finally { loadingPublicas.value = false }
}
</script>

<template>
  <main>
    <header class="entity-heading"><div><h1>Ligas</h1><p>Competições de futebol e outras modalidades.</p></div><RouterLink class="button" to="/ligas/new">Criar liga</RouterLink></header>
    <form @submit.prevent="page = 1">
      <label>Pesquisar <input v-model.trim="q" type="search" placeholder="Nome, país ou desporto"></label>
      <button>Pesquisar</button>
    </form>
    <p v-if="loading" role="status">A carregar ligas…</p>
    <section v-else-if="error" role="alert"><p>{{ error }}</p><button @click="retry">Tentar novamente</button></section>
    <p v-else-if="!data?.items?.length">Não foram encontradas ligas.</p>
    <template v-else>
      <ul class="entity-list"><li v-for="liga in data.items" :key="liga._id"><RouterLink :to="`/ligas/${liga._id}`"><strong>{{ liga.nome }}</strong><span>{{ [liga.pais, liga.desporto, liga.temporada].filter(Boolean).join(' · ') }}</span></RouterLink></li></ul>
      <nav class="pagination" aria-label="Paginação"><button :disabled="page <= 1" @click="page--">Anterior</button><span>Página {{ data.page }} de {{ data.pages }}</span><button :disabled="page >= data.pages" @click="page++">Seguinte</button></nav>
    </template>

    <section class="public-api">
      <h2>Consultar TheSportsDB</h2>
      <p>Pesquisa ligas disponíveis na API pública. Estes resultados não são guardados na base de dados.</p>
      <form @submit.prevent="pesquisarPublicas"><label>País <input v-model.trim="paisPublico" required maxlength="80" placeholder="England"></label><button :disabled="loadingPublicas">{{ loadingPublicas ? 'A pesquisar…' : 'Pesquisar ligas públicas' }}</button></form>
      <p v-if="erroPublicas" role="alert">{{ erroPublicas }}</p>
      <p v-else-if="!loadingPublicas && ligasPublicas.length === 0">Sem resultados públicos carregados.</p>
      <ul v-else><li v-for="liga in ligasPublicas" :key="liga.idLeague">{{ liga.strLeague }} <span v-if="liga.strSport">— {{ liga.strSport }}</span></li></ul>
    </section>
  </main>
</template>
