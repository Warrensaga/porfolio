import { motion } from 'motion/react';
import { waLink } from '../utils/whatsapp';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: 'easeOut',
      },
    },
  };

  const handleScrollToWork = () => {
    const workSection = document.querySelector('#work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 bg-black flex flex-col justify-center overflow-hidden" id="hero">
      <div className="max-w-7xl mx-auto w-full flex flex-col justify-between h-full min-h-[70vh]">
        
        {/* Main Content Area */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col space-y-6 md:space-y-8"
          id="hero-content"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="flex items-center" id="hero-eyebrow">
            <span className="font-mono text-xs md:text-sm text-accent tracking-widest font-semibold uppercase">
              [ NAIROBI WEB DESIGNER ]
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-black text-white leading-[0.95] tracking-tight text-[42px] sm:text-[60px] md:text-[82px]"
            id="hero-title"
          >
            Websites That<br />
            Get You Clients.
          </motion.h1>

          {/* Ticker strip */}
          <motion.div
            variants={itemVariants}
            className="w-screen relative -left-6 md:-left-20 overflow-hidden border-y border-border py-4 md:py-6 bg-surface/30 my-4"
            id="hero-ticker"
          >
            <div className="ticker-wrap w-full group">
              <div className="ticker flex">
                <div className="flex space-x-12 pr-12 font-mono text-xs md:text-sm text-muted group-hover:text-accent transition-colors duration-300 shrink-0 uppercase tracking-widest">
                  <span>· KLOCHE INTERIORS · INTERIOR DESIGN</span>
                  <span>· J. HERMÉS INTERIORS · LUXURY FURNITURE</span>
                  <span>· SUNSHINE TRADERS · SECURITY HARDWARE</span>
                  <span>· AND MORE</span>
                </div>
                <div className="flex space-x-12 pr-12 font-mono text-xs md:text-sm text-muted group-hover:text-accent transition-colors duration-300 shrink-0 uppercase tracking-widest">
                  <span>· KLOCHE INTERIORS · INTERIOR DESIGN</span>
                  <span>· J. HERMÉS INTERIORS · LUXURY FURNITURE</span>
                  <span>· SUNSHINE TRADERS · SECURITY HARDWARE</span>
                  <span>· AND MORE</span>
                </div>
                <div className="flex space-x-12 pr-12 font-mono text-xs md:text-sm text-muted group-hover:text-accent transition-colors duration-300 shrink-0 uppercase tracking-widest">
                  <span>· KLOCHE INTERIORS · INTERIOR DESIGN</span>
                  <span>· J. HERMÉS INTERIORS · LUXURY FURNITURE</span>
                  <span>· SUNSHINE TRADERS · SECURITY HARDWARE</span>
                  <span>· AND MORE</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="font-serif italic text-white/65 text-lg md:text-2xl max-w-2xl leading-relaxed"
            id="hero-sub"
          >
            "Custom-built for Nairobi businesses. Designed to convert visitors into WhatsApp enquiries from day one."
          </motion.p>

          {/* CTA Row */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4" id="hero-ctas">
            <a
              href={waLink("Hi Warren, I'd like a website for my business")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-white text-black font-display font-bold text-center py-4 px-8 tracking-wide transition-all duration-300 rounded-[2px]"
              id="hero-cta-whatsapp"
            >
              WhatsApp Warren →
            </a>
            <button
              onClick={handleScrollToWork}
              className="bg-transparent border border-white/20 hover:border-white hover:bg-white hover:text-black text-white font-display font-bold tracking-wide py-4 px-8 transition-all duration-300 rounded-[2px] cursor-pointer"
              id="hero-cta-scroll"
            >
              See My Work ↓
            </button>
          </motion.div>

          {/* Bottom Stats Row */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 max-w-3xl pt-12 md:pt-16 border-t border-border mt-10 md:mt-20 gap-8 md:gap-4"
            id="hero-stats"
          >
            <div className="flex flex-col py-1 border-l-2 border-accent pl-5 md:pl-6">
              <span className="font-display font-extrabold text-[#E8A020] text-3xl md:text-5xl tracking-tight leading-none">03+</span>
              <span className="font-mono text-[10px] md:text-xs text-muted uppercase mt-2 tracking-wider">Live Sites</span>
            </div>
            <div className="flex flex-col py-1 border-l-2 border-accent pl-5 md:pl-6">
              <span className="font-display font-extrabold text-[#E8A020] text-3xl md:text-5xl tracking-tight leading-none">3 Weeks</span>
              <span className="font-mono text-[10px] md:text-xs text-muted uppercase mt-2 tracking-wider">Avg Delivery</span>
            </div>
            <div className="flex flex-col py-1 border-l-2 border-accent pl-5 md:pl-6">
              <span className="font-display font-extrabold text-[#E8A020] text-3xl md:text-5xl tracking-tight leading-none">KES 25K</span>
              <span className="font-mono text-[10px] md:text-xs text-muted uppercase mt-2 tracking-wider">Starting From</span>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
