import { motion } from "motion/react";

const STEPS = [
  {
    icon: "🎯",
    title: "Get a Word",
    desc: "Each round, you'll receive a secret word or phrase to draw. It could be anything from 'cat' to 'submarine'!",
  },
  {
    icon: "✏️",
    title: "Draw It!",
    desc: "Use your mouse or touch to draw the word on the canvas. Pick colors, adjust brush sizes, or use the eraser.",
  },
  {
    icon: "⏰",
    title: "Beat the Clock",
    desc: "You have 60 seconds per round. Submit early to earn more points — the faster you draw, the higher your score!",
  },
  {
    icon: "🏆",
    title: "Score Big",
    desc: "Points = seconds remaining × 10. Max 600 points per round, 3000 points total. Save your score to the leaderboard!",
  },
];

const TIPS = [
  "You can skip a word if it's too hard, but you'll earn 0 points for that round.",
  "Submit early — every second counts for your score!",
  "Use the large brush for backgrounds and the small brush for details.",
  "Don't forget to add your name to save your high score!",
];

export default function HowToPlayScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex-1 px-4 py-8"
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-3"
            style={{ backgroundColor: "#0F3E46" }}
          >
            <span className="text-2xl">🎮</span>
          </div>
          <h2
            className="text-3xl font-black uppercase tracking-tight"
            style={{ color: "#0F3E46" }}
          >
            How to Play
          </h2>
          <p className="text-muted-foreground font-semibold mt-1">
            Master the art of quick sketching!
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow-card border border-border p-6 flex gap-5 items-start"
              data-ocid={`howtoplay.item.${i + 1}`}
            >
              <div
                className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                style={{ backgroundColor: "#E8F4F6" }}
              >
                {step.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="text-xs font-black uppercase tracking-widest px-2 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: "#F47C20" }}
                  >
                    Step {i + 1}
                  </span>
                  <h3
                    className="text-lg font-black"
                    style={{ color: "#0F3E46" }}
                  >
                    {step.title}
                  </h3>
                </div>
                <p className="text-muted-foreground font-semibold text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div
          className="mt-8 rounded-2xl p-6"
          style={{ backgroundColor: "#E8F4F6" }}
        >
          <h3 className="font-black text-lg mb-3" style={{ color: "#0F3E46" }}>
            💡 Pro Tips
          </h3>
          <ul className="space-y-2">
            {TIPS.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-2 text-sm font-semibold"
                style={{ color: "#0F3E46" }}
              >
                <span className="text-orange-500 font-black mt-0.5">→</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
