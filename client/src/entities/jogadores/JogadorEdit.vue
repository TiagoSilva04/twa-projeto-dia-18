<script setup>
import { useRouter } from 'vue-router'
import JogadorForm from './JogadorForm.vue'
import { create } from './api.js'

const router = useRouter()
async function guardar(dados) {
  const jogador = await create(dados)
  await router.push('/jogadores/' + jogador._id)
}
</script>

<template>
  <h1>Novo jogador</h1>
  <JogadorForm @save="guardar" />
  <RouterLink to="/jogadores">Cancelar</RouterLink>
</template>
