"use client";

import { motion } from "framer-motion";
import { Cloud, Shield, Server, Code, BarChart3, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Cloud,
    title: "Cloud Solutions & Migration",
    description: "Seamless cloud migration and optimization strategies to reduce costs and improve scalability.",
  },
  {
    icon: Shield,
    title: "Cybersecurity Consulting",
    description: "Comprehensive security assessments and protection strategies to safeguard your digital assets.",
  },
  {
    icon: Server,
    title: "IT Infrastructure Management",
    description: "End-to-end infrastructure planning, implementation, and ongoing management services.",
  },
  {
    icon: Code,
    title: "Software Development",
    description: "Custom software solutions tailored to your business needs using modern technologies.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics & BI",
    description: "Transform your data into actionable insights with advanced analytics and business intelligence.",
  },
  {
    icon: Lightbulb,
    title: "IT Strategy Consulting",
    description: "Strategic technology roadmaps aligned with your business objectives and growth plans.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive IT solutions designed to address your unique challenges and drive measurable results.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group p-8 rounded-2xl glass glass-hover transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-600/20 to-violet-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-7 h-7 text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
