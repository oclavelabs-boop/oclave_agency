import { motion } from 'motion/react';
import { Lightbulb, Code, Rocket, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: <Lightbulb className="w-6 h-6 text-emerald-600" />,
    title: "1. Discovery & Strategy",
    description: "We dive deep into your brand, target audience, and business goals to formulate a winning digital strategy."
  },
  {
    icon: <Code className="w-6 h-6 text-violet-600" />,
    title: "2. Design & Engineering",
    description: "Our team crafts stunning UI/UX and builds robust, scalable architectures using the latest web technologies."
  },
  {
    icon: <Rocket className="w-6 h-6 text-blue-600" />,
    title: "3. Deployment & Testing",
    description: "Rigorous QA testing ensures flawless performance before we launch your product to the world."
  },
  {
    icon: <CheckCircle className="w-6 h-6 text-amber-600" />,
    title: "4. Optimization & Growth",
    description: "Post-launch, we continuously monitor, refine, and scale your application for maximum impact."
  }
];

export default function Methodology() {
  return (
    <section id="methodology" className="py-24 relative overflow-hidden bg-white">
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-neutral-900">
            Our <span className="text-neutral-400">Process.</span>
          </h2>
          <p className="text-neutral-600 text-lg">
            A battle-tested methodology designed to transform complex ideas into elegant, high-performing realities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15 }}
              className="relative p-8 rounded-3xl bg-neutral-50 border border-neutral-200 hover:border-emerald-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm border border-neutral-100">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">{step.title}</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
