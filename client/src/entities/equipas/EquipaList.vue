<script setup>
import { ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { list } from './api.js'
import { useLoad } from '../../composables/useLoad.js'

const page = ref(1)
const q = ref('')
const { data, loading, error, retry } = useLoad(() => list(page.value, q.value))
</script>

<template>
  <main>
    <header class="entity-heading"><div><h1>Equipas</h1><p>Equipas de futebol e respetiva competição.</p></div><RouterLink class="button" to="/equipas/new">Criar equipa</RouterLink></header>
    <label>Pesquisar <input v-model="q" type="search" placeholder="Nome, país ou competição"></label>
    <p v-if="loading" role="status">A carregar equipas…</p>
    <section v-else-if="error" role="alert"><p>{{ error }}</p><button @click="retry">Tentar novamente</button></section>
    <p v-else-if="!data?.items?.length">Não foram encontradas equipas.</p>
    <template v-else>
      <ul class="entity-list"><li v-for="equipa in data.items" :key="equipa._id"><RouterLink :to="`/equipas/${equipa._id}`"><strong>{{ equipa.nome }}</strong><span>{{ [equipa.pais, equipa.competicao].filter(Boolean).join(' · ') }}</span></RouterLink></li></ul>
      <nav class="pagination" aria-label="Paginação"><button :disabled="page <= 1" @click="page--">Anterior</button><span>Página {{ data.page }} de {{ data.pages }}</span><button :disabled="page >= data.pages" @click="page++">Seguinte</button></nav>
    </template>
  </main>
</template>
