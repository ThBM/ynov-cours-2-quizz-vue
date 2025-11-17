<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Quizz } from '../types'
import TheQuizz from './components/TheQuizz.vue'

const quizz = ref<Quizz>()

onMounted(async () => {
  const res = await fetch('/quizz.json')
    .then((res) => res.json() as Promise<Quizz>)
  quizz.value = res
})
</script>

<template>
  <div>
    <TheQuizz v-if="quizz" :quizz="quizz">
    </theQuizz>
  </div>
</template>
