<script setup>
import { computed, reactive } from 'vue'
import { RouterLink } from 'vue-router'

const emit = defineEmits(['save'])
const valores = reactive({
  nome: '', data: '', hora: '', modalidade: 'Soccer', liga: 'Premier League',
  equipaCasa: '', equipaFora: '', local: '', descricao: '',
})
const errors = computed(() => ({
  nome: valores.nome.trim().length < 3 ? 'O nome deve ter pelo menos 3 caracteres.' : '',
  data: !valores.data ? 'Indica a data do jogo.' : '',
  equipaCasa: !valores.equipaCasa.trim() ? 'Indica a equipa da casa.' : '',
  equipaFora: !valores.equipaFora.trim() ? 'Indica a equipa visitante.' : '',
  equipas: valores.equipaCasa.trim() && valores.equipaFora.trim() &&
    valores.equipaCasa.trim().toLocaleLowerCase() === valores.equipaFora.trim().toLocaleLowerCase()
    ? 'As equipas têm de ser diferentes.' : '',
}))
const isValid = computed(() => Object.values(errors.value).every(e => !e))
function guardar() {
  if (isValid.value) emit('save', { ...valores, nome: valores.nome.trim(), equipaCasa: valores.equipaCasa.trim(), equipaFora: valores.equipaFora.trim(), localCriado: true })
}
</script>

<template>
  <form @submit.prevent="guardar">
    <p><label for="nome">Nome do jogo</label><input id="nome" v-model.trim="valores.nome" required minlength="3" maxlength="150"><span v-if="errors.nome" role="alert">{{ errors.nome }}</span></p>
    <p><label for="data">Data</label><input id="data" v-model="valores.data" type="date" required><span v-if="errors.data" role="alert">{{ errors.data }}</span></p>
    <p><label for="hora">Hora</label><input id="hora" v-model="valores.hora" type="time"></p>
    <p><label for="modalidade">Modalidade</label><input id="modalidade" v-model.trim="valores.modalidade" required maxlength="60"></p>
    <p><label for="liga">Liga</label><input id="liga" v-model.trim="valores.liga" maxlength="100"></p>
    <p><label for="equipaCasa">Equipa da casa</label><input id="equipaCasa" v-model.trim="valores.equipaCasa" required maxlength="100"><span v-if="errors.equipaCasa" role="alert">{{ errors.equipaCasa }}</span></p>
    <p><label for="equipaFora">Equipa visitante</label><input id="equipaFora" v-model.trim="valores.equipaFora" required maxlength="100"><span v-if="errors.equipaFora" role="alert">{{ errors.equipaFora }}</span><span v-if="errors.equipas" role="alert">{{ errors.equipas }}</span></p>
    <p><label for="local">Estádio</label><input id="local" v-model.trim="valores.local" maxlength="120"></p>
    <p><label for="descricao">Descrição</label><textarea id="descricao" v-model.trim="valores.descricao" maxlength="2000"></textarea></p>
    <button :disabled="!isValid">Criar jogo</button>
    <RouterLink to="/jogos">Cancelar</RouterLink>
  </form>
</template>
