import { HelpCircle, Pencil, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";

type View =
  | "home"
  | "playing"
  | "roundEnd"
  | "gameOver"
  | "leaderboard"
  | "howToPlay";

interface HomeScreenProps {
  onNavigate: (view: View) => void;
  onStartGame: () => void;
}

export default function HomeScreen({
  onNavigate,
  onStartGame,
}: HomeScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
      className="flex-1 flex flex-col items-center justify-center px-4 py-12"
    >
      {/* Decorative doodles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <span className="absolute top-24 left-8 text-5xl doodle-float opacity-20">
          🎨
        </span>
        <span className="absolute top-32 right-12 text-4xl doodle-float-slow opacity-20">
          ✏️
        </span>
        <span className="absolute bottom-24 left-16 text-4xl doodle-float-slow opacity-20">
          🖌️
        </span>
        <span className="absolute bottom-16 right-8 text-5xl doodle-float opacity-20">
          ⏰
        </span>
        <span className="absolute top-1/2 left-4 text-3xl doodle-float opacity-15">
          🌟
        </span>
        <span className="absolute top-1/3 right-6 text-3xl doodle-float-slow opacity-15">
          🎯
        </span>
      </div>

      {/* Hero */}
      <motion.div
        className="text-center mb-10 relative z-10"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.4, type: "spring" }}
      >
        <div className="inline-flex items-center gap-3 mb-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: "#0F3E46" }}
          >
            <Pencil className="w-9 h-9 text-orange-400" />
          </div>
        </div>
        <h1
          className="text-6xl font-black tracking-tight mb-3"
          style={{ color: "#0F3E46" }}
        >
          Quick Draw
        </h1>
        <p className="text-xl text-muted-foreground font-semibold max-w-md">
          Race the clock! Draw the word before time runs out. How high can you
          score?
        </p>
      </motion.div>

      {/* Start button */}
      <motion.button
        type="button"
        onClick={onStartGame}
        className="px-12 py-5 rounded-2xl text-white text-2xl font-black shadow-lg hover:shadow-xl transition-all active:scale-95"
        style={{ backgroundColor: "#F47C20" }}
        whileHover={{ scale: 1.05, backgroundColor: "#e06a10" }}
        whileTap={{ scale: 0.97 }}
        data-ocid="home.primary_button"
      >
        🎮 Start Game
      </motion.button>

      {/* Quick stats */}
      <div className="flex gap-6 mt-10 relative z-10">
        <div
          className="flex items-center gap-2 text-sm font-bold"
          style={{ color: "#2BA6A4" }}
        >
          <Zap className="w-4 h-4" />5 Rounds
        </div>
        <div
          className="flex items-center gap-2 text-sm font-bold"
          style={{ color: "#2BA6A4" }}
        >
          <Pencil className="w-4 h-4" />
          60s Each
        </div>
        <div
          className="flex items-center gap-2 text-sm font-bold"
          style={{ color: "#2BA6A4" }}
        >
          <Trophy className="w-4 h-4" />
          600 Max
        </div>
      </div>

      {/* Secondary actions */}
      <div className="flex gap-4 mt-8 relative z-10">
        <button
          type="button"
          onClick={() => onNavigate("leaderboard")}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all hover:opacity-90"
          style={{ backgroundColor: "#2BA6A4" }}
          data-ocid="home.secondary_button"
        >
          <Trophy className="w-4 h-4" />
          Leaderboard
        </button>
        <button
          type="button"
          onClick={() => onNavigate("howToPlay")}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold border-2 transition-all hover:opacity-90"
          style={{ borderColor: "#0F3E46", color: "#0F3E46" }}
          data-ocid="home.secondary_button"
        >
          <HelpCircle className="w-4 h-4" />
          How to Play
        </button>
      </div>
    </motion.div>
  );
}
