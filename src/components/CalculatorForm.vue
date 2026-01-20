<script setup lang="ts">
import { reactive, computed } from 'vue';
import InputBase from './InputBase.vue';

interface AtkStats {
  itemAtkPercentage: number;
  itemAtkNumber: number;
  baseAtk: number;
  statAtk: number;
  petAtk: number;
}

interface BuffModel {
  value: number;
  note: string;
}

interface FormData {
  attackStats: AtkStats;
  skillPercentage: number;
  buffAndPassivePercentage: BuffModel[]; //spacificAtkPercentage: number; //พลังโจมตีเวท พลังโจมตีกายภาพ
  criticalPercentage: number;
  weaknessHit: boolean;
}

const formData = reactive<FormData>({
  baseAttack: 0,
  skillPercentage: [],
  buffPercentage: [],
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
    skillMultiplier: 1,
    buffPercentage: 0,
    criticalMultiplier: 1,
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
        <InputBase
          v-model="formData.baseAttack"
          title="Base Attack"
          placeholder="Enter your base attack value"
        />

        <InputBase
          v-model="formData.skillPercentage"
          title="Skill Percentage"
          placeholder="e.g., 250"
        />

        <InputBase
          v-model="formData.buffPercentage"
          title="Buff Percentage"
          placeholder="e.g., 25"
        />

        <InputBase
          v-model="formData.criticalPercentage"
          title="Damage Critical Percentage"
          placeholder="e.g., 2.0"
        />

        <div>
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

<style scoped></style>
