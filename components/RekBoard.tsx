"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import PieceArtwork from "@/components/PieceArtwork";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import {
  applyMove,
  chooseAiMove,
  createInitialBoard,
  getRecommendedMoves,
  getValidMoves,
  type AiLevel,
  type Board,
  type GameMove,
  type Piece,
  type Player,
  type Position,
} from "@/lib/game";

type GameMode = "ai" | "friend";
type SavedGame = {
  board: Board;
  turn: Player;
  selected: Position | null;
  kingLock: boolean;
  winner: Player | null;
  history: string[];
  captured: Record<Player, number>;
  totalCaptured: number;
  aiLevel: AiLevel;
  levelChosen: boolean;
};

function isPosition(value: unknown): value is Position {
  return typeof value === "object" && value !== null &&
    "row" in value && Number.isInteger(value.row) && Number(value.row) >= 0 && Number(value.row) < 8 &&
    "col" in value && Number.isInteger(value.col) && Number(value.col) >= 0 && Number(value.col) < 8;
}

function isSavedGame(value: unknown): value is SavedGame {
  if (typeof value !== "object" || value === null) return false;
  if (
    !("board" in value) || !Array.isArray(value.board) || value.board.length !== 8 ||
    !value.board.every((row) => Array.isArray(row) && row.length === 8 && row.every((piece) =>
      piece === null || (
        typeof piece === "object" && piece !== null &&
        "id" in piece && typeof piece.id === "string" &&
        "owner" in piece && (piece.owner === "red" || piece.owner === "blue") &&
        "kind" in piece && (piece.kind === "king" || piece.kind === "soldier" || piece.kind === "horse")
      )
    )) ||
    !("turn" in value) || (value.turn !== "red" && value.turn !== "blue") ||
    !("selected" in value) || (value.selected !== null && !isPosition(value.selected)) ||
    !("kingLock" in value) || typeof value.kingLock !== "boolean" ||
    !("winner" in value) || (value.winner !== null && value.winner !== "red" && value.winner !== "blue") ||
    !("history" in value) || !Array.isArray(value.history) || !value.history.every((move) => typeof move === "string") ||
    !("captured" in value) || typeof value.captured !== "object" || value.captured === null ||
    !("red" in value.captured) || !Number.isInteger(value.captured.red) || Number(value.captured.red) < 0 ||
    !("blue" in value.captured) || !Number.isInteger(value.captured.blue) || Number(value.captured.blue) < 0 ||
    !("totalCaptured" in value) || !Number.isInteger(value.totalCaptured) || Number(value.totalCaptured) < 0 ||
    !("aiLevel" in value) || (value.aiLevel !== "easy" && value.aiLevel !== "medium" && value.aiLevel !== "hard" && value.aiLevel !== "expert") ||
    !("levelChosen" in value) || typeof value.levelChosen !== "boolean"
  ) return false;
  return true;
}

function samePosition(a: Position, b: Position) {
  return a.row === b.row && a.col === b.col;
}

function coord(pos: Position) {
  return `${String.fromCharCode(65 + pos.col)}${8 - pos.row}`;
}

export function RekMiniBoard({ board }: { board: Board }) {
  return (
    <div className="mini-board" aria-label="Capture example board">
      {board.flatMap((row, rowIndex) => row.map((piece, colIndex) => (
        <div className={`mini-square ${(rowIndex + colIndex) % 2 ? "shade" : ""}`} key={`${rowIndex}-${colIndex}`}>
          {piece && <span className={`piece ${piece.owner} ${piece.kind}`}><PieceArtwork owner={piece.owner} kind={piece.kind} /></span>}
        </div>
      )))}
    </div>
  );
}

export default function RekBoard({ mode }: { mode: GameMode }) {
  const router = useRouter();
  const { t, lang } = useLanguage();
  const { boardTheme } = useTheme();
  const [board, setBoard] = useState<Board>(() => createInitialBoard());
  const [turn, setTurn] = useState<Player>("red");
  const [selected, setSelected] = useState<Position | null>(null);
  const [kingLock, setKingLock] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [captured, setCaptured] = useState<Record<Player, number>>({ red: 0, blue: 0 });
  const [totalCaptured, setTotalCaptured] = useState(0);
  const [savingStats, setSavingStats] = useState(false);
  const [statsError, setStatsError] = useState("");
  const [gameSaveError, setGameSaveError] = useState("");
  const [exitConfirmation, setExitConfirmation] = useState(false);
  const [exitError, setExitError] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [aiLevel, setAiLevel] = useState<AiLevel>("medium");
  const [levelChosen, setLevelChosen] = useState(mode !== "ai");
  const [movingPiece, setMovingPiece] = useState<{
    piece: Piece;
    left: number;
    top: number;
    size: number;
    dx: number;
    dy: number;
    playing: boolean;
  } | null>(null);
  const [animatedMove, setAnimatedMove] = useState<GameMove | null>(null);
  const gameStorageKey = `rek-game-${mode}`;

  const validMoves = useMemo(
    () => selected ? getValidMoves(board, selected, kingLock) : [],
    [board, selected, kingLock],
  );

  const recommendedMoves = useMemo(
    () => !winner && turn === "red"
      ? getRecommendedMoves(board, "red", kingLock, 3)
      : [],
    [board, winner, turn, kingLock],
  );

  useEffect(() => {
    if (hydrated) return;
    try {
      const currentUrl = new URL(window.location.href);
      const chooseLevel = mode === "ai" && currentUrl.searchParams.get("selectLevel") === "1";
      if (chooseLevel) {
        currentUrl.searchParams.delete("selectLevel");
        window.history.replaceState(window.history.state, "", currentUrl);
        setLevelChosen(false);
        return;
      }

      const savedGame = localStorage.getItem(gameStorageKey);
      if (savedGame) {
        let parsed: unknown;
        try {
          parsed = JSON.parse(savedGame);
        } catch {
          setGameSaveError(t("gameSaveCorrupt"));
          return;
        }
        if (!isSavedGame(parsed)) {
          setGameSaveError(t("gameSaveCorrupt"));
          return;
        }
        setBoard(parsed.board);
        setTurn(parsed.turn);
        setSelected(parsed.selected);
        setKingLock(parsed.kingLock);
        setWinner(parsed.winner);
        setHistory(parsed.history);
        setCaptured(parsed.captured);
        setTotalCaptured(parsed.totalCaptured);
        setAiLevel(parsed.aiLevel);
        setLevelChosen(parsed.levelChosen);
        setSavingStats(Boolean(parsed.winner));
      }
    } catch {
      setGameSaveError(t("gameSaveReadError"));
    } finally {
      setHydrated(true);
    }
  }, [gameStorageKey, hydrated, t]);

  useEffect(() => {
    if (!hydrated || mode !== "ai" || turn !== "blue" || winner || !levelChosen) return;
    const timer = window.setTimeout(() => {
      const move = chooseAiMove(board, aiLevel, kingLock);
      if (move) performMove(move);
    }, 350);
    return () => window.clearTimeout(timer);
    // performMove is deliberately tied to the current position and turn.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, board, turn, winner, mode, kingLock, aiLevel, levelChosen]);

  useEffect(() => {
    if (!hydrated || !winner || savingStats) return;
    setSavingStats(true);
    const existing = localStorage.getItem("rek-stats");
    let stats = { wins: 0, losses: 0, captured: 0 };
    if (existing) {
      try {
        const parsed: unknown = JSON.parse(existing);
        if (
          typeof parsed === "object" && parsed !== null &&
          "wins" in parsed && "losses" in parsed && "captured" in parsed &&
          [parsed.wins, parsed.losses, parsed.captured].every((value) => Number.isInteger(value) && Number(value) >= 0)
        ) {
          stats = {
            wins: Number(parsed.wins),
            losses: Number(parsed.losses),
            captured: Number(parsed.captured),
          };
        } else {
          setStatsError(t("statsErrorWarning"));
          return;
        }
      } catch {
        setStatsError(t("statsErrorRead"));
        return;
      }
    }
    const playerWon = winner === "red";
    localStorage.setItem("rek-stats", JSON.stringify({
      wins: stats.wins + (playerWon ? 1 : 0),
      losses: stats.losses + (playerWon ? 0 : 1),
      captured: stats.captured + totalCaptured,
    }));
  }, [hydrated, winner, totalCaptured, mode, savingStats, t]);

  useEffect(() => {
    if (!hydrated) return;
    const savedGame: SavedGame = {
      board,
      turn,
      selected,
      kingLock,
      winner,
      history,
      captured,
      totalCaptured,
      aiLevel,
      levelChosen,
    };
    try {
      localStorage.setItem(gameStorageKey, JSON.stringify(savedGame));
    } catch {
      setGameSaveError(t("gameSaveWriteError"));
    }
  }, [
    hydrated, gameStorageKey, board, turn, selected, kingLock, winner, history,
    captured, totalCaptured, aiLevel, levelChosen, t,
  ]);

  function performMove(move: GameMove) {
    const movedPiece = board[move.from.row][move.from.col];
    if (!movedPiece) return;
    const result = applyMove(board, move, kingLock);
    if (result.board === board) return;

    const sourceSquare = document.querySelector<HTMLElement>(
      `[data-board-pos="${move.from.row}-${move.from.col}"]`,
    );
    const destinationSquare = document.querySelector<HTMLElement>(
      `[data-board-pos="${move.to.row}-${move.to.col}"]`,
    );
    if (sourceSquare && destinationSquare) {
      const sourceRect = sourceSquare.getBoundingClientRect();
      const destinationRect = destinationSquare.getBoundingClientRect();
      const size = sourceRect.width * 0.68;
      setMovingPiece({
        piece: movedPiece,
        left: sourceRect.left + (sourceRect.width - size) / 2,
        top: sourceRect.top + (sourceRect.height - size) / 2,
        size,
        dx: destinationRect.left + (destinationRect.width - size) / 2 -
          (sourceRect.left + (sourceRect.width - size) / 2),
        dy: destinationRect.top + (destinationRect.height - size) / 2 -
          (sourceRect.top + (sourceRect.height - size) / 2),
        playing: false,
      });
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setMovingPiece((current) => current ? { ...current, playing: true } : null);
        });
      });
      window.setTimeout(() => setMovingPiece(null), 430);
    }

    const victims = { ...captured };
    result.captured.forEach((piece) => { victims[piece.owner] += 1; });
    const enemyVictimCount = result.captured.filter((victim) => victim.owner !== movedPiece.owner).length;
    setAnimatedMove(move);
    window.setTimeout(() => setAnimatedMove(null), 460);
    setBoard(result.board);
    setCaptured(victims);
    setTotalCaptured((count) => count + enemyVictimCount);
    
    const ownerName = movedPiece.owner === "red" ? t("redColor") : t("blueColor");
    const capturedText = result.captured.length ? ` · ${t("capturedLabel")} ${result.captured.length}` : "";
    setHistory((previous) => [
      `${previous.length + 1}. ${ownerName} ${coord(move.from)} → ${coord(move.to)}${capturedText}`,
      ...previous,
    ]);
    setSelected(null);
    setWinner(result.winner);
    setTurn(movedPiece.owner === "red" ? "blue" : "red");
  }

  function handleSquareClick(row: number, col: number) {
    if (winner || (mode === "ai" && turn === "blue")) return;
    const pos = { row, col };
    if (selected && validMoves.some((move) => samePosition(move, pos))) {
      performMove({ from: selected, to: pos });
      return;
    }
    const piece = board[row][col];
    if (piece?.owner === turn) setSelected(pos);
    else setSelected(null);
  }

  function resetGame() {
    setBoard(createInitialBoard());
    setTurn("red");
    setSelected(null);
    setWinner(null);
    setHistory([]);
    setCaptured({ red: 0, blue: 0 });
    setTotalCaptured(0);
    setSavingStats(false);
    setStatsError("");
    setGameSaveError("");
    if (mode === "ai") setLevelChosen(false);
  }

  function exitMatch() {
    try {
      localStorage.removeItem(gameStorageKey);
      router.push("/");
    } catch {
      setExitError(t("exitMatchError"));
    }
  }

  if (!hydrated) {
    return <section className="game-layout"><div className="card">{t("gameLoading")}</div></section>;
  }

  // AI level selection screen
  if (mode === "ai" && !levelChosen) {
    const levels: { value: AiLevel; label: string; sub: string; icon: string; desc: string }[] = [
      { value: "easy", label: t("aiEasy"), sub: t("aiEasySub"), icon: "☁", desc: t("aiEasyDesc") },
      { value: "medium", label: t("aiMedium"), sub: t("aiMediumSub"), icon: "⚔", desc: t("aiMediumDesc") },
      { value: "hard", label: t("aiHard"), sub: t("aiHardSub"), icon: "♔", desc: t("aiHardDesc") },
      { value: "expert", label: t("aiExpert"), sub: t("aiExpertSub"), icon: "◆", desc: t("aiExpertDesc") },
    ];
    return (
      <section className="ai-level-screen">
        <div className="ai-level-header">
          <p className="eyebrow">{t("aiSelectEyebrow")}</p>
          <h1>{t("aiSelectTitle")}</h1>
          <p className="muted">{t("aiSelectDesc")}</p>
        </div>
        {gameSaveError && <p className="status-note error" role="alert">{gameSaveError}</p>}
        <div className="ai-level-cards">
          {levels.map((lv) => (
            <button
              key={lv.value}
              type="button"
              className={`ai-level-card${aiLevel === lv.value ? " selected" : ""}`}
              onClick={() => { setAiLevel(lv.value); setLevelChosen(true); }}
            >
              <span className="ai-level-icon">{lv.icon}</span>
              <strong>{lv.label}</strong>
              <span className="ai-level-sub">{lv.sub}</span>
              <p>{lv.desc}</p>
              <span className="ai-level-pick">{t("aiSelectPick")} <span aria-hidden="true">→</span></span>
            </button>
          ))}
        </div>
        <Link href="/" className="text-link">{t("backHome")}</Link>
      </section>
    );
  }

  const levelLabel: Record<AiLevel, string> = {
    easy: t("aiEasy"),
    medium: t("aiMedium"),
    hard: t("aiHard"),
    expert: t("aiExpert"),
  };

  return (
    <section className="game-layout">
      <div className="game-main card">
        <div className="game-heading">
          <div>
            <p className="eyebrow">{mode === "ai" ? t("playWithAiTitle") : t("playWithFriendTitle")}</p>
            <h1>{t("rekBoardTitle")} <span>· {mode === "ai" ? `AI · ${levelLabel[aiLevel]}` : t("twoPlayersSuffix")}</span></h1>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
            {!winner && (
              <button
                type="button"
                className="button button-outline"
                style={{ fontSize: "11px", padding: "7px 11px" }}
                onClick={() => { setExitError(""); setExitConfirmation(true); }}
              >
                {t("exitMatchBtn")}
              </button>
            )}
            <label className="toggle-label">
              <input type="checkbox" checked={kingLock} onChange={(event) => {
                setKingLock(event.target.checked);
                setSelected(null);
              }} disabled={history.length > 0} />
              <span>{t("kingLockLabel")} <small>{t("kingLockSub")}</small></span>
            </label>
          </div>
        </div>

        <div className="turn-banner">
          <span className={`turn-dot ${turn}`} />
          {winner
            ? `${t("winnerLabel")} ${winner === "red" ? t("winnerP1") : mode === "ai" ? `AI (${levelLabel[aiLevel]}) ${t("winnerAiSuffix")}` : t("winnerP2")}`
            : mode === "ai" && turn === "blue"
              ? t("aiThinking")
              : `${t("turnPlayer")} ${turn === "red" ? t("turnP1Red") : t("turnP2Blue")}`}
        </div>

        <div className={`board-frame${boardTheme === "wood" || boardTheme === "stone" ? " ornate-board" : ""}`}>
          <div className="board-grid" role="grid" aria-label="Rek Board 8x8">
            {board.flatMap((row, rowIndex) => row.map((piece, colIndex) => {
              const pos = { row: rowIndex, col: colIndex };
              const isSelected = selected ? samePosition(selected, pos) : false;
              const canMove = validMoves.some((move) => samePosition(move, pos));
              return (
                <button
                  type="button"
                  role="gridcell"
                  data-board-pos={`${rowIndex}-${colIndex}`}
                  aria-label={`${t("rowLabel")} ${rowIndex + 1} ${t("colLabel")} ${colIndex + 1}${piece ? ` ${piece.kind === "king" ? t("pieceKing") : piece.kind === "horse" ? t("pieceHorse") : t("pieceSoldier")} ${piece.owner === "red" ? t("redColor") : t("blueColor")}` : ""}`}
                  key={`${rowIndex}-${colIndex}`}
                  className={`square ${(rowIndex + colIndex) % 2 ? "shade" : ""}${isSelected ? " selected" : ""}${canMove ? " valid-move" : ""}${animatedMove?.from.row === rowIndex && animatedMove?.from.col === colIndex ? " move-source" : ""}${animatedMove?.to.row === rowIndex && animatedMove?.to.col === colIndex ? " move-destination" : ""}`}
                  onClick={() => handleSquareClick(rowIndex, colIndex)}
                  disabled={Boolean(winner) || (mode === "ai" && turn === "blue")}
                >
                  {piece && <PieceToken piece={piece} kingText={t("pieceKing")} soldierText={t("pieceSoldier")} horseText={t("pieceHorse")} />}
                  {canMove && !piece && <span className="move-dot" />}
                  {rowIndex === 7 && <span className="coord coord-bottom">{String.fromCharCode(65 + colIndex)}</span>}
                  {colIndex === 0 && <span className="coord coord-left">{8 - rowIndex}</span>}
                </button>
              );
            }))}
          </div>
        </div>

        <div className="capture-row">
          <span><i className="turn-dot red" /> {t("redColor")} · {t("capturedLabel")} <b>{captured.blue}</b></span>
          <span><i className="turn-dot blue" /> {t("blueColor")} · {t("capturedLabel")} <b>{captured.red}</b></span>
        </div>
      </div>

      <aside className="game-sidebar">
        <div className="card player-card">
          <div className="player-line">
            <span className="turn-dot red" />
            <div>
              <b>{t("player1Title")}</b>
              <small>{t("player1Sub")}</small>
            </div>
          </div>
          <span className="piece-count">
            {board.flat().filter((piece) => piece?.owner === "red").length} <small>{t("piecesUnit")}</small>
          </span>

          <div className="player-line">
            <span className="turn-dot blue" />
            <div>
              <b>{mode === "ai" ? t("aiPlayerTitle") : t("player2Title")}</b>
              <small>{mode === "ai" ? `${t("blueColor")} · ${levelLabel[aiLevel]}` : t("blueColor")}</small>
            </div>
          </div>
          <span className="piece-count">
            {board.flat().filter((piece) => piece?.owner === "blue").length} <small>{t("piecesUnit")}</small>
          </span>
        </div>

        <div className="card history-card">
          <div className="section-title">
            <h2>{t("historyTitle")}</h2>
            <span>{history.length} {t("turnsUnit")}</span>
          </div>
          {history.length ? (
            <ol className="move-history">
              {history.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}
            </ol>
          ) : (
            <p className="muted empty-history">{t("historyEmpty")}</p>
          )}
        </div>

        <div className="card hint-card">
          <span className="hint-icon">✦</span>
          <div>
            <b>{t("hintTitle")}</b>
            <p>{t("hintDesc")}</p>
          </div>
        </div>
        {recommendedMoves.length > 0 && (
          <div className="card recommendation-card">
            <div className="section-title">
              <h2>{t("recommendTitle")}</h2>
              <span>{t("recommendSub")}</span>
            </div>
            <div className="recommendation-list">
              {recommendedMoves.map((move, index) => (
                <button
                  key={`${coord(move.from)}-${coord(move.to)}`}
                  type="button"
                  className="recommendation-option"
                  onClick={() => {
                    setSelected(move.from);
                    setGameSaveError("");
                  }}
                >
                  <span className="recommendation-rank">{index + 1}</span>
                  <span>
                    <strong>{coord(move.from)} <span aria-hidden="true">→</span> {coord(move.to)}</strong>
                    <small>{t("recommendPick")}</small>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
        {statsError && <p className="status-note error" role="alert">{statsError}</p>}
        {gameSaveError && <p className="status-note error" role="alert">{gameSaveError}</p>}
      </aside>

      {winner && (
        <div className="modal-backdrop" role="presentation">
          <div className="game-over-modal card" role="dialog" aria-modal="true" aria-labelledby="winner-title">
            <span className="winner-crown">♔</span>
            <p className="eyebrow">{t("gameOverEyebrow")}</p>
            <h2 id="winner-title">
              {winner === "red"
                ? `${t("winnerP1")} ${t("winnerAiSuffix")}`
                : mode === "ai"
                  ? `AI (${levelLabel[aiLevel]}) ${t("winnerAiSuffix")}`
                  : `${t("winnerP2")} ${t("winnerAiSuffix")}`}
            </h2>
            <p className="muted">{kingLock ? t("gameOverKingLockWon") : t("gameOverKingCaptured")}</p>
            <button type="button" className="button button-primary" onClick={resetGame}>
              {t("playAgainBtn")}
            </button>
            {mode === "ai" && (
              <button
                type="button"
                className="button button-outline"
                onClick={() => { resetGame(); setLevelChosen(false); }}
              >
                {t("changeLevelBtn")}
              </button>
            )}
            <Link href="/" className="text-link">{t("backHome")}</Link>
          </div>
        </div>
      )}

      {exitConfirmation && (
        <div className="modal-backdrop" role="presentation">
          <div className="game-over-modal card" role="alertdialog" aria-modal="true" aria-labelledby="exit-match-title">
            <span className="winner-crown" aria-hidden="true">?</span>
            <p className="eyebrow">{t("exitMatchBtn")}</p>
            <h2 id="exit-match-title">{t("exitMatchTitle")}</h2>
            <p className="muted">{t("exitMatchDesc")}</p>
            {exitError && <p className="status-note error" role="alert">{exitError}</p>}
            <button type="button" className="button button-primary" onClick={exitMatch}>
              {t("exitMatchConfirm")}
            </button>
            <button type="button" className="button button-outline" onClick={() => setExitConfirmation(false)}>
              {t("continuePlaying")}
            </button>
          </div>
        </div>
      )}

      {movingPiece && (
        <div
          className={`animated-piece${movingPiece.playing ? " playing" : ""}`}
          style={{
            left: movingPiece.left,
            top: movingPiece.top,
            width: movingPiece.size,
            height: movingPiece.size,
            "--move-x": `${movingPiece.dx}px`,
            "--move-y": `${movingPiece.dy}px`,
          } as CSSProperties}
          aria-hidden="true"
        >
          <PieceArtwork owner={movingPiece.piece.owner} kind={movingPiece.piece.kind} />
        </div>
      )}
    </section>
  );
}

function PieceToken({
  piece,
  kingText,
  soldierText,
  horseText,
}: {
  piece: Piece;
  kingText: string;
  soldierText: string;
  horseText: string;
}) {
  return (
    <span className={`piece ${piece.owner} ${piece.kind}`}>
      <PieceArtwork owner={piece.owner} kind={piece.kind} />
      <span className="sr-only">{piece.kind === "king" ? kingText : piece.kind === "horse" ? horseText : soldierText}</span>
    </span>
  );
}
