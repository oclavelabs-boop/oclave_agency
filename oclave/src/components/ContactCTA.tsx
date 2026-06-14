import { motion } from 'motion/react';
import { Mail, ArrowUpRight } from 'lucide-react';

export default function ContactCTA() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[2rem] p-10 md:p-20 bg-white border border-neutral-200 shadow-2xl overflow-hidden text-center flex flex-col items-center"
        >
          {/* Animated Background Mesh */}
          <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/10 via-transparent to-emerald-500/10 opacity-70" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />

          <div className="relative z-10 w-full max-w-xl flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-8 border border-emerald-100">
              <Mail className="w-8 h-8 text-emerald-600" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-neutral-900">
              Ready to Upgrade?
            </h2>
            <p className="text-neutral-600 mb-10 text-lg">
              Stop settling for mediocrity. Partner with Oclave to engineer a digital platform that obliterates the competition.
            </p>

            <a href="mailto:oclavelabs@gmail.com" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-3 px-8 py-4 w-full sm:w-auto bg-neutral-900 text-white font-bold rounded-full overflow-hidden shadow-lg hover:shadow-xl hover:bg-neutral-800 transition-all active:scale-95">
              <span>Initialize Contact</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <p className="mt-6 text-xs text-neutral-500 font-mono">
              SYSTEM_STATUS: ACCEPTING_NEW_CLIENTS
            </p>
            <p className="mt-2 text-sm text-neutral-600 font-medium">
              e-mail: oclavelabs@gmail.com
            </p>
          </div>
        </motion.div>
      </div>

      {/* Footer minimal */}
      <footer className="mt-20 border-t border-neutral-200 py-8 text-center">
        <p className="text-neutral-500 text-sm font-medium">
          © {new Date().getFullYear()} Oclave Agency. All rights reserved.
        </p>
      </footer>
    </section>
  );
}
