import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Zap, Brain, Heart } from "lucide-react";
import DotGrid from "./DotGrid";

const reasons = [
  {
    icon: Zap,
    title: "No Endless Scrolling",
    description:
      "Skip the overwhelming menus and infinite options. Get straight to what you'll actually enjoy eating.",
  },
  {
    icon: Brain,
    title: "Smart Meal Decisions",
    description:
      "Our AI learns your preferences over time, making each recommendation better than the last.",
  },
  {
    icon: Heart,
    title: "Built for Real Hunger",
    description:
      "We understand the urgency of hunger. That's why we're fast, intuitive, and always ready.",
  },
];

const WhyQuickBiteSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const headerY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const testimonialY = useTransform(scrollYProgress, [0, 1], [80, -20]);

  return (

    <section
      id="why-quickbite"
      ref={sectionRef}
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
      {/* Parallax Background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"
      />

      <div className="container relative z-10 px-4 lg:px-8">
        {/* Section Header with parallax */}
        <motion.div
          style={{ y: headerY }}
          className="text-center mb-16 lg:mb-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            Why Choose Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
          >
            Why <span className="gradient-text">QuickBite</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            We're not just another food app — we're your hunger's best friend
          </motion.p>
        </motion.div>

        {/* Reasons with individual parallax */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mt-[-20px]">
          {reasons.map((reason, index) => {
            const cardY = useTransform(
              scrollYProgress,
              [0, 1],
              [60 + index * 20, -30 - index * 15]
            );

            return (
              <motion.div
                key={reason.title}
                style={{ y: cardY }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center group glass-cta-card"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 mb-6 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300"
                >
                  <reason.icon className="w-10 h-10 text-primary" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl lg:text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonial with parallax */}
        <motion.div
          style={{ y: testimonialY }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-28 max-w-3xl mx-auto"
        >
          <div className="bg-card/50 backdrop-blur-sm border border-border/30 rounded-3xl p-8 lg:p-12 text-center">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl">
                  ⭐
                </span>
              ))}
            </div>
            <p className="text-xl lg:text-2xl font-medium mb-6 text-foreground/90">
              "Finally, an app that understands my midnight biryani cravings
              without judging me!"
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-xl">
                😋
              </div>
              <div className="text-left">
                <p className="font-semibold">Priya Sharma</p>
                <p className="text-sm text-muted-foreground">
                  Food Enthusiast, Mumbai
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyQuickBiteSection;
