import type { IMode } from './IMode';
import type { BoardState, EngineConfig, MoveDirection, MoveResult } from '../core/types';

export const portalMergeMode: IMode = {
  id: 'portal-merge',
  displayName: 'Portal Merge',
  description: '传送门棋盘，提升策略深度。',

  createInitialState(base: BoardState, _config: Required<EngineConfig>): BoardState {
    return { ...base };
  },

  applyMove(state: BoardState, _direction: MoveDirection, _config: Required<EngineConfig>): MoveResult {
    // TODO: 传送门规则与合并顺序定义
    return {
      moved: false,
      scoreDelta: 0,
      state,
    };
  },
};
