import { computed, reactive } from 'vue'
import type { AccountType, LabelItem } from '../model/accountsStore'
import { useAccountsStore } from '../model/accountsStore'
import { v4 as uuidv4 } from 'uuid';


export interface AccountRowState {
  id: string
  markInput: string
  type: AccountType
  login: string
  password: string
  errors: {
    login: boolean
    password: boolean
  }
}

function marksToInput(marks: LabelItem[]): string {
  if (!marks || !marks.length) return ''
  return marks.map((l) => l.text.trim()).filter(Boolean).join('; ')
}

function parseMarks(input: string): LabelItem[] {
  return input
    .split(';')
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .map((part) => ({ text: part }))
}

const MAX_MARK_LENGTH = 50
const MAX_LOGIN_LENGTH = 100
const MAX_PASSWORD_LENGTH = 100

function createEmptyRow(): AccountRowState {
  return {
    id: uuidv4(),
    markInput: '',
    type: 'local',
    login: '',
    password: '',
    errors: {
      login: false,
      password: false,
    },
  }
}

export function useAccountsForm() {
  const store = useAccountsStore()

  const rows = reactive<AccountRowState[]>(
    store.items.map((item) => ({
      id: item.id,
      markInput: marksToInput(item.marks),
      type: item.type,
      login: item.login,
      password: item.password ?? '',
      errors: {
        login: false,
        password: false,
      },
    }))
  )

  const hasRows = computed(() => rows.length > 0)

  function addOneRowIfEmpty() {
    if (!rows.length) {
      rows.push(createEmptyRow())
    }
  }

  addOneRowIfEmpty()

  function addRow() {
    rows.push(createEmptyRow())
  }

  function removeRow(index: number) {
    const [removed] = rows.splice(index, 1)
    if (removed) {
      store.remove(removed.id)
    }
    addOneRowIfEmpty()
  }

  function validateRow(index: number) {
    const row = rows[index]
    if (!row) return

    row.login = row.login.slice(0, MAX_LOGIN_LENGTH)
    row.password = row.password.slice(0, MAX_PASSWORD_LENGTH)
    row.markInput = row.markInput.slice(0, MAX_MARK_LENGTH)

    row.errors.login = row.login.trim().length === 0
    row.errors.password = row.type === 'local' && row.password.trim().length === 0

    const isValid = !row.errors.login && !row.errors.password
    if (!isValid) return

    const marks = parseMarks(row.markInput)

    store.upsert({
      id: row.id,
      marks,
      type: row.type,
      login: row.login.trim(),
      password: row.type === 'ldap' ? null : row.password.trim(),
    })
  }

  function handleBlur(index: number) {
    validateRow(index)
  }

  function handleTypeChange(index: number, type: AccountType) {
    const row = rows[index]
    if (!row) return
    row.type = type
    if (type === 'ldap') {
      row.password = ''
      row.errors.password = false
    }
    validateRow(index)
  }

  return {
    rows,
    hasRows,
    addRow,
    removeRow,
    handleBlur,
    handleTypeChange,
    maxLoginLength: MAX_LOGIN_LENGTH,
    maxPasswordLength: MAX_PASSWORD_LENGTH,
    maxMarkLength: MAX_MARK_LENGTH,
  }
}

