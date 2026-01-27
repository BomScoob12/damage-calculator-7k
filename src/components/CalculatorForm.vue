<script setup lang="ts">
import { reactive, computed } from 'vue';
import InputBase from './InputBase.vue';
import { calculateDamage } from '../lib/damage-calculator';
import type { FinalDamageForm, Buff, CharacterAtkStats } from '../constants/type';

const defaultForm = {
  atkStats: {
    baseAtk: 0,
    formationAtkBonusPercent: 0,
    petAtkBonusPercent: 0,
    statAtk: 0,
    flatPetAtk: 0
  } as CharacterAtkStats,
  critDamagePercent: 0,
  specificAtkBuffs: [] as Buff[],
  skillMultiplierPercent: 0,
  damageBonusBuffs: [] as Buff[],
  isWeaknessHit: false
}

const formData = reactive<FinalDamageForm>(defaultForm);

// Temporary buff inputs for easier form handling
const tempBuffs = reactive({
  specificAtkBuff: { note: 'Specific ATK Buff', valuePercent: 0 },
  damageBonusBuff: { note: 'Damage Bonus', valuePercent: 0 }
});

const calculatedDamage = computed(() => {
  // Update buffs arrays from temp inputs
  formData.specificAtkBuffs = tempBuffs.specificAtkBuff.valuePercent > 0 
    ? [tempBuffs.specificAtkBuff] 
    : [];
  
  formData.damageBonusBuffs = tempBuffs.damageBonusBuff.valuePercent > 0 
    ? [tempBuffs.damageBonusBuff] 
    : [];

  try {
    return Math.round(calculateDamage(formData));
  } catch (error) {
    console.error('Damage calculation error:', error);
    return 0;
  }
});

const resetForm = () => {
  Object.assign(formData, defaultForm);

  Object.assign(tempBuffs, {
    specificAtkBuff: { note: 'Specific ATK Buff', valuePercent: 0 },
    damageBonusBuff: { note: 'Damage Bonus', valuePercent: 0 }
  });
};
</script>

<template>
  <div class="calculator-container animate-fade-in">
    <!-- Damage Result -->
    <div class="damage-display">
      <h3>Damage Result</h3>
      <div class="damage-value">{{ calculatedDamage.toLocaleString() }}</div>
    </div>

    <!-- Form -->
    <div class="form-container">
      <h3>Damage Calculator</h3>

      <form class="form">
        <!-- Character Attack Stats Section -->
        <div class="form-section">
          <h4 class="section-title">Character Stats</h4>
          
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
        </div>

        <!-- Skill & Damage Section -->
        <div class="form-section">
          <h4 class="section-title">Skill & Damage</h4>
          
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

          <InputBase 
            v-model="tempBuffs.specificAtkBuff.valuePercent" 
            title="Specific ATK Buff %" 
            placeholder="Physical/Magic ATK buff %"
          />

          <InputBase 
            v-model="tempBuffs.damageBonusBuff.valuePercent" 
            title="Damage Bonus %" 
            placeholder="Additional damage bonus %"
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
  max-width: 800px;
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

.damage-display {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  text-align: center;
  color: white;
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
  font-size: 1rem;
  margin-bottom: var(--spacing-md);
  opacity: 0.9;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 600;
}

.damage-value {
  font-size: clamp(2rem, 8vw, 3.5rem);
  font-weight: 800;
  line-height: 1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 1;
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

.form-section {
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
}

.section-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-sm);
  border-bottom: 2px solid var(--border);
  text-transform: uppercase;
  letter-spacing: 0.05em;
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

/* Desktop Layout */
@media (min-width: 1024px) {
  .calculator-container {
    max-width: 1200px;
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: var(--spacing-2xl);
    padding: var(--spacing-2xl);
  }
  
  .damage-display {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  
  .form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-xl);
  }
  
  .form-section:last-child {
    grid-column: 1 / -1;
  }
}

/* Tablet Layout */
@media (min-width: 768px) and (max-width: 1023px) {
  .calculator-container {
    padding: var(--spacing-xl);
  }
  
  .form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-lg);
  }
  
  .form-section:last-child {
    grid-column: 1 / -1;
  }
}

/* Mobile Optimizations */
@media (max-width: 767px) {
  .calculator-container {
    margin: var(--spacing-md);
    padding: var(--spacing-lg);
    border-radius: var(--radius-lg);
  }
  
  .damage-display {
    padding: var(--spacing-lg);
  }
  
  .damage-value {
    font-size: clamp(1.75rem, 10vw, 2.5rem);
  }
  
  .form-section {
    padding: var(--spacing-md);
  }
  
  .section-title {
    font-size: 1rem;
  }
}

/* Extra Small Mobile */
@media (max-width: 480px) {
  .calculator-container {
    margin: var(--spacing-sm);
    padding: var(--spacing-md);
  }
  
  .damage-display {
    padding: var(--spacing-md);
  }
  
  .form-section {
    padding: var(--spacing-sm);
  }
}
</style>
