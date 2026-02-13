import { ref, watch, type Ref } from 'vue'

interface UseLocalStorageRefOptions {
  deep?: boolean
}

export function useLocalStorageRef<T>(
  key: string,
  defaultValue: T,
  options: UseLocalStorageRefOptions = {}
): Ref<T> {
  const state = ref(defaultValue) as Ref<T>

  const isBrowser = typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'

  if (isBrowser) {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw != null) {
        state.value = JSON.parse(raw) as T
      }
    } catch {
    }
  }

  if (isBrowser) {
    watch(
      state,
      (value) => {
        try {
          window.localStorage.setItem(key, JSON.stringify(value))
        } catch {
        }
      },
      { deep: options.deep ?? true }
    )
  }

  return state
}

