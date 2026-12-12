<script setup>
import { useRouter, RouterLink } from 'vue-router'
import JogoForm from './JogoForm.vue'
import { create } from './api.js'

const router = useRouter()
function guardar(dados) {
  const jogo = create(dados)
  router.push('/jogos/' + jogo.id)
}
</script>

<template>
  <main>
    <RouterLink to="/jogos">← Todos os jogos</RouterLink>
    <h1>Novo jogo</h1>
    <JogoForm @save="guardar" />
  </main>
</template>
