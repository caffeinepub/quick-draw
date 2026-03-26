import {
  CheckCircle,
  Eraser,
  Pencil,
  RotateCcw,
  SkipForward,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import DrawingCanvas, { type DrawingCanvasHandle } from "./DrawingCanvas";
import TimerRing from "./TimerRing";

const PALETTE = [
  "#163E6B",
  "#2D8BEA",
  "#2BA6A4",
  "#5DBB63",
  "#F3C44D",
  "#F47C20",
  "#E74C3C",
  "#8E44AD",
  "#D24D8A",
  "#7F8C8D",
  "#FFFFFF",
  "#000000",
];

const BRUSH_SIZES = [
  { label: "S", size: 4 },
  { label: "M", size: 10 },
  { label: "L", size: 20 },
];

const TOTAL_TIME = 60;

interface GameScreenProps {
  word: string;
  round: number;
  totalRounds: number;
  score: number;
  roundScores: number[];
  onSubmit: (dataURL: string, timeLeft: number) => void;
  onSkip: () => void;
  onTimeUp: (dataURL: string) => void;
}

export default function GameScreen({
  word,
  round,
  totalRounds,
  score,
  roundScores,
  onSubmit,
  onSkip,
  onTimeUp,
}: GameScreenProps) {
  const canvasRef = useRef<DrawingCanvasHandle>(null);
  const [color, setColor] = useState("#000000");
  const [brushSize, setBrushSize] = useState(10);
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const timeRef = useRef(TOTAL_TIME);
  const submittedRef = useRef(false);
  const onTimeUpRef = useRef(onTimeUp);
  onTimeUpRef.current = onTimeUp;

  // Reset on new round (keyed by word in parent, so this runs once per round)
  useEffect(() => {
    timeRef.current = TOTAL_TIME;
    setTimeLeft(TOTAL_TIME);
    submittedRef.current = false;
    canvasRef.current?.clear();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      timeRef.current -= 1;
      setTimeLeft(timeRef.current);
      if (timeRef.current <= 0) {
        clearInterval(interval);
        if (!submittedRef.current) {
          submittedRef.current = true;
          onTimeUpRef.current(canvasRef.current?.toDataURL() ?? "");
        }
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    onSubmit(canvasRef.current?.toDataURL() ?? "", timeRef.current);
  }, [onSubmit]);

  const handleSkip = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    onSkip();
  }, [onSkip]);

  const handleClear = useCallback(() => {
    canvasRef.current?.clear();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col"
    >
      {/* HUD Row */}
      <div className="py-3 px-4 sm:px-6" style={{ backgroundColor: "#E8F4F6" }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-2">
            <span
              className="text-xs font-black uppercase tracking-widest"
              style={{ color: "#2BA6A4" }}
            >
              DRAW:
            </span>
            <span
              className="text-3xl sm:text-4xl font-black uppercase"
              style={{ color: "#1F66B3" }}
            >
              {word}
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span
              className="text-xs font-black uppercase tracking-widest mb-1"
              style={{ color: "#2BA6A4" }}
            >
              TIME LEFT
            </span>
            <TimerRing timeLeft={timeLeft} totalTime={TOTAL_TIME} />
          </div>
          <div className="text-right">
            <div
              className="text-xs font-black uppercase tracking-widest"
              style={{ color: "#2BA6A4" }}
            >
              SCORE
            </div>
            <div className="text-3xl font-black" style={{ color: "#0F3E46" }}>
              {score}
            </div>
            <div className="text-xs font-bold text-muted-foreground">
              Round {round}/{totalRounds}
            </div>
          </div>
        </div>
      </div>

      {/* Main play area */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-4 flex gap-4">
        {/* Canvas card */}
        <div className="flex-1 flex flex-col gap-3 min-w-0">
          <div
            className="bg-white rounded-2xl shadow-card border border-border overflow-hidden"
            style={{ aspectRatio: "600/420" }}
          >
            <DrawingCanvas
              ref={canvasRef}
              color={color}
              brushSize={brushSize}
              tool={tool}
            />
          </div>

          {/* Tool strip */}
          <div className="bg-white rounded-2xl shadow-card border border-border px-4 py-3 flex flex-wrap items-center gap-4">
            {/* Brush sizes */}
            <div className="flex items-center gap-2">
              {BRUSH_SIZES.map((b) => (
                <button
                  key={b.label}
                  type="button"
                  className={`brush-swatch rounded-full border-2 flex items-center justify-center transition-all ${
                    brushSize === b.size && tool === "pen"
                      ? "active border-orange-500"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                  style={{ width: 32, height: 32 }}
                  onClick={() => {
                    setBrushSize(b.size);
                    setTool("pen");
                  }}
                  title={`Brush ${b.label}`}
                  data-ocid="game.toggle"
                >
                  <div
                    className="rounded-full bg-gray-800"
                    style={{ width: b.size / 2 + 4, height: b.size / 2 + 4 }}
                  />
                </button>
              ))}
            </div>

            {/* Pen / Eraser toggle */}
            <div
              className="flex items-center gap-1 p-1 rounded-xl"
              style={{ backgroundColor: "#E8F4F6" }}
            >
              <button
                type="button"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${
                  tool === "pen"
                    ? "bg-white shadow-xs text-gray-800"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setTool("pen")}
                data-ocid="game.toggle"
              >
                <Pencil className="w-3.5 h-3.5" /> Pen
              </button>
              <button
                type="button"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${
                  tool === "eraser"
                    ? "bg-white shadow-xs text-gray-800"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                onClick={() => setTool("eraser")}
                data-ocid="game.toggle"
              >
                <Eraser className="w-3.5 h-3.5" /> Eraser
              </button>
            </div>

            {/* Color palette */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {PALETTE.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-swatch w-7 h-7 rounded-full border-2 transition-all ${
                    color === c && tool === "pen" ? "active" : "border-gray-200"
                  }`}
                  style={{ backgroundColor: c }}
                  onClick={() => {
                    setColor(c);
                    setTool("pen");
                  }}
                  title={c}
                  data-ocid="game.toggle"
                />
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#7F8C8D" }}
                data-ocid="game.secondary_button"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear
              </button>
              <button
                type="button"
                onClick={handleSkip}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#2BA6A4" }}
                data-ocid="game.secondary_button"
              >
                <SkipForward className="w-3.5 h-3.5" /> Skip
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-black text-white transition-all hover:opacity-90 active:scale-95 shadow"
                style={{ backgroundColor: "#F47C20" }}
                data-ocid="game.primary_button"
              >
                <CheckCircle className="w-3.5 h-3.5" /> Submit
              </button>
            </div>
          </div>
        </div>

        {/* Right panel: round history */}
        <div className="w-56 flex-shrink-0 hidden lg:flex flex-col gap-3">
          <div className="bg-white rounded-2xl shadow-card border border-border p-4">
            <h3
              className="text-xs font-black uppercase tracking-widest mb-3"
              style={{ color: "#0F3E46" }}
            >
              Round Scores
            </h3>
            <div className="flex flex-col gap-2">
              {Array.from({ length: totalRounds }).map((_, i) => (
                <div
                  key={`round-slot-${i + 1}`}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm font-bold ${
                    i < roundScores.length
                      ? "text-white"
                      : i === roundScores.length
                        ? "border-2 border-dashed"
                        : "bg-gray-50 text-gray-300"
                  }`}
                  style={
                    i < roundScores.length
                      ? {
                          backgroundColor:
                            roundScores[i] > 0 ? "#2BA6A4" : "#7F8C8D",
                        }
                      : i === roundScores.length
                        ? { borderColor: "#F47C20", color: "#F47C20" }
                        : {}
                  }
                  data-ocid={`rounds.item.${i + 1}`}
                >
                  <span>Round {i + 1}</span>
                  <span>
                    {i < roundScores.length
                      ? `${roundScores[i]}pts`
                      : i === roundScores.length
                        ? "Now"
                        : "—"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-card border border-border p-4">
            <h3
              className="text-xs font-black uppercase tracking-widest mb-1"
              style={{ color: "#0F3E46" }}
            >
              Scoring
            </h3>
            <p className="text-xs text-muted-foreground font-semibold leading-relaxed">
              Points = seconds left × 10. Max 600 pts per game!
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
