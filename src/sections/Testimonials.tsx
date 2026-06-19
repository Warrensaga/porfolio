import { motion } from 'motion/react';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      quote: "Warren built our site in under 3 weeks. The design matched our brand perfectly — we started getting enquiries through WhatsApp from the first week.",
      name: "Kloche Interiors",
      location: "Karuna Road, Nairobi",
    },
    {
      id: 2,
      quote: "The gold palette he chose was extracted directly from our logo. The site feels like us — premium, European, confident.",
      name: "J. Hermés Interiors",
      location: "Police Station Road, Nairobi",
    },
    {
      id: 3,
      quote: "Our product catalogue is clean and easy to browse. Customers find exactly what they need and contact us on WhatsApp. Simple and effective.",
      name: "Sunshine Traders",
      location: "Nairobi",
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
    <section className="bg-surface py-24 px-6 border-b border-border" id="testimonials">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-20 flex flex-col space-y-4">
          <span className="font-mono text-xs md:text-sm text-accent tracking-widest font-semibold uppercase">
            [ TESTIMONIALS ]
          </span>
          <h2 className="font-display font-bold text-white text-3xl md:text-5xl tracking-tight">
            What Clients Say
          </h2>
        </div>

        {/* Testimonials Cards Slider/Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-x-visible pb-8 md:pb-0 gap-6 snap-x snap-mandatory scroll-smooth"
          id="testimonials-container"
        >
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              variants={cardVariants}
              className="bg-black border-t-2 border-accent p-8 md:p-10 flex flex-col justify-between min-w-[85vw] sm:min-w-[400px] md:min-w-0 snap-center rounded-b-[2px] shadow-lg flex-1"
              id={`testimonial-card-${review.id}`}
            >
              <div className="flex flex-col">
                {/* Large Decorative Quote */}
                <span className="font-serif italic text-accent text-7xl md:text-8xl leading-none select-none h-10 -mt-2">
                  “
                </span>
                {/* Quote details */}
                <p className="font-serif italic text-white/85 text-base md:text-[17px] leading-relaxed mt-4">
                  {review.quote}
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-6 border-t border-border flex flex-col space-y-1">
                <span className="font-display font-semibold text-white text-base">
                  {review.name}
                </span>
                <span className="font-mono text-[11px] md:text-xs text-accent uppercase tracking-wider">
                  {review.location}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile slide indicator visual helper */}
        <div className="flex justify-center space-x-2 mt-6 md:hidden">
          <div className="w-8 h-[2px] bg-accent" />
          <div className="w-2 h-[2px] bg-border" />
          <div className="w-2 h-[2px] bg-border" />
        </div>

      </div>
    </section>
  );
}
