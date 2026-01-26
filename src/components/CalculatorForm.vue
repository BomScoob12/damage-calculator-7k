<script setup lang="ts">
import { reactive, computed } from 'vue';
import InputBase from './InputBase.vue';

interface FormData {
  baseAttack: number;
  skillPercentage: number;
  buffPercentage: number;
  criticalPercentage: number;
  weaknessHit: boolean;
}

const formData = reactive<FormData>({
  baseAttack: 0,
  skillPercentage: 0,
  buffPercentage: 0,
  criticalPercentage: 0,
  weaknessHit: false,
});

const errors = reactive({
  baseAttack: '',
  skillPercentage: '',
  criticalPercentage: '',
});

const calculatedDamage = computed(() => {
  const skillMultiplier = 1 + formData.skillPercentage / 100;
  const buffMultiplier = 1 + formData.buffPercentage / 100;
  const criticalMultiplier = 1 + formData.criticalPercentage / 100;
  const weaknessMultiplier = formData.weaknessHit ? 1.3 : 1;

  return Math.round(
    formData.baseAttack *
    skillMultiplier *
    buffMultiplier *
    criticalMultiplier *
    weaknessMultiplier,
  );
});

const resetForm = () => {
  Object.assign(formData, {
    baseAttack: 0,
    skillPercentage: 0,
    buffPercentage: 0,
    criticalPercentage: 0,
    weaknessHit: false,
  });

  Object.keys(errors).forEach((key) => {
    errors[key as keyof typeof errors] = '';
  });
};
</script>

<template>
  <div class="calculator-container">
    <!-- Damage Result -->
    <div class="damage-display">
      <h3>Damage Result</h3>
      <div class="damage-value">{{ calculatedDamage.toLocaleString() }}</div>
    </div>

    <!-- Form -->
    <div class="form-container">
      <h3>Damage Calculator</h3>

      <form>
        <InputBase v-model="formData.baseAttack" title="Base Attack" placeholder="Enter your base attack value" />

        <InputBase v-model="formData.skillPercentage" title="Skill Percentage" placeholder="e.g., 250" />

        <InputBase v-model="formData.buffPercentage" title="Buff Percentage" placeholder="e.g., 25" />

        <InputBase v-model="formData.criticalPercentage" title="Damage Critical Percentage" placeholder="e.g., 2.0" />

        <div class="checkbox-group">
          <label>
            <input v-model="formData.weaknessHit" type="checkbox" />
            Weakness Hit (+30% damage)
          </label>
        </div>

        <div>
          <button type="button" @click="resetForm">Reset</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.calculator-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  max-width: 1200px;
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 2.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.damage-display {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 20px;
  padding: 2rem;
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.damage-display::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(255, 255, 255, 0.1), transparent);
  pointer-events: none;
}

.damage-display h3 {
  font-size: 1.2rem;
  margin-bottom: 1rem;
  opacity: 0.9;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
}

.damage-value {
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 800;
  line-height: 1;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  background: linear-gradient(135deg, #fff, #f0f9ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  z-index: 1;
}

.form-container {
  display: flex;
  flex-direction: column;
}

.form-container h3 {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: rgba(255, 255, 255, 0.9);
  text-align: center;
  font-weight: 700;
}

form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.checkbox-group {
  margin: 1.5rem 0;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.checkbox-group label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease;
}

.checkbox-group label:hover {
  color: white;
}

input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #667eea;
  cursor: pointer;
}

button {
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 1rem;
  position: relative;
  overflow: hidden;
}

button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

button:hover::before {
  left: 100%;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

button:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .calculator-container {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 1.5rem;
    margin: 1rem;
  }

  .damage-display {
    order: 2;
    padding: 1.5rem;
  }

  .form-container {
    order: 1;
  }

  .damage-value {
    font-size: 2.5rem;
  }
}

@media (max-width: 480px) {
  .calculator-container {
    padding: 1rem;
    border-radius: 16px;
  }

  .damage-display {
    padding: 1rem;
  }

  .damage-value {
    font-size: 2rem;
  }
}
</style>
