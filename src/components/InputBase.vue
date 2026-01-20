<script setup lang="ts">
interface Props {
  title: string;
  modelValue: number | string;
  placeholder?: string;
  required?: boolean;
  error?: string;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: ''
});

const emit = defineEmits<{
  'update:modelValue': [value: number | string];
}>();

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const value = target.value;
  emit('update:modelValue', value);
};
</script>

<template>
  <div class="input-group">
    <label class="label">{{ title }}</label>
    <input
      type="number"
      step="any"
      :placeholder="placeholder"
      :value="modelValue"
      :required="required"
      :class="{ error: error }"
      @input="handleInput"
    />
    <div v-if="error" class="error-text">{{ error }}</div>
  </div>
</template>

<style scoped>
</style>
