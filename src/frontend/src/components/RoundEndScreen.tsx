import { ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";

interface RoundEndScreenProps {
  word: string;
  drawingDataURL: string;
  pointsEarned: number;
  totalScore: number;
  round: number;
  totalRounds: number;
  skipped: boolean;
  onNext: () => void;
}

export default function RoundEndScreen({
  word,
  drawingDataURL,
  pointsEarned,
  totalScore,
  round,
  totalRounds,
  skipped,
  onNext,
}: RoundEndScreenProps) {
  const isLastRound = round >= totalRounds;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex items-center justify-center px-4 py-8"
    >
      <div className="w-full max-w-xl">
        <div className="bg-white rounded-3xl shadow-card-hover border border-border overflow-hidden">
          <div
            className="px-8 pt-8 pb-4 text-center"
            style={{ backgroundColor: "#E8F4F6" }}
          >
            <div
              className="text-sm font-black uppercase tracking-widest mb-1"
              style={{ color: "#2BA6A4" }}
            >
              Round {round} of {totalRounds}
            </div>
            <div
              className="text-3xl font-black uppercase mb-1"
              style={{ color: "#1F66B3" }}
            >
              {word}
            </div>
            {skipped ? (
              <p className="text-sm font-bold text-muted-foreground">
                Word skipped — no points this round
              </p>
            ) : pointsEarned === 0 ? (
              <p className="text-sm font-bold text-muted-foreground">
                Time's up! Keep practicing 🎨
              </p>
            ) : (
              <p className="text-sm font-bold" style={{ color: "#2BA6A4" }}>
                Nice drawing! 🎉
              </p>
            )}
          </div>

          <div className="px-8 py-4">
            {drawingDataURL ? (
              <div
                className="rounded-2xl overflow-hidden border-2"
                style={{ borderColor: "#E8F4F6" }}
              >
                <img
                  src={drawingDataURL}
                  alt={`Drawing of ${word}`}
                  className="w-full object-cover"
                  style={{ maxHeight: 240 }}
                />
              </div>
            ) : (
              <div
                className="rounded-2xl h-40 flex items-center justify-center border-2 border-dashed text-muted-foreground font-bold"
                style={{ borderColor: "#E8F4F6" }}
              >
                No drawing
              </div>
            )}
          </div>

          <div className="px-8 pb-8">
            <div
              className="flex items-center justify-between py-4 px-6 rounded-2xl"
              style={{ backgroundColor: "#E8F4F6" }}
            >
              <div className="text-center">
                <div
                  className="text-xs font-black uppercase tracking-widest"
                  style={{ color: "#2BA6A4" }}
                >
                  This Round
                </div>
                <motion.div
                  className="text-4xl font-black score-pop"
                  style={{ color: pointsEarned > 0 ? "#F47C20" : "#7F8C8D" }}
                >
                  +{pointsEarned}
                </motion.div>
              </div>
              <Star className="w-8 h-8" style={{ color: "#F3C44D" }} />
              <div className="text-center">
                <div
                  className="text-xs font-black uppercase tracking-widest"
                  style={{ color: "#2BA6A4" }}
                >
                  Total Score
                </div>
                <div
                  className="text-4xl font-black"
                  style={{ color: "#0F3E46" }}
                >
                  {totalScore}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onNext}
              className="mt-4 w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-white text-lg font-black transition-all hover:opacity-90 active:scale-98 shadow"
              style={{ backgroundColor: isLastRound ? "#1F66B3" : "#F47C20" }}
              data-ocid="roundend.primary_button"
            >
              {isLastRound ? "See Final Results" : "Next Word"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
