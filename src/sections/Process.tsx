import { motion } from 'motion/react';

export default function Process() {
  const steps = [
    {
      num: '01',
      name: 'Discovery',
      desc: 'We talk on WhatsApp or meet in person. I learn your business, your customers, and what the site needs to do.',
    },
    {
      num: '02',
      name: 'Design',
      desc: 'I define your colour palette, typography, and layout. Every choice is intentional — nothing generic.',
    },
    {
      num: '03',
      name: 'Build',
      desc: 'File by file, your site comes to life. React-powered, mobile-first, and incredibly fast loading.',
    },
    {
      num: '04',
      name: 'Launch',
      desc: 'Live on your domain. Google Search Console submitted. Google Business Profile updated. Ready to rank.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="bg-black py-24 px-6 relative overflow-hidden" id="process">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="mb-20 flex flex-col space-y-4">
          <span className="font-mono text-xs md:text-sm text-accent tracking-widest font-semibold uppercase">
            [ PROCESS ]
          </span>
          <h2 className="font-display font-bold text-white text-3xl md:text-5xl tracking-tight">
            How It Works
          </h2>
        </div>

        {/* Timeline container */}
        <div className="relative pt-6" id="process-timeline-container">
          
          {/* Connecting Line - Desktop Only */}
          <div className="hidden md:block absolute top-[110px] left-8 right-8 h-[1px] bg-border z-0">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="h-full bg-accent"
              id="desktop-timeline-progress"
            />
          </div>

          {/* Connecting Line - Mobile Only */}
          <div className="md:hidden absolute top-12 bottom-12 left-6 w-[1px] bg-border z-0">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="w-full bg-accent"
              id="mobile-timeline-progress"
            />
          </div>

          {/* Steps list */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10"
            id="process-steps-list"
          >
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                variants={stepVariants}
                className="flex flex-col relative pl-12 md:pl-0"
                id={`process-step-${idx}`}
              >
                
                {/* Dot Marker on Timeline */}
                <div className="absolute left-4 md:left-6 top-10 -translate-x-[7px] md:translate-x-0 w-3 h-3 rounded-full bg-black border-2 border-accent z-20 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-accent" />
                </div>

                {/* Number heading */}
                <div className="relative h-16 flex items-end mb-4">
                  <span className="font-display font-black text-6xl md:text-7xl text-accent opacity-15 leading-none select-none">
                    {step.num}
                  </span>
                </div>

                {/* Step contents */}
                <div className="flex flex-col space-y-2 mt-2">
                  <h3 className="font-display font-semibold text-white text-lg tracking-wide uppercase">
                    {step.name}
                  </h3>
                  <p className="font-sans text-muted text-xs md:text-sm leading-relaxed max-w-xs">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
