import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import DotGrid from "./DotGrid";

import butterChicken from "../assets/butter-chicken.jpg";
import masalaDosa from "../assets/masala-dosa.jpg";
import momos from "../assets/momos.jpg";
import chaat from "../assets/chaat.jpg";
import paneerTikka from "../assets/paneer-tikka.jpg";
import heroBiryani from "../assets/hero-biryani.jpg";
import {ArrowRight} from "lucide-react"

const dishes = [
  {
    name: "Hyderabadi Biryani",
    description: "Aromatic basmati rice layered with tender meat and saffron",
    image: heroBiryani,
    tag: "Must Try",
  },
  {
    name: "Butter Chicken",
    description: "Creamy tomato gravy with succulent tandoori chicken",
    image: butterChicken,
    tag: "Popular",
  },
  {
    name: "Masala Dosa",
    description: "Crispy golden crepe with spiced potato filling",
    image: masalaDosa,
    tag: "South Indian",
  },
  {
    name: "Steamed Momos",
    description: "Delicate dumplings with fiery red chutney",
    image: momos,
    tag: "Street Food",
  },
  {
    name: "Papdi Chaat",
    description: "Crunchy, tangy, and absolutely irresistible",
    image: chaat,
    tag: "Snack",
  },
  {
    name: "Paneer Tikka",
    description: "Smoky cottage cheese skewers from the tandoor",
    image: paneerTikka,
    tag: "Vegetarian",
  },
];

const PopularDishesSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const headerY = useTransform(scrollYProgress, [0, 1], [60, -30]);

  return (
    <section
      id="popular-dishes"
      ref={sectionRef}
      className="relative py-10 lg:py-32 overflow-hidden w-[100%] flex justify-center"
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

      <div className="container relative z-10 px-4 lg:px-8">
        {/* Section Header with parallax */}
        <motion.div
          style={{ y: headerY }}
          className="text-center mb-16"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            Crowd Favorites
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
          >
            Popular <span className="gradient-text">Dishes</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            The dishes our users can't stop ordering
          </motion.p>
        </motion.div>

        {/* Dishes Grid with staggered parallax */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {dishes.map((dish, index) => {
            const row = Math.floor(index / 3);
            const cardY = useTransform(
              scrollYProgress,
              [0, 1],
              [50 + row * 30, -30 - row * 20]
            );

            return (
              <motion.div
                key={dish.name}
                style={{ y: cardY }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="food-card bg-card border border-border/30 overflow-hidden">
                  {/* Image Container */}
                  <div className="relative h-56 lg:h-64 overflow-hidden">
                    <motion.img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />

                    {/* Tag */}
                    <span className="absolute top-4 left-4 px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-semibold rounded-full">
                      {dish.tag}
                    </span>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {dish.description}
                    </p>

                    {/* Action hint */}
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="mt-4 flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <span>Order now</span>
                      <span>→</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-primary/50 text-primary font-semibold rounded-full transition-all duration-300 hover:bg-primary hover:text-primary-foreground cursor-pointer"
          >
            <span className="flex gap-2">
              Explore All Dishes <ArrowRight/>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularDishesSection;