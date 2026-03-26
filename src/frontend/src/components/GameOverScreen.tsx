import { Loader2, Send, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useSaveHighScore } from "../hooks/useQueries";

interface GameOverScreenProps {
  totalScore: number;
  roundScores: number[];
  words: string[];
  onViewLeaderboard: () => void;
  onPlayAgain: () => void;
}

export default function GameOverScreen({
  totalScore,
  roundScores,
  words,
  onViewLeaderboard,
  onPlayAgain,
}: GameOverScreenProps) {
  const [playerName, setPlayerName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { mutate: saveScore, isPending } = useSaveHighScore();

  const handleSubmit = () => {
    if (!playerName.trim()) return;
    saveScore(
      { playerName: playerName.trim(), points: totalScore },
      {
        onSuccess: () => {
          setSubmitted(true);
        },
      },
    );
  };

  const maxPossible = roundScores.length * 600;
  const grade =
    totalScore >= maxPossible * 0.8
      ? "S"
      : totalScore >= maxPossible * 0.6
        ? "A"
        : totalScore >= maxPossible * 0.4
          ? "B"
          : totalScore >= maxPossible * 0.2
            ? "C"
            : "D";

  const gradeColor: Record<string, string> = {
    S: "#F47C20",
    A: "#5DBB63",
    B: "#2BA6A4",
    C: "#1F66B3",
    D: "#7F8C8D",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex items-center justify-center px-4 py-8"
    >
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-3xl shadow-card-hover border border-border overflow-hidden">
          <div
            className="px-8 py-8 text-center"
            style={{ backgroundColor: "#0F3E46" }}
          >
            <Trophy
              className="w-12 h-12 mx-auto mb-3"
              style={{ color: "#F3C44D" }}
            />
            <h2 className="text-3xl font-black text-white mb-1">Game Over!</h2>
            <p className="text-white/70 font-semibold">Here's how you did</p>
          </div>

          <div className="px-8 py-6">
            <div className="flex items-center justify-center gap-8 mb-6">
              <div className="text-center">
                <div
                  className="text-xs font-black uppercase tracking-widest mb-1"
                  style={{ color: "#2BA6A4" }}
                >
                  Total Score
                </div>
                <div
                  className="text-5xl font-black"
                  style={{ color: "#F47C20" }}
                >
                  {totalScore}
                </div>
              </div>
              <div className="text-center">
                <div
                  className="text-xs font-black uppercase tracking-widest mb-1"
                  style={{ color: "#2BA6A4" }}
                >
                  Grade
                </div>
                <div
                  className="text-5xl font-black score-pop"
                  style={{ color: gradeColor[grade] }}
                >
                  {grade}
                </div>
              </div>
            </div>

            <div className="mb-6">
              <div
                className="text-xs font-black uppercase tracking-widest mb-3"
                style={{ color: "#0F3E46" }}
              >
                Round Breakdown
              </div>
              <div className="flex flex-col gap-1.5">
                {roundScores.map((pts, i) => (
                  <div
                    key={`breakdown-round-${i + 1}`}
                    className="flex items-center justify-between px-4 py-2 rounded-xl text-sm font-bold"
                    style={{ backgroundColor: "#E8F4F6" }}
                    data-ocid={`gameover.item.${i + 1}`}
                  >
                    <span style={{ color: "#0F3E46" }}>
                      Round {i + 1}:{" "}
                      <span className="uppercase" style={{ color: "#1F66B3" }}>
                        {words[i]}
                      </span>
                    </span>
                    <span style={{ color: pts > 0 ? "#F47C20" : "#7F8C8D" }}>
                      {pts > 0 ? `+${pts}` : "0"} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {!submitted ? (
              <div className="mb-4">
                <div
                  className="text-xs font-black uppercase tracking-widest mb-2"
                  style={{ color: "#0F3E46" }}
                >
                  Save to Leaderboard
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="Your name..."
                    className="flex-1 px-4 py-2.5 rounded-xl border-2 font-bold text-sm focus:outline-none transition-colors"
                    style={{ borderColor: "#E8F4F6" }}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    maxLength={20}
                    data-ocid="gameover.input"
                  />
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isPending || !playerName.trim()}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-black text-white text-sm disabled:opacity-50 transition-all hover:opacity-90"
                    style={{ backgroundColor: "#F47C20" }}
                    data-ocid="gameover.submit_button"
                  >
                    {isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <div
                className="mb-4 px-4 py-3 rounded-xl text-center font-bold text-sm"
                style={{ backgroundColor: "#E8F4F6", color: "#2BA6A4" }}
                data-ocid="gameover.success_state"
              >
                ✅ Score saved! Check the leaderboard.
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onPlayAgain}
                className="flex-1 py-3 rounded-2xl font-black text-white transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#F47C20" }}
                data-ocid="gameover.primary_button"
              >
                Play Again
              </button>
              <button
                type="button"
                onClick={onViewLeaderboard}
                className="flex-1 py-3 rounded-2xl font-black text-white transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#2BA6A4" }}
                data-ocid="gameover.secondary_button"
              >
                Leaderboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
