import type { IMode } from './IMode';
import type { BoardState, EngineConfig, MoveDirection, MoveResult } from '../core/types';

export interface DropMergeParams {
  boardCols: number;
  boardRows: number;
  spawnWeight2: number;
  spawnWeight4: number;
  comboScoreBonus: number;
  revivePerRoundLimit: number;
}

export const defaultDropMergeParams: DropMergeParams = {
  boardCols: 6,
  boardRows: 8,
  spawnWeight2: 0.9,
  spawnWeight4: 0.1,
  comboScoreBonus: 0.15,
  revivePerRoundLimit: 1,
};

/**
 * 主推模式：Drop Merge 2048（列投放 + 下落合并）
 */
export const dropMerge2048Mode: IMode = {
  id: 'drop-merge-2048',
  displayName: 'Drop Merge 2048',
  description: '选择列投放数字块，触底后结算连锁合并。',

  createInitialState(base: BoardState, _config: Required<EngineConfig>): BoardState {
    return {
      ...base,
      // TODO: 初始化模式特有状态（当前块、连锁层数、可复活次数）
    };
  },

  applyMove(state: BoardState, _direction: MoveDirection, _config: Required<EngineConfig>): MoveResult {
    // TODO: 当前 move direction 仅作接口占位；Drop 模式将扩展为“列选择输入”
    return {
      moved: false,
      scoreDelta: 0,
      state,
    };
  },
};
