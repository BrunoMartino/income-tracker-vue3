<template>
  <div class="income-list">
    <h2>Ganhos Registrados</h2>
    <ul>
      <li v-for="(item, index) in dataForm.formDataList" :key="index" class="income-item">
        <div class="removeItem" @click="dataForm.removeItem">x</div>
        <div class="desc">
          {{ item.desc }}
        </div>
        <div class="value">R$ {{ item.value }}</div>
        <div class="date">
          {{ item.date }}
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useFormData } from '@/stores/formData'

const dataForm = useFormData()
</script>
