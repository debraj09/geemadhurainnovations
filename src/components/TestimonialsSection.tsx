import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, User } from "lucide-react";
import { Card } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah Johnson",
    position: "CEO, TechVision Corp",
    content:
      "Geemadhura Innovation transformed our business operations completely. Their innovative approach and dedication to excellence is unmatched.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    position: "Director, Global Dynamics",
    content:
      "Working with this team has been a game-changer. Their strategic insights and execution capabilities exceeded all our expectations.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    position: "VP Operations, NextGen Solutions",
    content:
      "The level of professionalism and expertise brought to our project was outstanding. Highly recommend their services to any organization.",
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 bg-background overflow-hidden relative">
      {/* Background decoration */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ 
          duration: 5, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            Client Testimonials
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Hear what our valued clients have to say about their experience
          </motion.p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100, rotateY: 30 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -100, rotateY: -30 }}
              transition={{ duration: 0.7, type: "spring" }}
            >
              <Card className="p-8 md:p-12 relative overflow-hidden border-2 hover:border-secondary transition-all duration-500 bg-gradient-card shadow-card">
                {/* Animated quote icon */}
                <motion.div
                  className="absolute top-4 right-4 text-primary/10 group-hover:text-secondary/20 transition-colors duration-500"
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                  </svg>
                </motion.div>
                
                <div className="flex items-center gap-4 mb-4 relative z-10">
                  <motion.div 
                    className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden group-hover:bg-secondary/20 transition-colors duration-500"
                    whileHover={{ 
                      scale: 1.1,
                      rotate: [0, -5, 5, 0]
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <User className="w-8 h-8 text-primary group-hover:text-secondary transition-colors duration-500" />
                  </motion.div>
                  <div>
                    <motion.h4 
                      className="font-semibold text-lg"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {testimonials[current].name}
                    </motion.h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[current].position}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4 relative z-10">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.3 }}
                      whileHover={{ 
                        scale: 1.3,
                        rotate: 360
                      }}
                    >
                      <Star className="w-5 h-5 fill-secondary text-secondary" />
                    </motion.div>
                  ))}
                </div>
                
                <motion.p 
                  className="text-xl md:text-2xl text-foreground mb-4 leading-relaxed italic relative z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  "{testimonials[current].content}"
                </motion.p>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <motion.button
              onClick={prev}
              className="p-3 bg-primary text-secondary hover:bg-secondary hover:text-primary rounded-full transition-all shadow-md hover:shadow-glow"
              aria-label="Previous testimonial"
              whileHover={{ scale: 1.1, rotate: -10 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === current
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              className="p-3 bg-primary text-secondary hover:bg-secondary hover:text-primary rounded-full transition-all shadow-md hover:shadow-glow"
              aria-label="Next testimonial"
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
