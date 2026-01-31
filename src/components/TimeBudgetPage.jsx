import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DotGrid from "../components/DotGrid";

const TimeBudgetPage = () => {
  const [time, setTime] = useState("");
  const [budget, setBudget] = useState("");
  const navigate = useNavigate();
  const handleContinue = () => {
    if (!time || !budget) return; // safety guard
    navigate("/result");
  };

  const canContinue = time && budget;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-50 pointer-events-none">
        <DotGrid
          dotSize={3}
          gap={24}
          baseColor="#141414"
          activeColor="#ff6b35"
          proximity={120}
          shockRadius={220}
          shockStrength={4}
          resistance={800}
          returnDuration={1.5}
        />
      </div>

      {/* Ambient glow */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-2xl px-6 pointer-events-auto"
      >
        <div className="glass-cta-card px-8 sm:px-12 py-14 text-center">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Step 2 of 3
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Set time & <span className="gradient-text">budget</span>
          </h1>

          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
            Quick lunch under ₹200? Or a leisurely dinner splurge?  
            We adapt to your constraints.
          </p>

          {/* Time */}
          <div className="mb-6">
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-6 py-4 rounded-2xl bg-background/70 backdrop-blur border border-border/50 text-lg outline-none focus:border-primary"
            >
              <option value="">How much time do you have?</option>
              <option value="10">10–15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour+</option>
            </select>
          </div>

          {/* Budget */}
          <div className="mb-10">
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full px-6 py-4 rounded-2xl bg-background/70 backdrop-blur border border-border/50 text-lg outline-none focus:border-primary"
            >
              <option value="">Your budget range</option>
              <option value="200">Under ₹200</option>
              <option value="400">₹200 – ₹400</option>
              <option value="800">₹400+</option>
            </select>
          </div>

          {/* CTA */}
          <div className="flex justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-muted text-foreground font-bold rounded-full back"
              onClick={() => navigate(-1)}
            >
              Back
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!canContinue}
              className="px-10 py-4 bg-primary text-primary-foreground font-bold rounded-full pulse-glow disabled:opacity-50"
              onClick={handleContinue}
              >
              Continue →
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default TimeBudgetPage;
