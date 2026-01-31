import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import DotGrid from "../components/DotGrid";

const ResultPage = () => {
  const navigate = useNavigate();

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

      {/* Glow */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-3xl opacity-25"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-2xl px-6 text-center pointer-events-auto"
      >
        <div className="glass-cta-card px-8 sm:px-12 py-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Step 3 of 3
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Your perfect dish is…
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-bold gradient-text mb-6"
          >
            Butter Chicken 🍛
          </motion.div>

          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
            Rich, comforting, and perfectly suited to your time and budget.
            Pair it with naan or jeera rice for maximum satisfaction.
          </p>

          <div className="flex justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-muted text-foreground font-bold rounded-full back"
              onClick={() => navigate("/")}
            >
              Start Over
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-primary text-primary-foreground font-bold rounded-full pulse-glow"
            >
              Order Now →
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ResultPage;
