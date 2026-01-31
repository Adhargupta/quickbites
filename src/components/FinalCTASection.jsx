import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import DotGrid from "./DotGrid";
import { useNavigate } from "react-router-dom";
import { Play, X } from "lucide-react";
import image from "../assets/title.png"
import video from "../assets/demo.mp4"

const FinalCTASection = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const navigate = useNavigate();

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [60, -30]);

  // Lock/unlock body scroll
  useEffect(() => {
    if (isVideoOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isVideoOpen]);

  const openVideo = useCallback(() => {
    setIsVideoOpen(true);
  }, []);

  const closeVideo = useCallback(() => {
    setIsVideoOpen(false);
  }, []);

  // Reset and autoplay video when modal opens
  useEffect(() => {
    if (isVideoOpen && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        // Autoplay may be blocked by browser policy
      });
    }
  }, [isVideoOpen]);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden w-full flex justify-center"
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

      {/* Floating food elements */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-[10%] text-5xl opacity-30 hidden lg:block"
      >
        🍛
      </motion.div>

      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -60]) }}
        animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-20 right-[10%] text-5xl opacity-30 hidden lg:block"
      >
        🥘
      </motion.div>

      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -80]) }}
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute top-1/3 right-[20%] text-4xl opacity-20 hidden lg:block"
      >
        🌶️
      </motion.div>

      {/* Content */}
      <div className="container relative z-10 px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* LEFT: Text */}
          <motion.div
            style={{ y: contentY }}
            className="max-w-xl text-center lg:text-left"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight"
            >
              Still scrolling?
              <br className="hidden sm:block" />
              <span className="gradient-text">
                Let QuickBite decide for you.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-muted-foreground text-lg lg:text-xl mb-10 max-w-xl"
            >
              Your next favorite meal is just 30 seconds away. Stop
              overthinking, start eating.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.button
                whileHover={{ scale: 1.08, y: -5, boxShadow: "0 20px 50px rgba(255, 107, 53, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-primary text-primary-foreground font-bold text-lg lg:text-xl rounded-full pulse-glow transition-all duration-300 cursor-pointer"
                onClick={() => navigate("/craving")}
              >
                Find My Meal →
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-muted-foreground text-sm"
            >
              <span className="flex items-center gap-2">
                <span className="text-accent">✓</span> Free to use
              </span>
              <span className="flex items-center gap-2">
                <span className="text-accent">✓</span> No sign-up required
              </span>
              <span className="flex items-center gap-2">
                <span className="text-accent">✓</span> Works instantly
              </span>
            </motion.div>
          </motion.div>

          {/* RIGHT: Video Section with Heading */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Demo Video Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <h3 
                className="text-2xl sm:text-3xl lg:text-4xl font-bold"
                style={{
                  background: "linear-gradient(135deg, #ff6b35, #ffa500)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Demo Video
              </h3>
              <p className="text-gray-500 text-sm mt-2">See QuickBite in action</p>
            </motion.div>

            {/* Image with Play Button Overlay */}
            <div 
              className="relative cursor-pointer group"
              onClick={openVideo}
            >
              <img
                src={image}
                alt="QuickBite preview"
                className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[380px] xl:max-w-[500px] rounded-3xl shadow-2xl border-4 border-white/10"
              />
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white ml-1" fill="white" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Video Modal Overlay - Responsive */}
      {isVideoOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0, 0, 0, 0.95)" }}
          onClick={closeVideo}
        >
          {/* Close Button */}
          <button
            onClick={closeVideo}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
            aria-label="Close video"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </button>

          {/* Video Container - Responsive */}
          <div 
            className="w-full max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              ref={videoRef}
              className="w-full rounded-lg shadow-2xl"
              controls
              playsInline
              preload="auto"
            >
              <source src={video} type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </section>
  );
};

export default FinalCTASection;