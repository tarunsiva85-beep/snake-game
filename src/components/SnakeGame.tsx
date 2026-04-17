import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Point, Direction } from '../types.ts';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants.ts';
import { Trophy, RefreshCw, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const getRandomPoint = (exclude: Point[]): Point => {
  let point: Point;
  do {
    point = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (exclude.some(p => p.x === point.x && p.y === point.y));
  return point;
};

export default function SnakeGame() {
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    food: getRandomPoint(INITIAL_SNAKE),
    direction: INITIAL_DIRECTION,
    score: 0,
    isGameOver: false,
    isPaused: true,
  });

  const directionRef = useRef<Direction>(INITIAL_DIRECTION);

  const [highScore, setHighScore] = useState<number>(0);

  useEffect(() => {
    const saved = localStorage.getItem('snake_high_score');
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  const resetGame = () => {
    directionRef.current = INITIAL_DIRECTION;
    setGameState({
      snake: INITIAL_SNAKE,
      food: getRandomPoint(INITIAL_SNAKE),
      direction: INITIAL_DIRECTION,
      score: 0,
      isGameOver: false,
      isPaused: false,
    });
  };

  const moveSnake = useCallback(() => {
    if (gameState.isGameOver || gameState.isPaused) return;

    setGameState(prev => {
      const head = prev.snake[0];
      const newHead = { ...head };

      switch (directionRef.current) {
        case Direction.UP: newHead.y -= 1; break;
        case Direction.DOWN: newHead.y += 1; break;
        case Direction.LEFT: newHead.x -= 1; break;
        case Direction.RIGHT: newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prev.snake.some(p => p.x === newHead.x && p.y === newHead.y)
      ) {
        if (prev.score > highScore) {
          setHighScore(prev.score);
          localStorage.setItem('snake_high_score', prev.score.toString());
        }
        return { ...prev, isGameOver: true };
      }

      const newSnake = [newHead, ...prev.snake];
      let newFood = prev.food;
      let newScore = prev.score;

      // Check food
      if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
        newFood = getRandomPoint(newSnake);
        newScore += 10;
      } else {
        newSnake.pop();
      }

      return {
        ...prev,
        snake: newSnake,
        food: newFood,
        score: newScore,
        direction: directionRef.current,
      };
    });
  }, [gameState.isGameOver, gameState.isPaused]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (directionRef.current !== Direction.DOWN) directionRef.current = Direction.UP; break;
        case 'ArrowDown': if (directionRef.current !== Direction.UP) directionRef.current = Direction.DOWN; break;
        case 'ArrowLeft': if (directionRef.current !== Direction.RIGHT) directionRef.current = Direction.LEFT; break;
        case 'ArrowRight': if (directionRef.current !== Direction.LEFT) directionRef.current = Direction.RIGHT; break;
        case ' ': // Space to pause/play
          setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-zinc-900/50 backdrop-blur-xl rounded-3xl border border-white/10 shadow-[0_0_50px_-12px_rgba(34,211,238,0.2)]">
      <div className="flex justify-between w-full max-w-[400px] items-center mb-2">
        <div className="flex items-center gap-2 text-cyan-400">
          <Trophy size={20} className="drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          <span className="font-mono text-xl font-bold tracking-widest">{gameState.score.toString().padStart(4, '0')}</span>
          <span className="text-[10px] text-white/20 ml-2">HI: {highScore.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex gap-4">
           <button 
            onClick={() => setGameState(prev => ({...prev, isPaused: !prev.isPaused}))}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all active:scale-95"
          >
            {gameState.isPaused ? <Play size={20} fill="currentColor" /> : <Pause size={20} fill="currentColor" />}
          </button>
          <button 
            onClick={resetGame}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all active:scale-95"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      <div 
        className="relative border-4 border-cyan-500/30 rounded-lg overflow-hidden grid bg-zinc-950"
        style={{
          width: 400,
          height: 400,
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
          boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8), 0 0 20px rgba(34,211,238,0.2)'
        }}
      >
        {/* Snake rendering */}
        {gameState.snake.map((p, i) => (
          <div
            key={`${p.x}-${p.y}-${i}`}
            className={`absolute w-[20px] h-[20px] rounded-sm transition-all duration-150 ${
              i === 0 
                ? 'bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] z-10' 
                : 'bg-cyan-600/60 shadow-[0_0_5px_rgba(34,211,238,0.4)]'
            }`}
            style={{
              left: p.x * (400 / GRID_SIZE),
              top: p.y * (400 / GRID_SIZE),
            }}
          />
        ))}

        {/* Food rendering */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute w-[20px] h-[20px] bg-magenta-500 rounded-full shadow-[0_0_20px_rgba(244,63,94,0.8)]"
          style={{
            left: gameState.food.x * (400 / GRID_SIZE),
            top: gameState.food.y * (400 / GRID_SIZE),
            backgroundColor: '#ff00ff' // Neon Magenta
          }}
        />

        {/* Game Over Overlay */}
        <AnimatePresence>
          {gameState.isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md"
            >
              <h2 className="text-4xl font-black text-white mb-4 tracking-tighter uppercase italic">
                System <span className="text-red-500">Failure</span>
              </h2>
              <button 
                onClick={resetGame}
                className="px-8 py-3 bg-cyan-500 text-black font-bold rounded-full hover:bg-cyan-400 transition-all active:scale-95 shadow-[0_0_20px_rgba(34,211,238,0.6)]"
              >
                REBOOT
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start/Pause Overlay */}
        <AnimatePresence>
          {gameState.isPaused && !gameState.isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm"
            >
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setGameState(prev => ({...prev, isPaused: false}))}
                className="w-20 h-20 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center border border-white/20"
              >
                <Play size={40} fill="currentColor" />
              </motion.button>
              <p className="mt-4 text-white/50 font-mono text-sm tracking-widest uppercase">Press Space to Start</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="grid grid-cols-2 gap-4 w-full text-xs font-mono text-white/40 uppercase tracking-widest">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Neural Link Active
        </div>
        <div className="text-right">Grid Vert: {GRID_SIZE}x{GRID_SIZE}</div>
      </div>
    </div>
  );
}
