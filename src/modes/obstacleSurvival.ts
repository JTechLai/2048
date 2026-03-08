import type { IMode } from './IMode';
import type { BoardState, EngineConfig, MoveDirection, MoveResult } from '../core/types';

export const obstacleSurvivalMode: IMode = {
  id: 'obstacle-survival',
  displayName: 'Obstacle Survival',
  description: '周期性生成障碍块，强调生存与清障。',

  createInitialState(base: BoardState, _config: Required<EngineConfig>): BoardState {
    return { ...base };
  },

  applyMove(state: BoardState, _direction: MoveDirection, _config: Required<EngineConfig>): MoveResult {
    // TODO: 障碍块生成与清除机制
    return {
      moved: false,
      scoreDelta: 0,
      state,
    };
  },
};
