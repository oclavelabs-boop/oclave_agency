import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 inset-x-0 h-20 bg-white/80 backdrop-blur-md border-b border-neutral-200 z-50 flex items-center"
    >
      <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <img src="/oclave-logo-1.png" alt="Oclave Logo" className="w-10 h-10 object-contain transition-transform group-hover:scale-105 duration-300" />
          <span className="text-xl font-display font-bold tracking-tight text-neutral-900 drop-shadow-sm">
            Oclave
          </span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
          <a href="#services" className="hover:text-emerald-600 transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-emerald-600 transition-colors">Work</a>
          <a href="#methodology" className="hover:text-emerald-600 transition-colors">Process</a>
        </div>

        {/* CTA */}
        <a href="#contact" className="px-5 py-2.5 rounded-full text-sm font-semibold bg-neutral-900 text-white hover:bg-emerald-500 transition-all shadow-md hover:shadow-emerald-500/25 active:scale-95">
          Start Project
        </a>
      </div>
    </motion.nav>
  );
}
