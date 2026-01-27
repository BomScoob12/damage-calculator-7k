<script setup lang="ts">
import InputBase from './InputBase.vue';
import FormSection from './FormSection.vue';
import BuffSection from './BuffSection.vue';
import DamageDisplay from './DamageDisplay.vue';
import { useDamageCalculator } from '../composables/useDamageCalculator';

const {
  formData,
  calculatedDamage,
  addSpecificAtkBuff,
  removeSpecificAtkBuff,
  addDamageBonusBuff,
  removeDamageBonusBuff,
  resetForm
} = useDamageCalculator();
</script>

<template>
  <div class="calculator-container animate-fade-in">
    <!-- Damage Result -->
    <DamageDisplay :damage="calculatedDamage" />

    <!-- Form -->
    <div class="form-container">
      <h3>Damage Calculator</h3>

      <form class="form">
        <!-- Two Column Section: Character Stats & Skill/Damage -->
        <div class="two-column-section">
          <!-- Character Attack Stats Section -->
          <FormSection title="Character Stats">
            <InputBase 
              v-model="formData.atkStats.baseAtk" 
              title="Base Attack" 
              placeholder="Enter base attack value"
            />

            <InputBase 
              v-model="formData.atkStats.statAtk" 
              title="Stat Attack" 
              placeholder="Attack from character stats"
            />

            <InputBase 
              v-model="formData.atkStats.formationAtkBonusPercent" 
              title="Formation ATK Bonus %" 
              placeholder="Formation attack bonus percentage"
            />

            <InputBase 
              v-model="formData.atkStats.petAtkBonusPercent" 
              title="Pet ATK Bonus %" 
              placeholder="Pet attack bonus percentage"
            />

            <InputBase 
              v-model="formData.atkStats.flatPetAtk" 
              title="Flat Pet Attack" 
              placeholder="Flat pet attack value"
            />
          </FormSection>

          <!-- Skill & Damage Section -->
          <FormSection title="Skill & Damage">
            <InputBase 
              v-model="formData.skillMultiplierPercent" 
              title="Skill Multiplier %" 
              placeholder="e.g., 250 for 250%"
            />

            <InputBase 
              v-model="formData.critDamagePercent" 
              title="Critical Damage %" 
              placeholder="e.g., 200 for 200%"
            />
          </FormSection>
        </div>

        <div class="single-column-section">
          <!-- Specific ATK Buffs Section -->
          <BuffSection 
            title="Specific ATK Buffs"
            :buffs="formData.specificAtkBuffs"
            placeholder="e.g., Physical ATK Buff"
            @add-buff="addSpecificAtkBuff"
            @remove-buff="removeSpecificAtkBuff"
            @update-buff="(index, field, value) => {
              const buff = formData.specificAtkBuffs[index];
              if (buff) {
                if (field === 'note') buff.note = value as string;
                else buff.valuePercent = value as number;
              }
            }"
          />

          <!-- Damage Bonus Buffs Section -->
          <BuffSection 
            title="Damage Bonus Buffs"
            :buffs="formData.damageBonusBuffs"
            placeholder="e.g., Skill Damage Bonus"
            @add-buff="addDamageBonusBuff"
            @remove-buff="removeDamageBonusBuff"
            @update-buff="(index, field, value) => {
              const buff = formData.damageBonusBuffs[index];
              if (buff) {
                if (field === 'note') buff.note = value as string;
                else buff.valuePercent = value as number;
              }
            }"
          />
        </div>

        <!-- Options Section -->
        <div class="form-section">
          <div class="checkbox-group">
            <label class="checkbox-label">
              <input 
                v-model="formData.isWeaknessHit" 
                type="checkbox" 
                class="checkbox-input"
              />
              <span class="checkbox-text">Weakness Hit (+30% damage)</span>
            </label>
          </div>

          <button type="button" class="reset-btn" @click="resetForm">
            Reset All Values
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.calculator-container {
  max-width: 1000px;
  width: 100%;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-xl);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.form-container {
  flex: 1;
}

.form-container > h3 {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-xl);
  color: var(--text-primary);
  text-align: center;
  font-weight: 700;
}

.form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.two-column-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
}

.single-column-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.form-section {
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
}

.checkbox-group {
  padding: var(--spacing-lg);
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  margin-bottom: var(--spacing-lg);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  color: var(--text-primary);
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease;
}

.checkbox-label:hover {
  color: var(--primary);
}

.checkbox-input {
  width: 18px;
  height: 18px;
  accent-color: var(--primary);
  cursor: pointer;
}

.checkbox-text {
  font-size: 0.95rem;
}

.reset-btn {
  width: 100%;
  padding: var(--spacing-md) var(--spacing-lg);
  background: linear-gradient(135deg, var(--error), #dc2626);
  color: white;
  border: none;
  border-radius: var(--radius);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  position: relative;
  overflow: hidden;
}

.reset-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.reset-btn:hover::before {
  left: 100%;
}

.reset-btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.reset-btn:active {
  transform: translateY(0);
}

/* Tablet Layout */
@media (min-width: 768px) and (max-width: 1023px) {
  .calculator-container {
    padding: var(--spacing-xl);
  }
}

/* Mobile Optimizations */
@media (max-width: 767px) {
  .calculator-container {
    margin: var(--spacing-md);
    padding: var(--spacing-lg);
    border-radius: var(--radius-lg);
  }
  
  .form-section {
    padding: var(--spacing-md);
  }
  
  /* Mobile: Stack two-column section */
  .two-column-section {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }
}

/* Extra Small Mobile */
@media (max-width: 480px) {
  .calculator-container {
    margin: var(--spacing-sm);
    padding: var(--spacing-md);
  }
  
  .form-section {
    padding: var(--spacing-sm);
  }
}
</style>
