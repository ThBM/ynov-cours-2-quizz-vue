<script lang="ts" setup>
import { computed } from 'vue';
import type { Quizz } from '../../types';

const props = defineProps<{
  quizz: Quizz,
  answers: string[]
}>();

const score = computed(() => {
  let correctAnswers = 0;

  props.quizz.questions.forEach((question, index) => {
    if (question.answer === props.answers[index]) {
      correctAnswers += 1;
    }
  });

  return correctAnswers;
});
</script>

<template>
  <div>
    <div>
      Résultat : {{ score }} / {{ props.quizz.questions.length }}
    </div>

    <div v-if="score >= quizz.minimumScore">{{ props.quizz.successMessage }}</div>
    <div v-else>{{ props.quizz.failureMessage }}</div>
  </div>
</template>