"use client";

import { useState, useEffect, useCallback, useRef, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Trophy,
  RotateCcw,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface Position {
  x: number;
  y: number;
}

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

const GRID_SIZE = 20;
const CELL_SIZE = 20;
/** Cells are sized in percent so the board can shrink on phones. */
const CELL_PERCENT = 100 / GRID_SIZE;
const INITIAL_SPEED = 140;
const CODE_SYMBOLS = ["{", "}", "[", "]", "<", ">", "(", ")", "/", "*"];
const OPPOSITE: Record<Direction, Direction> = {
  UP: "DOWN",
  DOWN: "UP",
  LEFT: "RIGHT",
  RIGHT: "LEFT",
};
const KEY_TO_DIRECTION: Record<string, Direction> = {
  ArrowUp: "UP",
  KeyW: "UP",
  ArrowDown: "DOWN",
  KeyS: "DOWN",
  ArrowLeft: "LEFT",
  KeyA: "LEFT",
  ArrowRight: "RIGHT",
  KeyD: "RIGHT",
};

interface SnakeGameProps {
  isOpen: boolean;
  onClose: () => void;
}

function placeFood(body: Position[]): Position {
  let next: Position;
  do {
    next = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (body.some((segment) => segment.x === next.x && segment.y === next.y));
  return next;
}

export default function SnakeGame({ isOpen, onClose }: SnakeGameProps) {
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Position>({ x: 15, y: 15 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const directionRef = useRef<Direction>("RIGHT");
  const nextDirectionRef = useRef<Direction>("RIGHT");
  const snakeRef = useRef<Position[]>([{ x: 10, y: 10 }]);
  const foodRef = useRef<Position>({ x: 15, y: 15 });
  const scoreRef = useRef(0);
  const dialogRef = useRef<HTMLDivElement>(null);

  const resetGame = useCallback(() => {
    const start = [{ x: 10, y: 10 }];
    const nextFood = placeFood(start);
    directionRef.current = "RIGHT";
    nextDirectionRef.current = "RIGHT";
    snakeRef.current = start;
    foodRef.current = nextFood;
    scoreRef.current = 0;
    setSnake(start);
    setFood(nextFood);
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
    setHasStarted(false);
  }, []);

  const turn = useCallback((dir: Direction) => {
    if (OPPOSITE[dir] === directionRef.current && snakeRef.current.length > 1) {
      return;
    }
    nextDirectionRef.current = dir;
    setHasStarted(true);
    setIsPaused(false);
  }, []);

  useEffect(() => {
    if (!isOpen || gameOver || isPaused || !hasStarted) return;

    const id = window.setInterval(() => {
      directionRef.current = nextDirectionRef.current;
      const body = snakeRef.current;
      const head = { ...body[0] };

      switch (directionRef.current) {
        case "UP":
          head.y -= 1;
          break;
        case "DOWN":
          head.y += 1;
          break;
        case "LEFT":
          head.x -= 1;
          break;
        case "RIGHT":
          head.x += 1;
          break;
      }

      const hitWall =
        head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE;
      const hitSelf = body.some(
        (segment) => segment.x === head.x && segment.y === head.y
      );

      if (hitWall || hitSelf) {
        setGameOver(true);
        setHighScore((prev) => Math.max(prev, scoreRef.current));
        return;
      }

      const next = [head, ...body];
      const ate =
        head.x === foodRef.current.x && head.y === foodRef.current.y;

      if (ate) {
        scoreRef.current += 10;
        setScore(scoreRef.current);
        const nextFood = placeFood(next);
        foodRef.current = nextFood;
        setFood(nextFood);
      } else {
        next.pop();
      }

      snakeRef.current = next;
      setSnake(next);
    }, INITIAL_SPEED);

    return () => window.clearInterval(id);
  }, [isOpen, gameOver, isPaused, hasStarted]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const dir = KEY_TO_DIRECTION[e.code];
      if (dir) {
        e.preventDefault();
        e.stopPropagation();
        if (!gameOver) turn(dir);
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        if (gameOver) {
          resetGame();
          return;
        }
        if (hasStarted) {
          setIsPaused((prev) => !prev);
        }
        return;
      }

      if (e.code === "Enter" && gameOver) {
        e.preventDefault();
        resetGame();
        return;
      }

      if (e.code === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [isOpen, gameOver, hasStarted, onClose, resetGame, turn]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => dialogRef.current?.focus(), 0);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      // Reset on close, so the next visit starts fresh.
      resetGame();
    };
  }, [isOpen, resetGame]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171816]/85 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="snake-title"
            tabIndex={-1}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md border-2 border-[#171816] bg-[#FAF9F4] p-5 shadow-[6px_6px_0_#171816] outline-none md:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h2
                  id="snake-title"
                  className="font-mono text-xl font-bold text-[#171816]"
                >
                  {"<Snake/>"}
                </h2>
                <p className="font-mono text-xs text-[#2457E6]">
                  {"// Easter Egg Unlocked!"}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close game"
                className="border-2 border-[#171816] p-2 text-[#686860] transition-colors hover:bg-[#E7E4DA] hover:text-[#171816]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-4 flex items-center justify-between px-1 font-mono text-sm">
              <div className="flex items-center gap-2 text-[#2457E6]">
                <span>Score:</span>
                <span className="font-bold text-[#171816]">{score}</span>
              </div>
              <div className="flex items-center gap-2 text-[#173FAA]">
                <Trophy className="h-4 w-4" />
                <span className="font-bold text-[#171816]">{highScore}</span>
              </div>
            </div>

            <div
              className="relative mx-auto overflow-hidden border-2 border-[#171816]"
              style={{
                width: `min(100%, ${GRID_SIZE * CELL_SIZE}px)`,
                aspectRatio: "1",
                background: "#171816",
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, #2457E6 1px, transparent 1px),
                    linear-gradient(to bottom, #2457E6 1px, transparent 1px)
                  `,
                  backgroundSize: `${CELL_PERCENT}% ${CELL_PERCENT}%`,
                }}
              />

              {snake.map((segment, index) => (
                <div
                  key={`${segment.x}-${segment.y}-${index}`}
                  className="absolute flex items-center justify-center font-mono text-[10px] font-bold"
                  style={{
                    left: `${segment.x * CELL_PERCENT}%`,
                    top: `${segment.y * CELL_PERCENT}%`,
                    width: `${CELL_PERCENT}%`,
                    height: `${CELL_PERCENT}%`,
                    backgroundColor: index === 0 ? "#2457E6" : "#173FAA",
                  }}
                >
                  <span className="text-[#FAF9F4]">
                    {CODE_SYMBOLS[index % CODE_SYMBOLS.length]}
                  </span>
                </div>
              ))}

              <div
                className="absolute bg-[#DDE5FA]"
                style={{
                  left: `${(food.x + 0.15) * CELL_PERCENT}%`,
                  top: `${(food.y + 0.15) * CELL_PERCENT}%`,
                  width: `${0.7 * CELL_PERCENT}%`,
                  height: `${0.7 * CELL_PERCENT}%`,
                }}
              />

              {gameOver && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#171816]/85">
                  <h3 className="mb-2 font-mono text-2xl font-bold text-[#E24B4A]">
                    {"// Game Over"}
                  </h3>
                  <p className="mb-4 text-[#CBC8BC]">
                    Final Score:{" "}
                    <span className="font-bold text-[#DDE5FA]">{score}</span>
                  </p>
                  <button
                    type="button"
                    onClick={resetGame}
                    className="inline-flex items-center gap-2 border-2 border-[#171816] bg-[#2457E6] px-4 py-2 font-mono text-sm font-bold text-white shadow-[3px_3px_0_#171816]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Restart
                  </button>
                </div>
              )}

              {isPaused && !gameOver && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#171816]/70">
                  <h3 className="font-mono text-xl font-bold text-[#DDE5FA]">
                    {"// Paused"}
                  </h3>
                </div>
              )}

              {!hasStarted && !gameOver && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#171816]/70 p-4 text-center">
                  <p className="font-mono text-sm font-bold text-[#DDE5FA]">
                    Press an arrow to start
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex justify-center md:hidden">
              <div className="grid grid-cols-3 gap-1">
                <div />
                <DPadButton label="Up" onClick={() => turn("UP")}>
                  <ChevronUp className="h-5 w-5" />
                </DPadButton>
                <div />
                <DPadButton label="Left" onClick={() => turn("LEFT")}>
                  <ChevronLeft className="h-5 w-5" />
                </DPadButton>
                <DPadButton label="Down" onClick={() => turn("DOWN")}>
                  <ChevronDown className="h-5 w-5" />
                </DPadButton>
                <DPadButton label="Right" onClick={() => turn("RIGHT")}>
                  <ChevronRight className="h-5 w-5" />
                </DPadButton>
              </div>
            </div>

            <p className="mt-4 text-center font-mono text-xs text-[#74736B]">
              Arrows or WASD to move. Space pauses. Esc closes.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DPadButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center border-2 border-[#171816] bg-[#2457E6] text-white"
    >
      {children}
    </button>
  );
}
