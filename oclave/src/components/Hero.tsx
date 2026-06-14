import { motion } from 'motion/react';
import { ArrowRight, Terminal } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-600/15 blur-[100px] rounded-full pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono mb-8">
            <Terminal className="w-3.5 h-3.5" />
            <span>Deployment ready // v2.0 Live</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-8 text-neutral-900">
            We Build Digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-500 to-violet-500">
              Experiences That Dominate.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mb-10 leading-relaxed">
            Oclave is a premier development agency blending high-end SaaS aesthetics with 
            lightning-fast performance. We build websites that don't just look incredible—they convert.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 text-white font-semibold rounded-full overflow-hidden transition-transform hover:scale-105 shadow-lg shadow-emerald-500/20 active:scale-95">
              <span className="relative z-10">Deploy Your Vision</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-emerald-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            </button>
            <button className="px-8 py-4 bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-900 font-semibold rounded-full shadow-sm transition-all hover:border-neutral-300 active:scale-95">
              View Case Studies
            </button>
          </div>
        </motion.div>
      </div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none" />
    </section>
  );
}
