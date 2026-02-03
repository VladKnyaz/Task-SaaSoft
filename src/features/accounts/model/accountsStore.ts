import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

export type AccountType = 'local' | 'ldap'

export interface LabelItem {
  text: string
}

export interface Account {
  id: string
  marks: LabelItem[]
  type: AccountType
  login: string
  password: string | null
}

const STORAGE_KEY = 'accounts'

function loadFromStorage(): Account[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Account[]
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch {
    return []
  }
}

export const useAccountsStore = defineStore('accounts', () => {
  const items = ref<Account[]>(loadFromStorage())

  const hasItems = computed(() => items.value.length > 0)

  function upsert(account: Account) {
    const index = items.value.findIndex((x) => x.id === account.id)
    if (index === -1) {
      items.value.push({ ...account })
    } else {
      items.value[index] = { ...account }
    }
  }

  function remove(id: string) {
    items.value = items.value.filter((x) => x.id !== id)
  }

  watch(
    items,
    (value) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {
      }
    },
    { deep: true }
  )

  return {
    items,
    hasItems,
    upsert,
    remove,
  }
})

