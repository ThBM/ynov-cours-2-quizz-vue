<script lang="ts" setup>
import { computed } from 'vue';


const props = defineProps<{
  countQuestions: number,
  step: number
}>()

const avancement = computed(() => {
  return Math.min((props.step + 1) / props.countQuestions * 100, 100)
})

</script>

<template>
  <div>
    <progress :value="avancement" :max="100" />
    <span>
      Question {{ Math.min(props.step + 1, props.countQuestions) }} / {{ props.countQuestions }}
    </span>
  </div>
</template>