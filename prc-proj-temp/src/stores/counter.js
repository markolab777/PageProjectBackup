import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useObjectStore = defineStore('objects', () => {
  const objects = ref([])
  const object = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchObjects() {
    loading.value = true
    error.value = null

    try {
      const result = await fetch('http://localhost:3000/objects')
      if(!result.ok) {throw new Error('Network faulure!')}
      objects.value = await result.json()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }


  async function fetchObjectsById(id) {
    loading.value = true
    error.value = null

    try {
      const result = await fetch('http://localhost:3000/objects/' + id)
      if(!result.ok) {throw new Error('Network faulure!')}
      object.value = await result.json()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  return { objects, object, loading, error, fetchObjects, fetchObjectsById }
})
