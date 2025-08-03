<template>
  <header>
    <h1>Rastreio de Recebíveis</h1>
    <div class="total-income">R$ {{ incomeStore.totalIncome }}</div>
  </header>
</template>
<script setup lang="ts">
import { useIncomeStore } from '@/stores/income'

const incomeStore = useIncomeStore()
</script>
