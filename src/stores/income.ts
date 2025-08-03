import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useIncomeStore = defineStore('income', () => {
  const totalIncome = ref(0)

  const addIncome = (amount: number) => {
    totalIncome.value += amount
  }

  const removeIncome = (amount: number) => {
    totalIncome.value -= amount
  }

  const resetIncome = () => {
    totalIncome.value = 0
  }

  return { totalIncome, addIncome, removeIncome, resetIncome }
})
