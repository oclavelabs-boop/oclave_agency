import { motion } from 'motion/react';
import { Code2, Zap, Smartphone, Search, Database, Palette } from 'lucide-react';

const services = [
  {
    icon: <Code2 className="w-6 h-6 text-emerald-500" />,
    title: "Web App Development",
    description: "Complex, data-heavy single page applications built with React and modern architectures."
  },
  {
    icon: <Zap className="w-6 h-6 text-amber-500" />,
    title: "High-Performance Sites",
    description: "Lightning-fast static and server-rendered sites optimized for zero-delay loading."
  },
  {
    icon: <Palette className="w-6 h-6 text-violet-500" />,
    title: "UI/UX Design",
    description: "Sleek, gamified interfaces that retain users and convert traffic into engaged customers."
  },
  {
    icon: <Smartphone className="w-6 h-6 text-blue-500" />,
    title: "Responsive Mobile",
    description: "Flawless execution across all devices with mobile-first design principles."
  },
  {
    icon: <Database className="w-6 h-6 text-rose-500" />,
    title: "Backend & APIs",
    description: "Scalable cloud infrastructures, database design, and robust API development."
  },
  {
    icon: <Search className="w-6 h-6 text-cyan-500" />,
    title: "Technical SEO",
    description: "Architecture built for search engines without sacrificing interactive capabilities."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 md:flex justify-between items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-neutral-900">
              Our Engineering <br /> <span className="text-neutral-400">Arsenal.</span>
            </h2>
            <p className="text-neutral-600 text-lg">
              We leverage cutting-edge tech stacks to deliver uncompromised quality, speed, and aesthetics.
            </p>
          </div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group relative p-8 rounded-3xl bg-white border border-neutral-200 overflow-hidden hover:border-emerald-500/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-neutral-50 flex items-center justify-center mb-6 shadow-sm border border-neutral-100 group-hover:scale-110 transition-transform duration-300 ease-out">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{service.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
