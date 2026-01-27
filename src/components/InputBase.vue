<script setup lang="ts">
interface Props {
  title: string;
  modelValue: number | string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  type?: 'number' | 'text';
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  type: 'number'
});

const emit = defineEmits<{
  'update:modelValue': [value: number | string];
}>();

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const value = target.value;
  
  // Convert to number if it's a number input and value is not empty
  if (props.type === 'number' && value !== '') {
    const numValue = parseFloat(value);
    emit('update:modelValue', isNaN(numValue) ? 0 : numValue);
  } else if (props.type === 'number' && value === '') {
    emit('update:modelValue', 0);
  } else {
    emit('update:modelValue', value);
  }
};
</script>

<template>
  <div class="input-group">
    <label class="label">{{ title }}</label>
    <input
      :type="type"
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
.input-group {
  margin-bottom: var(--spacing-lg);
}

.label {
  display: block;
  margin-bottom: var(--spacing-sm);
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

input {
  width: 100%;
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--bg-secondary);
  border: 2px solid var(--border);
  border-radius: var(--radius-lg);
  color: var(--text-primary);
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.2s ease;
  outline: none;
}

input::placeholder {
  color: var(--text-muted);
  font-weight: 400;
}

input:hover {
  border-color: var(--border-light);
  background: var(--bg-tertiary);
}

input:focus {
  border-color: var(--primary);
  background: var(--bg-tertiary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  transform: translateY(-1px);
}

input.error {
  border-color: var(--error);
  background: rgba(239, 68, 68, 0.05);
}

input.error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.error-text {
  color: var(--error);
  font-size: 0.875rem;
  font-weight: 500;
  margin-top: var(--spacing-sm);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.error-text::before {
  content: "⚠";
  font-size: 1rem;
}

/* Remove number input spinners */
input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}

/* Mobile optimizations */
@media (max-width: 768px) {
  input {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: 16px; /* Prevents zoom on iOS */
  }
}
</style>
