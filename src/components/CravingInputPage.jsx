import { motion } from "framer-motion";
import { useState } from "react";
import DotGrid from "../components/DotGrid";
import { useNavigate } from "react-router-dom";

const CravingInputPage = () => {
  const [value, setValue] = useState("");
  const navigate = useNavigate();
  const handleContinue = () => {
    if (!value.trim()) return; // guard clause
    navigate("/preferences");
  };
    
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-50">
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
          background: "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-2xl px-6"
      >
        {/* Glass Card */}
        <div className="glass-cta-card px-8 sm:px-12 py-14 text-center">
          {/* Step label */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            Step 1 of 3
          </motion.p>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
          >
            Tell us what you’re{" "}
            <span className="gradient-text">craving</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto"
          >
            Just type your mood, cuisine preference, or that specific dish you
            can’t stop thinking about.
          </motion.p>

          {/* Input */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="e.g. spicy street food, butter chicken, light dinner…"
              className="w-full px-6 py-5 rounded-2xl bg-background/70 backdrop-blur border border-border/50 text-lg outline-none focus:border-primary transition-all"
            />
          </motion.div>

          {/* Hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-sm text-muted-foreground"
          >
            Don’t overthink — instincts work best 🍽️
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex justify-center gap-6"
          >
            <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-muted text-foreground font-bold text-lg rounded-full transition-all hover:bg-muted/80 back cursor-pointer"
            onClick={() => navigate(-1)}
            >
            Back
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-full pulse-glow transition-all hover:shadow-xl hover:shadow-primary/40 cursor-pointer"
              disabled={!value.trim()}
              onClick={handleContinue}
            >
              Continue →
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default CravingInputPage;
