import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Timer, Utensils } from "lucide-react";
import DotGrid from "./DotGrid";
import { useNavigate } from "react-router-dom";


const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Tell us what you're craving",
    description: "Just type your mood, cuisine preference, or that specific dish you can't stop thinking about.",
    color: "primary",
    // href: "/craving",
  },
  {
    icon: Timer,
    number: "02", 
    title: "Set time & budget",
    description: "Quick lunch under ₹200? Or a leisurely dinner splurge? We adapt to your constraints.",
    color: "secondary",
    // href: "/preferences",
  },
  {
    icon: Utensils,
    number: "03",
    title: "Get the perfect dish",
    description: "Within seconds, discover exactly what to eat — curated for your taste and situation.",
    color: "accent",
    // href: "/result",
  },
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  // const navigate = useNavigate();
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden w-[100%] flex justify-center hero-gradient"
    >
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
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-muted/30 to-transparent" />
      <div className="absolute top-1/2 left-0 w-1/2 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container relative z-10 px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-24"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Simple & Quick
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            How <span className="gradient-text">QuickBite</span> Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Three simple steps to end your meal indecision forever
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative group"
            >
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-border to-transparent" />
              )}

              <div 
              // onClick={() => step.href && navigate(step.href)}
              className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-3xl p-8 lg:p-10 transition-all duration-500 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 group-hover:-translate-y-2"
              >
                {/* Step number */}
                <span className="absolute -top-4 -right-2 text-6xl lg:text-7xl font-bold text-muted/30 select-none">
                  {step.number}
                </span>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
                    step.color === "primary"
                      ? "bg-primary/10 text-primary"
                      : step.color === "secondary"
                      ? "bg-secondary/10 text-secondary"
                      : "bg-accent/10 text-accent"
                  }`}
                >
                  <step.icon size={32} />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl lg:text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                {/* Decorative element */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                  className={`absolute bottom-4 right-4 w-2 h-2 rounded-full ${
                    step.color === "primary"
                      ? "bg-primary"
                      : step.color === "secondary"
                      ? "bg-secondary"
                      : "bg-accent"
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
