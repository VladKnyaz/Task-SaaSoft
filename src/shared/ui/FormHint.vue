<script setup lang="ts">
defineProps<{
  text: string
}>()
</script>

<template>
  <p class="form-hint">
    {{ text }}
  </p>
</template>

<style scoped src="./FormHint.css"></style>

