import type { BoardState, Tile } from './types';

export function createInitialBoard(size = 4): BoardState {
  return {
    size,
    tiles: [],
    score: 0,
    bestScore: 0,
    moveCount: 0,
    ended: false,
    won: false,
  };
}

export function cloneBoard(state: BoardState): BoardState {
  return {
    ...state,
    tiles: state.tiles.map((tile) => ({ ...tile })),
  };
}

export function findTile(state: BoardState, x: number, y: number): Tile | undefined {
  return state.tiles.find((tile) => tile.x === x && tile.y === y);
}

export function upsertTile(state: BoardState, tile: Tile): BoardState {
  const next = cloneBoard(state);
  const index = next.tiles.findIndex((it) => it.id === tile.id);
  if (index >= 0) {
    next.tiles[index] = tile;
  } else {
    next.tiles.push(tile);
  }
  return next;
}
