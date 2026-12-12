<script setup>
import { computed, reactive } from 'vue'

const props = defineProps({
  inicial: { type: Object, default: () => ({}) },
  equipas: { type: Array, default: () => [] },
  errosServidor: { type: Object, default: () => ({}) },
  aGuardar: Boolean,
})
const emit = defineEmits(['save'])
const valores = reactive({
  nome: '', dataJogo: '', hora: '', modalidade: 'Soccer', estado: 'Agendado',
  equipaCasa: '', equipaVisitante: '', liga: '', resultadoCasa: '', resultadoVisitante: '',
  local: '', descricao: '', ...props.inicial,
})
const erros = computed(() => ({
  nome: valores.nome.trim().length < 3 ? 'O nome deve ter pelo menos 3 caracteres.' : '',
  dataJogo: !valores.dataJogo ? 'Indica a data do jogo.' : '',
  modalidade: valores.modalidade.trim().length < 2 ? 'Indica a modalidade.' : '',
  equipaCasa: !valores.equipaCasa ? 'Seleciona a equipa da casa.' : '',
  equipaVisitante: !valores.equipaVisitante ? 'Seleciona a equipa visitante.' : '',
  equipas: valores.equipaCasa && valores.equipaVisitante && valores.equipaCasa === valores.equipaVisitante
    ? 'As equipas têm de ser diferentes.' : '',
}))
const valido = computed(() => Object.values(erros.value).every(erro => !erro))
</script>

<template>
  <form @submit.prevent="valido && emit('save', { ...valores })">
    <p>
      <label for="nome">Nome do jogo</label>
      <input id="nome" v-model.trim="valores.nome" required minlength="3" maxlength="150" :aria-invalid="Boolean(errosServidor.nome)">
      <span v-if="erros.nome" role="alert">{{ erros.nome }}</span>
      <span v-if="errosServidor.nome" role="alert">{{ errosServidor.nome }}</span>
    </p>
    <p>
      <label for="dataJogo">Data</label>
      <input id="dataJogo" v-model="valores.dataJogo" type="date" required :aria-invalid="Boolean(errosServidor.dataJogo)">
      <span v-if="erros.dataJogo" role="alert">{{ erros.dataJogo }}</span>
      <span v-if="errosServidor.dataJogo" role="alert">{{ errosServidor.dataJogo }}</span>
    </p>
    <p>
      <label for="hora">Hora</label>
      <input id="hora" v-model="valores.hora" type="time" :aria-invalid="Boolean(errosServidor.hora)">
      <span v-if="errosServidor.hora" role="alert">{{ errosServidor.hora }}</span>
    </p>
    <p>
      <label for="modalidade">Modalidade</label>
      <input id="modalidade" v-model.trim="valores.modalidade" required minlength="2" maxlength="60" :aria-invalid="Boolean(errosServidor.modalidade)">
      <span v-if="erros.modalidade" role="alert">{{ erros.modalidade }}</span>
      <span v-if="errosServidor.modalidade" role="alert">{{ errosServidor.modalidade }}</span>
    </p>
    <p>
      <label for="estado">Estado</label>
      <select id="estado" v-model="valores.estado" :aria-invalid="Boolean(errosServidor.estado)">
        <option>Agendado</option><option>Em curso</option><option>Terminado</option><option>Adiado</option><option>Cancelado</option>
      </select>
      <span v-if="errosServidor.estado" role="alert">{{ errosServidor.estado }}</span>
    </p>
    <p>
      <label for="equipaCasa">Equipa da casa</label>
      <select id="equipaCasa" v-model="valores.equipaCasa" required :aria-invalid="Boolean(errosServidor.equipaCasa)">
        <option value="" disabled>Seleciona uma equipa</option>
        <option v-for="equipa in equipas" :key="equipa._id" :value="equipa._id">{{ equipa.nome }}</option>
      </select>
      <span v-if="erros.equipaCasa" role="alert">{{ erros.equipaCasa }}</span>
      <span v-if="errosServidor.equipaCasa" role="alert">{{ errosServidor.equipaCasa }}</span>
    </p>
    <p>
      <label for="equipaVisitante">Equipa visitante</label>
      <select id="equipaVisitante" v-model="valores.equipaVisitante" required :aria-invalid="Boolean(errosServidor.equipaVisitante)">
        <option value="" disabled>Seleciona uma equipa</option>
        <option v-for="equipa in equipas" :key="equipa._id" :value="equipa._id">{{ equipa.nome }}</option>
      </select>
      <span v-if="erros.equipaVisitante" role="alert">{{ erros.equipaVisitante }}</span>
      <span v-if="erros.equipas" role="alert">{{ erros.equipas }}</span>
      <span v-if="errosServidor.equipaVisitante" role="alert">{{ errosServidor.equipaVisitante }}</span>
    </p>
    <p>
      <label for="liga">Liga (opcional)</label>
      <input id="liga" v-model.trim="valores.liga" maxlength="100" :aria-invalid="Boolean(errosServidor.liga)">
      <span v-if="errosServidor.liga" role="alert">{{ errosServidor.liga }}</span>
    </p>
    <p>
      <label for="resultadoCasa">Resultado casa (opcional)</label>
      <input id="resultadoCasa" v-model="valores.resultadoCasa" type="number" min="0" max="99" step="1" :aria-invalid="Boolean(errosServidor.resultadoCasa)">
      <span v-if="errosServidor.resultadoCasa" role="alert">{{ errosServidor.resultadoCasa }}</span>
    </p>
    <p>
      <label for="resultadoVisitante">Resultado visitante (opcional)</label>
      <input id="resultadoVisitante" v-model="valores.resultadoVisitante" type="number" min="0" max="99" step="1" :aria-invalid="Boolean(errosServidor.resultadoVisitante)">
      <span v-if="errosServidor.resultadoVisitante" role="alert">{{ errosServidor.resultadoVisitante }}</span>
    </p>
    <p>
      <label for="local">Estádio/local</label>
      <input id="local" v-model.trim="valores.local" maxlength="120" :aria-invalid="Boolean(errosServidor.local)">
      <span v-if="errosServidor.local" role="alert">{{ errosServidor.local }}</span>
    </p>
    <p>
      <label for="descricao">Descrição</label>
      <textarea id="descricao" v-model.trim="valores.descricao" maxlength="2000" :aria-invalid="Boolean(errosServidor.descricao)"></textarea>
      <span v-if="errosServidor.descricao" role="alert">{{ errosServidor.descricao }}</span>
    </p>
    <p v-if="errosServidor.body" role="alert">{{ errosServidor.body }}</p>
    <button :disabled="!valido || aGuardar || !equipas.length">{{ aGuardar ? 'A guardar…' : 'Guardar' }}</button>
  </form>
</template>
