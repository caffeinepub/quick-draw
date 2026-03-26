import { Toaster } from "@/components/ui/sonner";
import { AnimatePresence } from "motion/react";
import { useCallback, useState } from "react";
import GameOverScreen from "./components/GameOverScreen";
import GameScreen from "./components/GameScreen";
import HomeScreen from "./components/HomeScreen";
import HowToPlayScreen from "./components/HowToPlayScreen";
import LeaderboardScreen from "./components/LeaderboardScreen";
import NavHeader from "./components/NavHeader";
import RoundEndScreen from "./components/RoundEndScreen";

type View =
  | "home"
  | "playing"
  | "roundEnd"
  | "gameOver"
  | "leaderboard"
  | "howToPlay";

const WORD_LIST = [
  "cat",
  "dog",
  "house",
  "tree",
  "car",
  "sun",
  "moon",
  "fish",
  "bird",
  "flower",
  "boat",
  "airplane",
  "pizza",
  "apple",
  "banana",
  "guitar",
  "hat",
  "shoe",
  "clock",
  "book",
  "dragon",
  "castle",
  "robot",
  "volcano",
  "penguin",
  "elephant",
  "sandwich",
  "rainbow",
  "skateboard",
  "telescope",
  "lighthouse",
  "tornado",
  "cactus",
  "jellyfish",
  "trampoline",
  "bicycle",
  "giraffe",
  "submarine",
  "mushroom",
  "butterfly",
  "snowman",
  "rocket",
  "waterfall",
  "spider",
  "pineapple",
  "kangaroo",
  "ocean",
  "bridge",
  "train",
  "crown",
];

const TOTAL_ROUNDS = 5;

function pickWords(count: number): string[] {
  const shuffled = [...WORD_LIST].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

interface GameState {
  words: string[];
  currentRound: number;
  roundScores: number[];
  lastDrawingDataURL: string;
  lastSkipped: boolean;
  totalScore: number;
}

function initGameState(): GameState {
  return {
    words: pickWords(TOTAL_ROUNDS),
    currentRound: 1,
    roundScores: [],
    lastDrawingDataURL: "",
    lastSkipped: false,
    totalScore: 0,
  };
}

export default function App() {
  const [view, setView] = useState<View>("home");
  const [game, setGame] = useState<GameState>(initGameState);

  const startGame = useCallback(() => {
    setGame(initGameState());
    setView("playing");
  }, []);

  const handleSubmit = useCallback((dataURL: string, timeLeft: number) => {
    const points = Math.max(0, timeLeft) * 10;
    setGame((prev) => ({
      ...prev,
      lastDrawingDataURL: dataURL,
      lastSkipped: false,
      roundScores: [...prev.roundScores, points],
      totalScore: prev.totalScore + points,
    }));
    setView("roundEnd");
  }, []);

  const handleSkip = useCallback(() => {
    setGame((prev) => ({
      ...prev,
      lastDrawingDataURL: "",
      lastSkipped: true,
      roundScores: [...prev.roundScores, 0],
    }));
    setView("roundEnd");
  }, []);

  const handleTimeUp = useCallback((dataURL: string) => {
    setGame((prev) => ({
      ...prev,
      lastDrawingDataURL: dataURL,
      lastSkipped: false,
      roundScores: [...prev.roundScores, 0],
    }));
    setView("roundEnd");
  }, []);

  const handleRoundEndNext = useCallback(() => {
    if (game.currentRound >= TOTAL_ROUNDS) {
      setView("gameOver");
    } else {
      setGame((prev) => ({ ...prev, currentRound: prev.currentRound + 1 }));
      setView("playing");
    }
  }, [game.currentRound]);

  const currentWord = game.words[game.currentRound - 1] ?? "";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#F7F8FA" }}
    >
      <NavHeader currentView={view} onNavigate={setView} />

      <main className="flex-1 flex flex-col relative">
        <AnimatePresence mode="wait">
          {view === "home" && (
            <HomeScreen
              key="home"
              onNavigate={setView}
              onStartGame={startGame}
            />
          )}
          {view === "playing" && (
            <GameScreen
              key={`playing-${game.currentRound}-${currentWord}`}
              word={currentWord}
              round={game.currentRound}
              totalRounds={TOTAL_ROUNDS}
              score={game.totalScore}
              roundScores={game.roundScores}
              onSubmit={handleSubmit}
              onSkip={handleSkip}
              onTimeUp={handleTimeUp}
            />
          )}
          {view === "roundEnd" && (
            <RoundEndScreen
              key="roundEnd"
              word={currentWord}
              drawingDataURL={game.lastDrawingDataURL}
              pointsEarned={game.roundScores[game.roundScores.length - 1] ?? 0}
              totalScore={game.totalScore}
              round={game.currentRound}
              totalRounds={TOTAL_ROUNDS}
              skipped={game.lastSkipped}
              onNext={handleRoundEndNext}
            />
          )}
          {view === "gameOver" && (
            <GameOverScreen
              key="gameOver"
              totalScore={game.totalScore}
              roundScores={game.roundScores}
              words={game.words}
              onViewLeaderboard={() => setView("leaderboard")}
              onPlayAgain={startGame}
            />
          )}
          {view === "leaderboard" && <LeaderboardScreen key="leaderboard" />}
          {view === "howToPlay" && <HowToPlayScreen key="howToPlay" />}
        </AnimatePresence>
      </main>

      <footer className="py-4 text-center text-xs font-semibold text-muted-foreground border-t border-border">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground transition-colors"
        >
          caffeine.ai
        </a>
      </footer>

      <Toaster />
    </div>
  );
}
