import type { IMode } from './IMode';
import { classic2048Mode } from './classic2048';
import { timeAttackComboMode } from './timeAttackCombo';
import { obstacleSurvivalMode } from './obstacleSurvival';
import { portalMergeMode } from './portalMerge';

export const modeRegistry: Record<string, IMode> = {
  [classic2048Mode.id]: classic2048Mode,
  [timeAttackComboMode.id]: timeAttackComboMode,
  [obstacleSurvivalMode.id]: obstacleSurvivalMode,
  [portalMergeMode.id]: portalMergeMode,
};

export * from './IMode';
export * from './classic2048';
export * from './timeAttackCombo';
export * from './obstacleSurvival';
export * from './portalMerge';
