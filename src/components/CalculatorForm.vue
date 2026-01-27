<script setup lang="ts">
import { reactive, computed } from 'vue';
import InputBase from './InputBase.vue';
import { calculateDamage } from '../lib/damage-calculator';
import type { FinalDamageForm, Buff, CharacterAtkStats } from '../constants/type';

const formData = reactive<FinalDamageForm>({
  atkStats: {
    baseAtk: 0,
    formationAtkBonusPercent: 0,
    petAtkBonusPercent: 0,
    statAtk: 0,
    flatPetAtk: 0
  },
  critDamagePercent: 0,
  specificAtkBuffs: [],
  skillMultiplierPercent: 0,
  damageBonusBuffs: [],
  isWeaknessHit: false
});

const calculatedDamage = computed(() => {
  try {
    return Math.round(calculateDamage(formData));
  } catch (error) {
    console.error('Damage calculation error:', error);
    return 0;
  }
});

// Buff management functions
const addSpecificAtkBuff = () => {
  formData.specificAtkBuffs.push({
    note: '',
    valuePercent: 0
  });
};

const removeSpecificAtkBuff = (index: number) => {
  formData.specificAtkBuffs.splice(index, 1);
};

const addDamageBonusBuff = () => {
  formData.damageBonusBuffs.push({
    note: '',
    valuePercent: 0
  });
};

const removeDamageBonusBuff = (index: number) => {
  formData.damageBonusBuffs.splice(index, 1);
};

const resetForm = () => {
  Object.assign(formData, {
    atkStats: {
      baseAtk: 0,
      formationAtkBonusPercent: 0,
      petAtkBonusPercent: 0,
      statAtk: 0,
      flatPetAtk: 0
    },
    critDamagePercent: 0,
    specificAtkBuffs: [],
    skillMultiplierPercent: 0,
    damageBonusBuffs: [],
    isWeaknessHit: false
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
        <!-- Two Column Section: Character Stats & Skill/Damage -->
        <div class="two-column-section">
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
          </div>
        </div>

        <div class="single-column-section">
          <!-- Specific ATK Buffs Section -->
          <div class="form-section">
            <div class="section-header">
              <h4 class="section-title">Specific ATK Buffs</h4>
              <button 
                type="button" 
                class="add-btn" 
                @click="addSpecificAtkBuff"
                title="Add Specific ATK Buff"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Add Buff
              </button>
            </div>
            
            <div v-if="formData.specificAtkBuffs.length === 0" class="empty-state">
              <p>No specific ATK buffs added. Click "Add Buff" to add one.</p>
            </div>
            
            <div v-else class="buff-list">
              <div 
                v-for="(buff, index) in formData.specificAtkBuffs" 
                :key="index" 
                class="buff-row"
              >
                <div class="buff-inputs">
                  <InputBase 
                    v-model="buff.note" 
                    title="Buff Name" 
                    placeholder="e.g., Physical ATK Buff"
                    type="text"
                  />
                  <InputBase 
                    v-model="buff.valuePercent" 
                    title="Value %" 
                    placeholder="e.g., 25"
                  />
                </div>
                <button 
                  type="button" 
                  class="remove-btn" 
                  @click="removeSpecificAtkBuff(index)"
                  title="Remove this buff"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Damage Bonus Buffs Section -->
          <div class="form-section">
            <div class="section-header">
              <h4 class="section-title">Damage Bonus Buffs</h4>
              <button 
                type="button" 
                class="add-btn" 
                @click="addDamageBonusBuff"
                title="Add Damage Bonus Buff"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Add Buff
              </button>
            </div>
            
            <div v-if="formData.damageBonusBuffs.length === 0" class="empty-state">
              <p>No damage bonus buffs added. Click "Add Buff" to add one.</p>
            </div>
            
            <div v-else class="buff-list">
              <div 
                v-for="(buff, index) in formData.damageBonusBuffs" 
                :key="index" 
                class="buff-row"
              >
                <div class="buff-inputs">
                  <InputBase 
                    v-model="buff.note" 
                    title="Buff Name" 
                    placeholder="e.g., Skill Damage Bonus"
                    type="text"
                  />
                  <InputBase 
                    v-model="buff.valuePercent" 
                    title="Value %" 
                    placeholder="e.g., 15"
                  />
                </div>
                <button 
                  type="button" 
                  class="remove-btn" 
                  @click="removeDamageBonusBuff(index)"
                  title="Remove this buff"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            </div>
          </div>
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

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
}

.section-header .section-title {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.add-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--radius);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.add-btn:hover {
  background: var(--primary-dark);
  transform: translateY(-1px);
  box-shadow: var(--shadow);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-xl);
  color: var(--text-muted);
  font-style: italic;
  background: var(--bg-secondary);
  border: 2px dashed var(--border);
  border-radius: var(--radius);
}

.buff-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.buff-row {
  display: flex;
  align-items: flex-end;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  transition: all 0.2s ease;
}

.buff-row:hover {
  border-color: var(--border-light);
  box-shadow: var(--shadow-sm);
}

.buff-inputs {
  flex: 1;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--spacing-md);
}

.remove-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: var(--error);
  color: white;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.remove-btn:hover {
  background: #dc2626;
  transform: translateY(-1px);
  box-shadow: var(--shadow);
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
  
  .section-header {
    flex-direction: column;
    align-items: stretch;
    gap: var(--spacing-md);
  }
  
  .buff-inputs {
    grid-template-columns: 1fr;
    gap: var(--spacing-sm);
  }
  
  .buff-row {
    flex-direction: column;
    align-items: stretch;
  }
  
  .remove-btn {
    align-self: flex-end;
    width: auto;
    padding: var(--spacing-xs) var(--spacing-sm);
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
  
  .damage-display {
    padding: var(--spacing-md);
  }
  
  .form-section {
    padding: var(--spacing-sm);
  }
}
</style>
