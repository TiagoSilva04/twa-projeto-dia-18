<script setup>
import { computed, reactive } from 'vue'

const props = defineProps({
  inicial: { type: Object, default: () => ({}) },
  errosServidor: { type: Object, default: () => ({}) },
  aGuardar: Boolean,
})
const emit = defineEmits(['save'])
const rascunho = reactive({ nome: '', posicao: '', nacionalidade: '', equipa: '', ...props.inicial })
const campos = [
  { chave: 'nome', label: 'Nome', min: 2, max: 100 },
  { chave: 'posicao', label: 'Posição', min: 2, max: 60 },
  { chave: 'nacionalidade', label: 'Nacionalidade', min: 2, max: 60 },
  { chave: 'equipa', label: 'Equipa', min: 2, max: 100 },
]
const errors = computed(() => Object.fromEntries(campos
  .filter(campo => rascunho[campo.chave].trim().length < campo.min)
  .map(campo => [campo.chave, 'Introduz pelo menos dois caracteres.'])))
const isValid = computed(() => Object.keys(errors.value).length === 0)
</script>

<template>
  <form @submit.prevent="isValid && emit('save', { ...rascunho })">
    <p v-for="campo in campos" :key="campo.chave">
      <label :for="campo.chave">{{ campo.label }}</label>
      <input :id="campo.chave" v-model.trim="rascunho[campo.chave]"
        required :minlength="campo.min" :maxlength="campo.max" :placeholder="campo.chave === 'equipa' ? 'Seleção de Portugal' : undefined"
        :aria-invalid="Boolean(errosServidor[campo.chave])">
      <span v-if="errosServidor[campo.chave]" role="alert">{{ errosServidor[campo.chave] }}</span>
    </p>
    <button :disabled="!isValid || aGuardar">Guardar</button>
  </form>
</template>
