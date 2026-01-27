export interface CharacterAtkStats {
  baseAtk: number;
  formationAtkBonusPercent: number;
  petAtkBonusPercent: number;
  statAtk: number;   
  flatPetAtk: number;
}

export interface Buff {
  note: string;
  valuePercent: number;
}

export interface FinalDamageForm {
  atkStats: CharacterAtkStats;
  critDamagePercent: number;
  specificAtkBuffs: Buff[];
  skillMultiplierPercent: number;
  damageBonusBuffs: Buff[];
  isWeaknessHit: boolean;
}