import type { IMode } from './IMode';
import type { BoardState, EngineConfig, MoveDirection, MoveResult } from '../core/types';

export const classic2048Mode: IMode = {
  id: 'classic-2048',
  displayName: 'Classic 2048',
  description: '标准 2048 玩法。',

  createInitialState(base: BoardState, _config: Required<EngineConfig>): BoardState {
    // TODO: 初始化两个随机方块
    return { ...base };
  },

  applyMove(state: BoardState, _direction: MoveDirection, _config: Required<EngineConfig>): MoveResult {
    // TODO: 实现标准滑动合并与随机生成
    return {
      moved: false,
      scoreDelta: 0,
      state,
    };
  },
};
