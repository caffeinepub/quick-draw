import { Loader2, RefreshCw, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useLeaderboard } from "../hooks/useQueries";

export default function LeaderboardScreen() {
  const { data: scores, isLoading, isError, refetch } = useLeaderboard();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex-1 px-4 py-8"
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-3"
            style={{ backgroundColor: "#0F3E46" }}
          >
            <Trophy className="w-7 h-7" style={{ color: "#F3C44D" }} />
          </div>
          <h2
            className="text-3xl font-black uppercase tracking-tight"
            style={{ color: "#0F3E46" }}
          >
            Leaderboard
          </h2>
          <p className="text-muted-foreground font-semibold mt-1">
            Top 10 Quick Draw Champions
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-card border border-border overflow-hidden">
          <div
            className="flex items-center gap-4 px-6 py-3 text-xs font-black uppercase tracking-widest text-white"
            style={{ backgroundColor: "#0F3E46" }}
          >
            <span className="w-8 text-center">#</span>
            <span className="flex-1">Player</span>
            <span>Score</span>
          </div>

          {isLoading ? (
            <div
              className="flex items-center justify-center py-16 gap-3"
              data-ocid="leaderboard.loading_state"
            >
              <Loader2
                className="w-6 h-6 animate-spin"
                style={{ color: "#2BA6A4" }}
              />
              <span className="font-bold text-muted-foreground">
                Loading scores...
              </span>
            </div>
          ) : isError ? (
            <div
              className="py-12 text-center"
              data-ocid="leaderboard.error_state"
            >
              <p className="text-muted-foreground font-bold mb-3">
                Failed to load scores
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="flex items-center gap-2 mx-auto px-4 py-2 rounded-xl font-bold text-white text-sm"
                style={{ backgroundColor: "#F47C20" }}
              >
                <RefreshCw className="w-4 h-4" /> Retry
              </button>
            </div>
          ) : !scores || scores.length === 0 ? (
            <div
              className="py-16 text-center"
              data-ocid="leaderboard.empty_state"
            >
              <p className="text-4xl mb-3">🎨</p>
              <p className="font-black text-lg" style={{ color: "#0F3E46" }}>
                No scores yet!
              </p>
              <p className="text-muted-foreground font-semibold mt-1">
                Be the first to play and save your score.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {scores.map((entry, i) => {
                const rank = i + 1;
                const medals = ["🥇", "🥈", "🥉"];
                const isTop3 = rank <= 3;
                return (
                  <div
                    key={entry.playerName + String(entry.points)}
                    className={`flex items-center gap-4 px-6 py-4 ${
                      isTop3 ? "" : "hover:bg-muted/30 transition-colors"
                    }`}
                    style={isTop3 ? { backgroundColor: "#F7F8FA" } : {}}
                    data-ocid={`leaderboard.item.${rank}`}
                  >
                    <span className="w-8 text-center text-lg font-black">
                      {isTop3 ? medals[rank - 1] : rank}
                    </span>
                    <span
                      className="flex-1 font-bold text-base"
                      style={{ color: "#0F3E46" }}
                    >
                      {entry.playerName}
                    </span>
                    <span
                      className="text-lg font-black"
                      style={{ color: isTop3 ? "#F47C20" : "#2BA6A4" }}
                    >
                      {Number(entry.points).toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
