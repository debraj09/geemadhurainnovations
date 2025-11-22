import { motion } from "framer-motion";
import { Newspaper, Calendar, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const updates = [
  {
    icon: Newspaper,
    title: "Product Launch",
    description: "Introducing our latest enterprise solution suite",
    date: "Nov 15, 2025",
  },
  {
    icon: TrendingUp,
    title: "Market Expansion",
    description: "Opening new offices across Southeast Asia",
    date: "Nov 10, 2025",
  },
  {
    icon: Calendar,
    title: "Industry Conference",
    description: "Join us at the Innovation Summit 2025",
    date: "Nov 5, 2025",
  },
];

export const UpdatesSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Latest Updates
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Stay informed with our newest developments and announcements
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {updates.map((update, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 hover-lift hover-glow cursor-pointer group relative overflow-hidden border-2 hover:border-primary transition-all duration-500 bg-gradient-card shadow-card">
                {/* Animated background effect */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                
                <motion.div 
                  className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all duration-500 relative z-10"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.8, type: "spring" }}
                >
                  <update.icon className="w-7 h-7 text-primary" />
                </motion.div>
                
                <h3 className="text-xl font-heading font-semibold mb-2 group-hover:text-primary transition-colors duration-300 relative z-10">
                  {update.title}
                </h3>
                <p className="text-muted-foreground mb-4 relative z-10">{update.description}</p>
                <p className="text-sm text-secondary font-bold relative z-10">{update.date}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
