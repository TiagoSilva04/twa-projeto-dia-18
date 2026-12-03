<script setup>
// App.vue — a moldura: navegação + o ecrã da rota atual. · The frame: navigation + the current route's screen.
// Cada entidade acrescenta o seu link aqui. · Each entity adds its link here.
</script>

<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/jogadores">Jogadores</RouterLink>
    <!-- <RouterLink to="/<entidade>"><Entidade></RouterLink> -->
  </nav>
  <RouterView />
</template>
