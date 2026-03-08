import type { BoardState, EngineConfig, MoveDirection, MoveResult } from './types';
import { createInitialBoard } from './board';
import type { IMode } from '../modes/IMode';

/**
 * 纯逻辑引擎（不依赖任何平台 API）
 */
export class CoreEngine {
  private state: BoardState;
  private readonly mode: IMode;
  private readonly config: Required<EngineConfig>;

  constructor(mode: IMode, config: EngineConfig = {}) {
    this.mode = mode;
    this.config = {
      boardSize: config.boardSize ?? 4,
      targetValue: config.targetValue ?? 2048,
      seed: config.seed ?? Date.now(),
    };
    this.state = this.mode.createInitialState(createInitialBoard(this.config.boardSize), this.config);
  }

  getState(): BoardState {
    return this.state;
  }

  reset(): BoardState {
    this.state = this.mode.createInitialState(createInitialBoard(this.config.boardSize), this.config);
    return this.state;
  }

  move(direction: MoveDirection): MoveResult {
    const result = this.mode.applyMove(this.state, direction, this.config);
    this.state = result.state;
    return result;
  }
}
