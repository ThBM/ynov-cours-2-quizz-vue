<script lang="ts" setup>
import { ref } from 'vue'
import type { Quizz } from '../../types'
import TheQuestion from './TheQuestion.vue'
import QuizzProgress from './QuizzProgress.vue';
import QuizzResult from './QuizzResults.vue';

const props = defineProps<{
  quizz: Quizz
}>()

const answers = ref<string[]>(Array(props.quizz.questions.length).fill(null))

const step = ref(0)

const handleSeletectAnswer = (choice: string) => {
  answers.value[step.value] = choice

  step.value += 1
}
</script>

<template>
  <div>
    <h1>{{ props.quizz.title }}</h1>

    <div>
      Avancement
      <QuizzProgress :count-questions="props.quizz.questions.length" :step="step" />
    </div>

    <div v-if="props.quizz.questions[step]" style="margin-bottom: 20px">
      <TheQuestion :question="quizz.questions[step]!" @validate="handleSeletectAnswer" />
    </div>

    <div v-else-if="step >= props.quizz.questions.length">
      <QuizzResult :quizz="props.quizz" :answers="answers" />
    </div>
  </div>

  <div>
  </div>
</template>
