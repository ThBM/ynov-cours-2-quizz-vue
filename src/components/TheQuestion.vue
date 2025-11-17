<script lang="ts" setup>
import { ref } from 'vue';
import type { Question } from '../../types'

const props = defineProps<{ question: Question }>()

const emit = defineEmits<{
  validate: [choice: string]
}>()

const selectedChoice = ref<string | null>(null);

const handleValidate = () => {
  if (selectedChoice.value !== null) {
    emit('validate', selectedChoice.value);
  }
}
</script>

<template>
  <div>
    <div style="font-weight: bold">
      {{ props.question.question }}
    </div>

    <ul>
      <li v-for="choice in props.question.choices" :key="choice">
        <labe>
          <input type="radio" :value="choice" v-model="selectedChoice" name="choices" />
          {{ choice }}
        </labe>
      </li>
    </ul>

    <div>
      Réponse choisie : {{ selectedChoice }}
    </div>

    <div>
      <button @click="handleValidate">Valider</button>
    </div>
  </div>
</template>
