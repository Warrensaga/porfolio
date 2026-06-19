import { motion } from 'motion/react';
import { Code, Target, Zap } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Code className="w-6 h-6 text-accent" />,
      title: 'Custom Business Websites',
      body: 'React + Tailwind + Framer Motion. Mobile-first, deployed on Vercel. Designed to convert visitors into WhatsApp enquiries from day one.',
      tags: ['React', 'Tailwind', 'Framer Motion'],
    },
    {
      icon: <Target className="w-6 h-6 text-accent" />,
      title: 'Google Ranking Setup',
      body: 'Google Business Profile optimisation, Search Console submission, sitemap setup, on-page SEO — so your business shows up when customers search for you.',
      tags: ['GBP', 'Search Console', 'Local SEO'],
    },
    {
      icon: <Zap className="w-6 h-6 text-accent" />,
      title: 'WhatsApp Automations',
      body: 'Make.com workflows — automatic WhatsApp notification when someone submits an enquiry. Leads logged to Google Sheets automatically. Zero manual work.',
      tags: ['Make.com', 'WhatsApp', 'Google Sheets'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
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
    <section className="bg-surface py-24 px-6 border-y border-border" id="services">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="mb-16 md:mb-20 flex flex-col space-y-4">
          <span className="font-mono text-xs md:text-sm text-accent tracking-widest font-semibold uppercase">
            [ WHAT I BUILD ]
          </span>
          <h2 className="font-display font-bold text-white text-3xl md:text-5xl tracking-tight">
            How I Increase Sales
          </h2>
        </div>

        {/* Services Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          id="services-grid"
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="bg-black border border-border p-8 rounded-[2px] hover:border-accent transition-all duration-300 flex flex-col justify-between group h-full"
              id={`service-card-${idx}`}
            >
              <div className="flex flex-col space-y-6">
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-full border border-accent/20 flex items-center justify-center bg-accent/5 transform group-hover:-translate-y-1 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="font-display font-semibold text-white text-xl md:text-2xl leading-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-sm md:text-base text-muted leading-relaxed">
                  {service.body}
                </p>
              </div>

              {/* Tags panel at the bottom of card */}
              <div className="flex flex-wrap gap-2 pt-8 border-t border-border mt-8">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] md:text-xs text-accent/80 bg-accent/5 border border-accent/10 px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
