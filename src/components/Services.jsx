import ScrollReveal from "./ScrollReveal";

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-32 bg-surface">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        <ScrollReveal direction="left" distance={40}>
          <div className="relative">
            <img
              alt="Louise Domingues - Services Portfolio"
              className="w-full h-auto object-cover rounded-2xl shadow-xl"
              src="https://static.wixstatic.com/media/369ff0_eacd82813a5546dc9f352df7fdb4de1f~mv2.jpg/v1/fill/w_722,h_452,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/v2_13e0c632-1620-4d39-9352-edb135cecdd6.jpg"
            />
          </div>
        </ScrollReveal>
        <div>
          <ScrollReveal>
            <h2 className="text-5xl md:text-8xl font-oswald text-primary mb-12 md:mb-16 tracking-tighter uppercase text-center lg:text-left">
              SERVICES
            </h2>
          </ScrollReveal>
          <div className="space-y-0">
            <ScrollReveal delay={0.1}>
              <a
                href="#contact"
                className="block w-full group py-6 md:py-12 border-t border-primary/10 flex justify-between items-center cursor-pointer"
              >
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">
                    From Idea to Execution Lab
                  </h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                    Transforming innovative concepts into scalable business
                    solutions through strategic planning and execution.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">
                  arrow_forward
                </span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <a
                href="#contact"
                className="block w-full group py-6 md:py-12 border-t border-primary/10 flex justify-between items-center cursor-pointer"
              >
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">
                    Strategic Leadership Consulting
                  </h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                    Guiding C-level executives in navigating complex decisions,
                    integrating AI ethically, and fostering human-centric
                    leadership.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">
                  arrow_forward
                </span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <a
                href="#contact"
                className="block w-full group py-6 md:py-12 border-t border-b border-primary/10 flex justify-between items-center cursor-pointer"
              >
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">
                    International Career Mentorship
                  </h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                    Empowering professionals in global career transitions,
                    leadership development, and cross-cultural business
                    strategies.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">
                  arrow_forward
                </span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
