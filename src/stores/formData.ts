import { defineStore } from 'pinia'
import { reactive } from 'vue'
import { useIncomeStore } from './income'

export interface FormData {
  desc: string
  value: number | 0
  date: string
}

export const useFormData = defineStore('formData', () => {
  const formData = reactive<FormData>({
    desc: '',
    value: 0,
    date: '',
  })

  const formDataList = reactive<FormData[]>([])
  const incomeStore = useIncomeStore()

  const submitForm = () => {
    if ((formData.desc, formData.value, formData.date)) {
      formDataList.push({ ...formData })

      incomeStore.addIncome(formData.value)

      formData.desc = ''
      formData.value = 0
      formData.date = ''
    }
  }

  const removeItem = (index: number) => {
    const removed = formDataList.splice(index, 1)[0]

    incomeStore.removeIncome(removed.value)
  }

  return { formData, formDataList, submitForm, removeItem }
})
