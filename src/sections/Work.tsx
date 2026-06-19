import { motion } from 'motion/react';
import { projects } from '../data/projects';

export default function Work() {
  return (
    <section className="bg-black py-24 px-6 border-t border-border" id="work">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 flex flex-col space-y-4">
          <span className="font-mono text-xs md:text-sm text-accent tracking-widest font-semibold uppercase">
            [ SELECTED WORK ]
          </span>
          <h2 className="font-display font-bold text-white text-3xl md:text-5xl tracking-tight">
            Sites I've Built
          </h2>
        </div>

        {/* Project Alternating Cards */}
        <div className="flex flex-col space-y-24 md:space-y-36">
          {projects.map((project, index) => {
            const isReversed = project.align === 'right';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.15 }}
                viewport={{ once: true }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
                id={`project-card-${project.id}`}
              >
                {/* 1. Image Panel (60%) */}
                <div
                  className={`lg:col-span-7 overflow-hidden bg-surface border border-border rounded-[2px] relative cursor-pointer ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                  id={`project-image-container-${project.id}`}
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full relative overflow-hidden aspect-[16/9]"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transform scale-100 group-hover:scale-[1.02] group-hover:brightness-[1.05] transition-all duration-500 ease-out"
                    />
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                  </a>
                </div>

                {/* 2. Info Panel (40%) */}
                <div
                  className={`lg:col-span-5 relative pl-6 flex flex-col space-y-4 md:space-y-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                  id={`project-info-${project.id}`}
                >
                  {/* Sliding thin amber left border on card hover */}
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-border group-hover:bg-accent transition-colors duration-500" />
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-accent transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

                  {/* Category */}
                  <span className="font-mono text-xs text-accent tracking-widest font-semibold uppercase">
                    {project.category}
                  </span>

                  {/* Name */}
                  <h3 className="font-display font-medium text-white text-2xl md:text-3.5xl tracking-tight leading-none">
                    {project.name}
                  </h3>

                  {/* Description */}
                  <p className="font-serif italic text-white/70 text-base md:text-[18px] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-2 pt-2" id={`project-tags-${project.id}`}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] md:text-xs text-muted bg-surface border border-border px-2.5 py-1 rounded-[1px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA link */}
                  <div className="pt-4">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-accent hover:text-white font-display font-bold text-sm tracking-wide transition-colors duration-300"
                    >
                      <span>View Live Site</span>
                      <span className="transform inline-block ml-1 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
