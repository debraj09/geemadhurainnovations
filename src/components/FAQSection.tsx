import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What services does Geemadhura Innovation provide?",
    answer:
      "We offer comprehensive corporate solutions including strategic consulting, digital transformation, innovation management, team development, and risk management services tailored to your organization's needs.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on scope and complexity. Most consulting engagements range from 3-6 months, while digital transformation initiatives may take 6-12 months. We provide detailed timelines during our initial consultation.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes, we have a global presence and work with clients across 20+ countries. We offer both on-site and remote consulting services to accommodate different time zones and working preferences.",
  },
  {
    question: "What industries do you specialize in?",
    answer:
      "We have extensive experience across multiple industries including technology, finance, healthcare, manufacturing, and retail. Our diverse team brings sector-specific expertise to every engagement.",
  },
  {
    question: "How do you measure project success?",
    answer:
      "We establish clear KPIs and success metrics at the start of each project, aligned with your business objectives. Regular progress reviews and transparent reporting ensure accountability throughout the engagement.",
  },
  {
    question: "What is your approach to innovation consulting?",
    answer:
      "Our approach combines data-driven analysis, design thinking methodologies, and industry best practices. We work collaboratively with your team to identify opportunities, develop strategies, and implement sustainable solutions.",
  },
];

export const FAQSection = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 right-20 w-40 h-40 border-4 border-primary/10 rounded-full"
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity,
          ease: "linear" 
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
            Frequently Asked Questions
          </motion.h2>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Find answers to common questions about our services
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border-2 rounded-lg px-6 hover-lift hover:border-secondary transition-all duration-500 bg-gradient-card shadow-card"
                >
                  <AccordionTrigger className="text-left font-semibold hover:text-primary group">
                    <motion.span
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                      className="flex-1"
                    >
                      {faq.question}
                    </motion.span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {faq.answer}
                    </motion.div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};
