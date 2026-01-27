import type { Buff, CharacterAtkStats, FinalDamageForm } from "../constants/type";

const PERCENT_DIVISOR = 100;
const WEAKNESS_MULTIPLIER = 1.3;

const calculateBuffMultiplier = (buffs: Buff[]): number => {
  const totalPercent = buffs.reduce((sum, buff) => sum + buff.valuePercent, 0);
  return totalPercent / PERCENT_DIVISOR;
};

const calculateCharacterAtk = (stats: CharacterAtkStats): number => {
  const { baseAtk, formationAtkBonusPercent, petAtkBonusPercent, statAtk, flatPetAtk } = stats;
  
  const formationBonus = baseAtk * (formationAtkBonusPercent / PERCENT_DIVISOR);
  const petBonus = baseAtk * (petAtkBonusPercent / PERCENT_DIVISOR);
  
  return statAtk + formationBonus + petBonus + flatPetAtk;
};

export const calculateDamage = (form: FinalDamageForm): number => {
  const {
    atkStats,
    critDamagePercent,
    specificAtkBuffs,
    damageBonusBuffs,
    skillMultiplierPercent,
    isWeaknessHit
  } = form;

  const totalAtk = calculateCharacterAtk(atkStats);
  const specificAtkMultiplier = calculateBuffMultiplier(specificAtkBuffs);
  const damageBonusMultiplier = calculateBuffMultiplier(damageBonusBuffs);
  
  // แปลงค่า Skill Multiplier จาก Percent เป็น Ratio (250% -> 2.5)
  const skillRatio = skillMultiplierPercent / PERCENT_DIVISOR;
  const critRatio = critDamagePercent / PERCENT_DIVISOR;

  // (ATK * SpecificBuff) * Skill multiplier * (1 + Crit + Bonus)
  let totalDamage = (totalAtk * (1 + specificAtkMultiplier)) 
    * (1 + skillRatio) 
    * (1 + critRatio + damageBonusMultiplier);

  if (isWeaknessHit) {
    totalDamage *= WEAKNESS_MULTIPLIER;
  }

  return totalDamage;
};