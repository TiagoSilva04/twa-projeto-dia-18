import { ref, watchEffect } from 'vue'

export function useLoad(load) {
  const data = ref(null)
  const loading = ref(true)
  const error = ref('')
  const attempt = ref(0)

  watchEffect(async (onCleanup) => {
    let current = true
    onCleanup(() => { current = false })
    attempt.value
    loading.value = true
    error.value = ''
    try {
      const result = await load()
      if (current) data.value = result
    } catch (err) {
      if (current) error.value = err.message
    } finally {
      if (current) loading.value = false
    }
  })

  return { data, loading, error, retry: () => { attempt.value++ } }
}
