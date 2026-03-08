import type { IMode } from './IMode';
import type { BoardState, EngineConfig, MoveDirection, MoveResult } from '../core/types';

/**
 * 主推 MVP 模式：限时连击（Time Attack Combo）
 */
export const timeAttackComboMode: IMode = {
  id: 'time-attack-combo',
  displayName: 'Time Attack Combo',
  description: '90 秒冲分，连续合并叠加倍率。',

  createInitialState(base: BoardState, _config: Required<EngineConfig>): BoardState {
    return {
      ...base,
      // mode 扩展字段先挂在 any（后续将收敛成 ModeState）
      // @ts-expect-error skeleton stage
      timerMs: 90_000,
      // @ts-expect-error skeleton stage
      comboMultiplier: 1,
    } as BoardState;
  },

  applyMove(state: BoardState, _direction: MoveDirection, _config: Required<EngineConfig>): MoveResult {
    // TODO: 结算连击倍率 + 时间递减 + 奖励广告延时逻辑
    return {
      moved: false,
      scoreDelta: 0,
      state,
    };
  },
};
