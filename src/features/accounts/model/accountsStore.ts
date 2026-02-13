import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useLocalStorageRef } from '../../../shared/lib/useLocalStorageRef'

export type AccountType = 'local' | 'ldap'

export const ACCOUNT_TYPE_LOCAL: AccountType = 'local'
export const ACCOUNT_TYPE_LDAP: AccountType = 'ldap'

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

export const ACCOUNTS_STORAGE_KEY = 'accounts'
export const ACCOUNTS_STORE_ID = 'accounts'

export const useAccountsStore = defineStore(ACCOUNTS_STORE_ID, () => {
  const items = useLocalStorageRef<Account[]>(ACCOUNTS_STORAGE_KEY, [])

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

  return {
    items,
    hasItems,
    upsert,
    remove,
  }
})
