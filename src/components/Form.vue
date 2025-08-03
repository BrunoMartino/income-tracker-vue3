<template>
  <form @submit.prevent="dataForm.submitForm">
    <input type="text" placeholder="Descreva os ganhos..." v-model="dataForm.formData.desc" />
    <input type="number" placeholder="R$ 100,00" v-model="dataForm.formData.value" />
    <input type="date" placeholder="Data de Entrada" v-model="dataForm.formData.date" />
    <input type="submit" value="Salvar" />
  </form>
</template>
<script setup lang="ts">
import { useFormData } from '@/stores/formData'

const dataForm = useFormData()
</script>
