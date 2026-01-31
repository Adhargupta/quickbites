import { motion, useScroll, useTransform } from "framer-motion";
import heroBiryani from "../assets/hero-biryani.jpg";
import DotGrid from "./DotGrid";
import { Target, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";


const HeroSection = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const navigate = useNavigate();

  const scrollToHowItWorks = () => {
    const section = document.getElementById("how-it-works");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* DotGrid Background */}
      <div className="absolute inset-0 opacity-50">
        <DotGrid
          dotSize={3}
          gap={25}
          baseColor="#1a1a1a"
          activeColor="#ff6b35"
          proximity={100}
          shockRadius={200}
          shockStrength={4}
          resistance={800}
          returnDuration={1.5}
          className="w-full h-full"
        />
      </div>

      {/* Ambient glow */}
      <div 
        className="absolute top-1/3 right-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #ff6b35 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          
          {/* Text Content - Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 lg:pr-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block"
            >
            <div 
            className="animate-fade-in inline-flex items-center gap-2.5 px-3 md:px-4 py-2 border border-white/10 rounded-full text-xs font-mono text-green-400 bg-green-900/10 uppercase tracking-widest animate-fade-up cursor-default"
            // className="text-xs font-semibold uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-orange-500/30 flex items-center gap-5"
            >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-800 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-800"></span>
                </span>
                <span 
                    // className="text-xs font-semibold uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-orange-500/30"
                    style={{
                    color: "#ff6b35",
                    background: "rgba(255, 107, 53, 0.05)",
                    }}
                >
                    Your Personal Food Assistant
                </span>
              </div>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-6xl font-bold leading-tight mb-6"
            >
              Decide your meal in{" "}
              <span className="gradient-text glow-text">30 seconds</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg lg:text-xl text-gray-400 max-w-xl leading-relaxed"
            >
              From biryani cravings to late-night snacks — let QuickBite help
              you choose instantly.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={() => navigate('/craving')}
                className="px-8 py-4 font-semibold text-base rounded-full shadow-lg cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, #ff6b35, #ffa500)",
                  color: "#000",
                }}
              >
                Find My Meal
              </motion.button>

              <motion.button
                whileHover={{ 
                  scale: 1.02,
                  borderColor: "#ff6b35",
                  backgroundColor: "rgba(255, 107, 53, 0.05)",
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="px-8 py-4 border-2 border-gray-700 text-white font-semibold text-base rounded-full cursor-pointer"
                onClick={scrollToHowItWorks}
              >
                See How It Works
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex gap-12 pt-8"
            >
              {[
                { value: "10K+", label: "Happy Users" },
                { value: "500+", label: "Dishes" },
                { value: "30s", label: "Avg Decision" },
              ].map((stat, index) => (
                <div key={index} className="space-y-1">
                  <p 
                    className="text-3xl lg:text-4xl font-bold"
                    style={{
                      background: "linear-gradient(135deg, #ff6b35, #ffa500)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Image Grid - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ y }}
            className="relative"
          >
            {/* Image Grid Layout */}
            <div className="relative grid grid-cols-2 gap-4 max-w-2xl">
              
              {/* Large main image */}
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
                className="col-span-2 relative rounded-3xl overflow-hidden shadow-2xl"
                style={{
                  aspectRatio: "16/9",
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
                }}
              >
                <img
                  src={heroBiryani}
                  alt="Delicious Biryani"
                  className="w-full h-full object-cover"
                  style={{
                    filter: "brightness(1.05) contrast(1.05)",
                  }}
                />
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.2) 100%)",
                  }}
                />
                
                {/* Floating badge on image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="absolute top-4 right-4 px-4 py-2 rounded-full backdrop-blur-md"
                  style={{
                    background: "rgba(0, 0, 0, 0.5)",
                    border: "1px solid rgba(255, 107, 53, 0.3)",
                  }}
                >
                  <span className="text-white text-sm font-semibold flex items-center gap-2">
                    🍛 Popular Choice
                  </span>
                </motion.div>
              </motion.div>

              {/* Two smaller cards below */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.0 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative rounded-2xl overflow-hidden shadow-xl"
                style={{
                  aspectRatio: "1.7/1",
                  background: "linear-gradient(135deg, rgba(255, 107, 53, 0.1), rgba(255, 165, 0, 0.1))",
                  border: "1px solid rgba(255, 107, 53, 0.2)",
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-0 text-center">
                  <span className="text-5xl mb-3"><Zap/></span>
                  <p className="text-white font-bold text-lg mb-1">Quick</p>
                  <p className="text-gray-400 text-sm">Under 30s</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.0 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative rounded-2xl overflow-hidden shadow-xl"
                style={{
                  aspectRatio: "1.7/1",
                  background: "linear-gradient(135deg, rgba(255, 107, 53, 0.1), rgba(255, 165, 0, 0.1))",
                  border: "1px solid rgba(255, 107, 53, 0.2)",
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-5xl mb-3"><Target/></span>
                  <p className="text-white font-bold text-lg mb-1">Smart</p>
                  <p className="text-gray-400 text-sm">AI Powered</p>
                </div>
              </motion.div>

              {/* Glow effect behind grid */}
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-3xl blur-2xl -z-10"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="cursor-pointer absolute bottom-8 left-1/2 -translate-x-1/2"
        onClick={scrollToHowItWorks}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-gray-700 rounded-full flex justify-center p-2"
        >
          <motion.div
            animate={{ 
              y: [0, 12, 0],
              opacity: [1, 0.3, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-3 bg-orange-500 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;