import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { waLink } from '../utils/whatsapp';

export default function Pricing() {
  const packages = [
    {
      name: 'Starter',
      price: 'KES 25,000',
      desc: 'Perfect for small local services looking for an elegant dynamic online presence.',
      features: [
        '5-page custom website',
        'Mobile responsive setup',
        'WhatsApp CTA integration',
        'Vercel deployment setup',
        '1 round of revision',
      ],
      highlighted: false,
      ctaMsg: "Hi Warren, I'm interested in the Starter package for my business.",
    },
    {
      name: 'Standard',
      price: 'KES 35,000',
      desc: 'Bespoke design + essential SEO setup to capture Google search traffic.',
      badge: 'MOST POPULAR',
      features: [
        'Everything in Starter',
        'Google Business Profile setup & optimization',
        'Google Search Console setup + sitemap submission',
        'Full page-by-page Local SEO optimization',
        '2 rounds of revisions',
        '2 weeks post-launch support',
      ],
      highlighted: true,
      ctaMsg: "Hi Warren, I'm interested in the Standard package for my business.",
    },
    {
      name: 'Premium',
      price: 'KES 50,000',
      desc: 'Complete high-volume customer pipeline with custom WhatsApp auto-leads.',
      features: [
        'Everything in Standard',
        'Make.com lead capture automation',
        'Direct leads logged to Google Sheets',
        'Dynamic Blog / News updates section',
        '1 month post-launch priority support',
      ],
      highlighted: false,
      ctaMsg: "Hi Warren, I'm interested in the Premium package for my business.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.94 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="bg-black py-24 px-6 border-b border-border" id="pricing">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-20 flex flex-col items-center text-center space-y-4">
          <span className="font-mono text-xs md:text-sm text-accent tracking-widest font-semibold uppercase">
            [ PRICING ]
          </span>
          <h2 className="font-display font-bold text-white text-3xl md:text-5xl tracking-tight">
            Simple Pricing
          </h2>
          <p className="font-serif italic text-muted text-lg md:text-xl max-w-md">
            "One price. One great website. No monthly fees."
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
          id="pricing-grid"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.name}
              variants={cardVariants}
              className={`relative bg-surface rounded-[2px] flex flex-col justify-between p-8 md:p-10 transition-all duration-300 h-full ${
                pkg.highlighted
                  ? 'border-2 border-accent shadow-2xl md:-translate-y-2'
                  : 'border border-border hover:border-accent/40'
              }`}
              id={`pricing-card-${pkg.name.toLowerCase()}`}
            >
              <div>
                {/* Popularity Badge */}
                {pkg.badge && (
                  <div className="absolute -top-3.5 right-6 bg-accent text-black font-mono font-bold text-[10px] tracking-wider px-3 py-1 rounded-[1px] shadow-md">
                    {pkg.badge}
                  </div>
                )}

                {/* Header info */}
                <div className="flex flex-col space-y-2 mb-6">
                  <span className="font-display font-semibold text-white/50 text-base uppercase tracking-wider">
                    {pkg.name}
                  </span>
                  <div className="flex items-baseline space-x-1">
                    <span className="font-display font-black text-white text-3xl md:text-4.5xl tracking-tight">
                      {pkg.price}
                    </span>
                  </div>
                  <p className="font-sans text-xs md:text-sm text-muted mt-2 leading-relaxed">
                    {pkg.desc}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="border-t border-border/80 pt-6 mt-6">
                  <ul className="flex flex-col space-y-4" id={`pricing-features-${pkg.name.toLowerCase()}`}>
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3 text-sm text-white/90">
                        <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span className="font-sans leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-8 border-t border-border/50">
                <a
                  href={waLink(pkg.ctaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full block text-center font-display font-medium text-sm py-4 tracking-wide transition-all duration-300 rounded-[2px] ${
                    pkg.highlighted
                      ? 'bg-accent text-black hover:bg-white hover:text-black font-bold'
                      : 'bg-transparent border border-white/20 text-white hover:border-accent hover:text-accent'
                  }`}
                  id={`pricing-btn-${pkg.name.toLowerCase()}`}
                >
                  Get Started →
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
