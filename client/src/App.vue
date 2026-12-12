<script setup>
// App.vue — a moldura: navegação + o ecrã da rota atual. · The frame: navigation + the current route's screen.
// Cada entidade acrescenta o seu link aqui. · Each entity adds its link here.
</script>

<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/jogadores">Jogadores</RouterLink>
    <RouterLink to="/equipas">Equipas</RouterLink>
    <RouterLink to="/ligas">Ligas</RouterLink>
    <RouterLink to="/jogos">Jogos</RouterLink>
  </nav>
  <RouterView />
</template>
