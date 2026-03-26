import { Pencil } from "lucide-react";

type View =
  | "home"
  | "playing"
  | "roundEnd"
  | "gameOver"
  | "leaderboard"
  | "howToPlay";

interface NavHeaderProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

export default function NavHeader({ currentView, onNavigate }: NavHeaderProps) {
  return (
    <header className="w-full" style={{ backgroundColor: "#0F3E46" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          type="button"
          className="flex items-center gap-2 text-white font-black text-xl tracking-tight hover:opacity-90 transition-opacity"
          onClick={() => onNavigate("home")}
          data-ocid="nav.link"
        >
          <Pencil className="w-6 h-6 text-orange-400" />
          <span>Quick Draw</span>
        </button>

        <nav className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              currentView === "home" || currentView === "playing"
                ? "text-white bg-white/20"
                : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
            data-ocid="nav.link"
          >
            Play
          </button>
          <button
            type="button"
            onClick={() => onNavigate("leaderboard")}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              currentView === "leaderboard"
                ? "text-white bg-white/20"
                : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
            data-ocid="nav.link"
          >
            Leaderboard
          </button>
          <button
            type="button"
            onClick={() => onNavigate("howToPlay")}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              currentView === "howToPlay"
                ? "text-white bg-white/20"
                : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
            data-ocid="nav.link"
          >
            How to Play
          </button>
          {currentView !== "playing" && (
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="ml-2 px-4 py-2 rounded-lg text-sm font-black bg-orange-500 hover:bg-orange-400 text-white transition-colors"
              data-ocid="nav.primary_button"
            >
              New Game
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
