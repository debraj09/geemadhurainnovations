import { motion } from "framer-motion";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const blogPosts = [
  {
    title: "The Future of Corporate Innovation",
    excerpt: "Exploring emerging trends and technologies shaping the business landscape",
    author: "Dr. Amit Patel",
    date: "November 18, 2025",
    category: "Innovation",
  },
  {
    title: "Building Resilient Organizations",
    excerpt: "Strategies for creating adaptive and sustainable business models",
    author: "Priya Sharma",
    date: "November 12, 2025",
    category: "Strategy",
  },
  {
    title: "Digital Transformation Success Stories",
    excerpt: "Real-world case studies of successful digital transformation initiatives",
    author: "Rajesh Kumar",
    date: "November 8, 2025",
    category: "Technology",
  },
];

export const BlogSection = () => {
  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 border-4 border-secondary/20 rounded-full"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360] 
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            Latest Insights
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Stay ahead with our expert perspectives on industry trends
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ y: -15, rotateY: 5 }}
            >
              <Card className="overflow-hidden hover-glow cursor-pointer group h-full border-2 hover:border-secondary transition-all duration-500 shadow-card flex flex-col">
                <div className="h-48 bg-gradient-hero relative overflow-hidden">
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-[#260526] opacity-30" />
                  <div className="absolute top-4 left-4">
                    <motion.span 
                      className="bg-secondary text-primary px-3 py-1 rounded-full text-sm font-semibold"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {post.category}
                    </motion.span>
                  </div>
                  
                  {/* Animated overlay icon */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="bg-secondary text-primary w-16 h-16 rounded-full flex items-center justify-center">
                      <ArrowRight className="w-8 h-8" />
                    </div>
                  </motion.div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col bg-gradient-card">
                  <motion.h3 
                    className="text-xl font-heading font-semibold mb-3 group-hover:text-primary transition-colors duration-300"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {post.title}
                  </motion.h3>
                  <p className="text-muted-foreground mb-4 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <motion.div 
                      className="flex items-center gap-1"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <User className="w-4 h-4 text-secondary" />
                      <span>{post.author}</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-1"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Calendar className="w-4 h-4 text-secondary" />
                      <span>{post.date}</span>
                    </motion.div>
                  </div>

                  <Button
                    variant="link"
                    className="p-0 h-auto justify-start text-secondary font-bold group-hover:gap-3 transition-all duration-300"
                  >
                    Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button variant="cta" size="lg" className="shadow-glow hover:shadow-glow-red">
            View All Articles
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
