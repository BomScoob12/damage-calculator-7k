import { reactive, computed } from 'vue';
import { calculateDamage } from '../lib/damage-calculator';
import type { FinalDamageForm } from '../constants/type';

export function useDamageCalculator() {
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

  // Specific ATK Buffs management
  const addSpecificAtkBuff = () => {
    formData.specificAtkBuffs.push({
      note: '',
      valuePercent: 0
    });
  };

  const removeSpecificAtkBuff = (index: number) => {
    formData.specificAtkBuffs.splice(index, 1);
  };

  const updateSpecificAtkBuff = (index: number, field: 'note' | 'valuePercent', value: string | number) => {
    if (index >= 0 && index < formData.specificAtkBuffs.length) {
      const buff = formData.specificAtkBuffs[index];
      if (buff) {
        buff[field] = value as never;
      }
    }
  };

  // Damage Bonus Buffs management
  const addDamageBonusBuff = () => {
    formData.damageBonusBuffs.push({
      note: '',
      valuePercent: 0
    });
  };

  const removeDamageBonusBuff = (index: number) => {
    formData.damageBonusBuffs.splice(index, 1);
  };

  const updateDamageBonusBuff = (index: number, field: 'note' | 'valuePercent', value: string | number) => {
    if (index >= 0 && index < formData.damageBonusBuffs.length) {
      const buff = formData.damageBonusBuffs[index];
      if (buff) {
        buff[field] = value as never;
      }
    }
  };

  // Reset form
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

  return {
    formData,
    calculatedDamage,
    addSpecificAtkBuff,
    removeSpecificAtkBuff,
    updateSpecificAtkBuff,
    addDamageBonusBuff,
    removeDamageBonusBuff,
    updateDamageBonusBuff,
    resetForm
  };
}