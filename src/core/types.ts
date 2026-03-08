export type MoveDirection = 'up' | 'down' | 'left' | 'right';

export interface Tile {
  id: string;
  x: number;
  y: number;
  value: number;
  mergedFrom?: [string, string];
}

export interface BoardState {
  size: number;
  tiles: Tile[];
  score: number;
  bestScore: number;
  moveCount: number;
  ended: boolean;
  won: boolean;
  seed?: number;
}

export interface MoveResult {
  moved: boolean;
  scoreDelta: number;
  spawned?: Tile;
  state: BoardState;
}

export interface EngineConfig {
  boardSize?: number;
  targetValue?: number;
  seed?: number;
}
