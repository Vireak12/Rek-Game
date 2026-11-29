export type Player = "red" | "blue";
export type PieceKind = "king" | "soldier" | "horse";
export type Position = { row: number; col: number };
export type Piece = { id: string; owner: Player; kind: PieceKind };
export type Board = (Piece | null)[][];
export type GameMove = { from: Position; to: Position };
export type MoveResult = {
  board: Board;
  captured: Piece[];
  winner: Player | null;
};
export type AiLevel = "easy" | "medium" | "hard" | "expert";

const directions = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
] as const;

export function opponent(player: Player): Player {
  return player === "red" ? "blue" : "red";
}

export function createInitialBoard(): Board {
  const board: Board = Array.from({ length: 8 }, () =>
    Array<Piece | null>(8).fill(null)
  );

  for (let col = 0; col < 8; col += 1) {
    if (col < 7) {
      board[0][col] = { id: `blue-back-${col}`, owner: "blue", kind: "soldier" };
      board[7][col + 1] = {
        id: `red-back-${col + 1}`,
        owner: "red",
        kind: "soldier",
      };
    }
    board[2][col] = { id: `blue-front-${col}`, owner: "blue", kind: "horse" };
    board[5][col] = { id: `red-front-${col}`, owner: "red", kind: "horse" };
  }
  board[1][7] = { id: "blue-king", owner: "blue", kind: "king" };
  board[6][0] = { id: "red-king", owner: "red", kind: "king" };

  return board;
}

export function createCaptureExample(type: "custodian" | "no-capture"): Board {
  const board: Board = Array.from({ length: 8 }, () =>
    Array<Piece | null>(8).fill(null)
  );
  if (type === "custodian") {
    board[3][2] = { id: "c1", owner: "blue", kind: "soldier" };
    board[3][3] = { id: "c2", owner: "red", kind: "soldier" };
    board[3][4] = { id: "c3", owner: "blue", kind: "soldier" };
  } else {
    board[4][5] = { id: "mover", owner: "red", kind: "soldier" };
    board[4][6] = { id: "enemy", owner: "blue", kind: "soldier" };
    board[4][7] = { id: "ally", owner: "red", kind: "soldier" };
  }
  return board;
}

export function getValidMoves(
  board: Board,
  from: Position,
  kingLock = false
): Position[] {
  const piece = board[from.row]?.[from.col];
  if (!piece || (kingLock && piece.kind === "king")) return [];

  const moves: Position[] = [];
  for (const [dr, dc] of directions) {
    let row = from.row + dr;
    let col = from.col + dc;
    while (row >= 0 && row < 8 && col >= 0 && col < 8 && !board[row][col]) {
      moves.push({ row, col });
      row += dr;
      col += dc;
    }
  }
  return moves;
}

// កែសម្រួល៖ ពិនិត្យការគាបស៊ីតែទៅលើកូនរបស់គូប្រកួត (targetPlayer) ប៉ុណ្ណោះ
function getSurroundedPositions(board: Board, targetPlayer: Player): Position[] {
  const surrounded: Position[] = [];
  const visited = new Set<string>();

  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (!piece || piece.owner !== targetPlayer) continue;

      const startKey = `${row},${col}`;
      if (visited.has(startKey)) continue;

      const component: Position[] = [];
      const pending: Position[] = [{ row, col }];
      let hasEscape = false;

      while (pending.length) {
        const position = pending.pop();
        if (!position) continue;
        const key = `${position.row},${position.col}`;
        if (visited.has(key)) continue;
        visited.add(key);

        const componentPiece = board[position.row][position.col];
        if (!componentPiece || componentPiece.owner !== targetPlayer) continue;
        component.push(position);

        for (const [dr, dc] of directions) {
          const nextRow = position.row + dr;
          const nextCol = position.col + dc;
          if (nextRow < 0 || nextRow >= 8 || nextCol < 0 || nextCol >= 8) continue;

          const neighbor = board[nextRow][nextCol];
          if (!neighbor) {
            hasEscape = true;
          } else if (neighbor.owner === targetPlayer) {
            pending.push({ row: nextRow, col: nextCol });
          }
        }
      }

      if (!hasEscape) {
        surrounded.push(...component);
      }
    }
  }

  return surrounded;
}

export function applyMove(
  original: Board,
  move: GameMove,
  kingLock = false
): MoveResult {
  const piece = original[move.from.row]?.[move.from.col];
  if (
    !piece ||
    !getValidMoves(original, move.from, kingLock).some(
      (pos) => pos.row === move.to.row && pos.col === move.to.col
    )
  ) {
    return { board: original, captured: [], winner: null };
  }

  const board = original.map((row) => row.slice());
  board[move.to.row][move.to.col] = piece;
  board[move.from.row][move.from.col] = null;

  const enemy = opponent(piece.owner);
  const rekCapturedPositions = new Set<string>();

  // ១. ពិនិត្យការស៊ីបែប «រែក» (Custodian Capture)
  for (const [dr, dc] of [
    [0, 1],
    [1, 0],
  ] as const) {
    const firstRow = move.to.row + dr;
    const firstCol = move.to.col + dc;
    const secondRow = move.to.row - dr;
    const secondCol = move.to.col - dc;
    const first = board[firstRow]?.[firstCol];
    const second = board[secondRow]?.[secondCol];

    if (first?.owner === enemy && second?.owner === enemy) {
      rekCapturedPositions.add(`${firstRow},${firstCol}`);
      rekCapturedPositions.add(`${secondRow},${secondCol}`);
    }
  }

  const captured: Piece[] = [];
  let didRekCapture = false;

  for (const key of rekCapturedPositions) {
    const [row, col] = key.split(",").map(Number);
    const victim = board[row][col];
    if (victim) {
      captured.push(victim);
      board[row][col] = null;
      didRekCapture = true;
    }
  }

  // ២. ពិនិត្យការស៊ីបែប «គាប/ខ្ទប់» ទៅលើកូនគូប្រកួតប៉ុណ្ណោះ
  for (const pos of getSurroundedPositions(board, enemy)) {
    // ក្នុង Mode kingLock (មិនរែកចាញ់) ហាមគាបស៊ីកូនស្តេចដោយផ្ទាល់ បើមិនទាន់រែក
    if (kingLock && board[pos.row][pos.col]?.kind === "king") continue;

    const victim = board[pos.row][pos.col];
    if (victim) {
      captured.push(victim);
      board[pos.row][pos.col] = null;
    }
  }

  // ៣. កំណត់អ្នកឈ្នះ
  const kingCaptured = captured.some(
    (victim) => victim.owner === enemy && victim.kind === "king"
  );

  // បើ kingLock = true (មិនរែកចាញ់)៖ ឈ្នះនៅពេលរែកស៊ីបាន (didRekCapture) ឬស៊ីស្តេចបាន
  // បើ kingLock = false (លេងធម្មតា)៖ ឈ្នះនៅពេលស៊ីស្តេចគូប្រកួតបាន
  const winner = kingLock
    ? didRekCapture || kingCaptured
      ? piece.owner
      : null
    : kingCaptured
    ? piece.owner
    : null;

  return { board, captured, winner };
}

export function listMoves(
  board: Board,
  player: Player,
  kingLock = false
): GameMove[] {
  const moves: GameMove[] = [];
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      if (board[row][col]?.owner !== player) continue;
      for (const to of getValidMoves(board, { row, col }, kingLock)) {
        moves.push({ from: { row, col }, to });
      }
    }
  }
  return moves;
}

function evaluate(board: Board, perspective: Player): number {
  let score = 0;
  let kingSafety = 0;
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (!piece) continue;
      const value = piece.kind === "king" ? 100 : 10;
      const sign = piece.owner === perspective ? 1 : -1;
      score += value * sign;
      if (piece.kind === "king") {
        const openNeighbors = directions.filter(([dr, dc]) => {
          const r = row + dr;
          const c = col + dc;
          return r >= 0 && r < 8 && c >= 0 && c < 8 && !board[r][c];
        }).length;
        kingSafety += sign * openNeighbors * 3;
      }
    }
  }
  return score + kingSafety;
}

function chooseEasyMove(board: Board, kingLock: boolean): GameMove | null {
  const moves = listMoves(board, "blue", kingLock);
  if (!moves.length) return null;
  return moves[Math.floor(Math.random() * moves.length)];
}

function chooseMediumMove(board: Board, kingLock: boolean): GameMove | null {
  const moves = listMoves(board, "blue", kingLock);
  if (!moves.length) return null;

  let bestMove = moves[0];
  let bestScore = Number.NEGATIVE_INFINITY;
  for (const move of moves) {
    const result = applyMove(board, move, kingLock);
    if (result.winner === "blue") return move;
    let score = evaluate(result.board, "blue");
    const replies = listMoves(result.board, "red", kingLock);
    if (replies.length) {
      let worstReply = Number.POSITIVE_INFINITY;
      for (const reply of replies) {
        const afterReply = applyMove(result.board, reply, kingLock);
        const replyScore =
          afterReply.winner === "red"
            ? -10000
            : evaluate(afterReply.board, "blue");
        worstReply = Math.min(worstReply, replyScore);
      }
      score = worstReply;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }
  return bestMove;
}

function chooseHardMove(board: Board, kingLock: boolean): GameMove | null {
  return chooseSearchMove(board, kingLock, 3);
}

function chooseExpertMove(board: Board, kingLock: boolean): GameMove | null {
  return chooseSearchMove(board, kingLock, 4);
}

function minimax(
  board: Board,
  depth: number,
  alpha: number,
  beta: number,
  turn: Player,
  kingLock: boolean
): number {
  if (depth === 0) return evaluate(board, "blue");

  const moves = listMoves(board, turn, kingLock);
  if (!moves.length) return turn === "blue" ? -10000 : 10000;

  if (turn === "blue") {
    let best = Number.NEGATIVE_INFINITY;
    for (const move of moves) {
      const result = applyMove(board, move, kingLock);
      const score = result.winner === "blue"
        ? 10000
        : result.winner === "red"
          ? -10000
          : minimax(result.board, depth - 1, alpha, beta, "red", kingLock);
      best = Math.max(best, score);
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  }

  let best = Number.POSITIVE_INFINITY;
  for (const move of moves) {
    const result = applyMove(board, move, kingLock);
    const score = result.winner === "blue"
      ? 10000
      : result.winner === "red"
        ? -10000
        : minimax(result.board, depth - 1, alpha, beta, "blue", kingLock);
    best = Math.min(best, score);
    beta = Math.min(beta, best);
    if (beta <= alpha) break;
  }
  return best;
}

function chooseSearchMove(
  board: Board,
  kingLock: boolean,
  depth: number
): GameMove | null {
  const moves = listMoves(board, "blue", kingLock);
  if (!moves.length) return null;

  let bestMove = moves[0];
  let bestScore = Number.NEGATIVE_INFINITY;
  for (const move of moves) {
    const result = applyMove(board, move, kingLock);
    const score = result.winner === "blue"
      ? 10000
      : result.winner === "red"
        ? -10000
        : minimax(result.board, depth - 1, Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY, "red", kingLock);
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }
  return bestMove;
}

export function chooseAiMove(
  board: Board,
  level: AiLevel = "medium",
  kingLock = false
): GameMove | null {
  if (level === "easy") return chooseEasyMove(board, kingLock);
  if (level === "hard") return chooseHardMove(board, kingLock);
  if (level === "expert") return chooseExpertMove(board, kingLock);
  return chooseMediumMove(board, kingLock);
}

export function getRecommendedMoves(
  board: Board,
  player: Player,
  kingLock = false,
  limit = 3
): GameMove[] {
  const moves = listMoves(board, player, kingLock);

  return moves
    .map((move) => {
      const result = applyMove(board, move, kingLock);
      const enemyCaptures = result.captured.filter((piece) => piece.owner !== player).length;
      const enemyKingCaptured = result.captured.some((piece) =>
        piece.owner !== player && piece.kind === "king"
      );
      const destinationCenter = 7 - (Math.abs(move.to.row - 3.5) + Math.abs(move.to.col - 3.5));

      return {
        move,
        score:
          (result.winner === player ? 10000 : 0) +
          (enemyKingCaptured ? 5000 : 0) +
          enemyCaptures * 100 +
          destinationCenter,
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.max(0, limit))
    .map(({ move }) => move);
}
