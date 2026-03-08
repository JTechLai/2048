import type { BoardState, EngineConfig, MoveDirection, MoveResult } from '../core/types';

export interface IMode {
  id: string;
  displayName: string;
  description: string;

  createInitialState(base: BoardState, config: Required<EngineConfig>): BoardState;
  applyMove(state: BoardState, direction: MoveDirection, config: Required<EngineConfig>): MoveResult;
}
