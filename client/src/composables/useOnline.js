import { onBeforeUnmount, onMounted, ref } from 'vue'

// Diz se o browser tem rede (navigator.onLine) e atualiza-se com os eventos online/offline.
export function useOnline() {
  const online = ref(navigator.onLine)
  const atualizar = () => { online.value = navigator.onLine }
  onMounted(() => {
    window.addEventListener('online', atualizar)
    window.addEventListener('offline', atualizar)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('online', atualizar)
    window.removeEventListener('offline', atualizar)
  })
  return online
}
