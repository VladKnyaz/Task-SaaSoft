<script setup lang="ts">
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Password from 'primevue/password'

import { useAccountsForm } from '../lib/useAccountsForm'
import {
  ACCOUNT_TYPE_LOCAL,
  ACCOUNT_TYPE_LDAP,
  type AccountType,
} from '../model/accountsStore'
import FormHint from '../../../shared/ui/FormHint.vue'

const {
  rows,
  hasRows,
  addRow,
  removeRow,
  handleBlur,
  handleTypeChange,
  maxMarkLength,
  maxLoginLength,
  maxPasswordLength,
} = useAccountsForm()

const typeOptions: { label: string; value: AccountType }[] = [
  { label: 'Локальная', value: ACCOUNT_TYPE_LOCAL },
  { label: 'LDAP', value: ACCOUNT_TYPE_LDAP },
]
</script>

<template>
  <div class="accounts-form p-card">
    <div class="accounts-form-header">
      <h2 class="accounts-form-title">Учетные записи</h2>
      <Button
        label="Добавить"
        icon="pi pi-plus"
        size="small"
        @click="addRow"
      />
    </div>

    <FormHint
      text="Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;"
    />

    <div class="accounts-form-grid accounts-form-grid-marks">
      <span class="accounts-form-label">Метки</span>
      <span class="accounts-form-label">Тип записи</span>
      <span class="accounts-form-label">Логин</span>
      <span class="accounts-form-label">Пароль</span>
      <span />
    </div>

    <div v-if="hasRows" class="accounts-form-rows">
      <div
        v-for="(row, index) in rows"
        :key="row.id"
        class="accounts-form-grid accounts-form-row"
      >
        <span class="accounts-form-field">
          <InputText
            v-model="row.markInput"
            :maxlength="maxMarkLength"
            placeholder="XXX; YYYY"
            @blur="handleBlur(index)"
          />
        </span>

        <span class="accounts-form-field">
          <Select
            v-model="row.type"
            :options="typeOptions"
            option-label="label"
            option-value="value"
            style="width: 100%;"
            @change="handleTypeChange(index, row.type)"
          />
        </span>

        <span
          class="accounts-form-field"
          :class="{ 'column-3-5': row.type !== ACCOUNT_TYPE_LOCAL }"
        >
          <InputText
            v-model="row.login"
            :maxlength="maxLoginLength"
            :class="{ 'p-invalid': row.errors.login }"
            placeholder="Логин"
            @blur="handleBlur(index)"
          />
        </span>

        <span class="accounts-form-field" v-if="row.type === ACCOUNT_TYPE_LOCAL">
          <Password
            v-model="row.password"
            :maxlength="maxPasswordLength"
            toggle-mask
            :feedback="false"
            :invalid="row.errors.password"
            placeholder="Пароль"
            input-class="w-full"
            @blur="handleBlur(index)"
          />
        </span>

        <span class="accounts-form-actions">
          <Button
            icon="pi pi-trash"
            severity="danger"
            rounded
            text
            @click="removeRow(index)"
          />
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped src="./AccountsForm.css"></style>

