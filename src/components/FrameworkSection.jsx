import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const marqueeItems = [
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
];

export default function FrameworkSection() {
  return (
    // Yahan pt-8 md:pt-12 kar diya gaya hai top padding kam karne k liye
    <section
      id="experience"
      className="pt-8 md:pt-12 pb-16 md:pb-32 bg-surface"
    >
      <div className="py-4 mb-12 md:mb-20 overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap font-oswald text-2xl md:text-4xl uppercase text-primary items-center w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-8">{item}</span>
              <span className="text-xl md:text-3xl opacity-50">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-16 md:gap-24 lg:gap-32 relative">
          {/* Card 1 - Smart Fit */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Smart Fit"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://static.wixstatic.com/media/369ff0_ea19abb363c94e8dba940fd6173130bf~mv2.jpg/v1/fill/w_412,h_545,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/369ff0_ea19abb363c94e8dba940fd6173130bf~mv2.jpg"
                  />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    01
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2020 - Present
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  BRIA
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  CEO & Founder
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Leading BRIA's mission to integrate human thinking with AI,
                  driving sustainable leadership strategies and economic
                  innovation.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2 - Jazz Side */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Jazz Side"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://static.wixstatic.com/media/369ff0_4b171f5e1d464c06a322b0dd8c535d4a~mv2.jpeg/v1/fill/w_623,h_415,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC01775_ED.jpeg"
                  />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    02
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2018 - 2020
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  RHF Talents
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Executive Director
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Directed talent acquisition and development programs, focusing
                  on leadership training and international career pathways.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3 - Thoughtworks */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Thoughtworks"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://static.wixstatic.com/media/369ff0_6bfe75997e9d454ea6b961946eaa3023~mv2.jpg/v1/fill/w_631,h_442,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/v2_626b059d-b636-4b9c-8090-741c25cb46cc.jpg"
                  />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    03
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2015 - 2018
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  Houses of the Oireachtas
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Policy Advisor
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Advised on economic policy and leadership development,
                  contributing to sustainable governance and human-centric
                  decision-making.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 4 - Neoway */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Neoway"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://static.wixstatic.com/media/369ff0_d70b0fbc82f845399d51cc072eebfe8c~mv2.jpg/v1/fill/w_582,h_419,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/v2_da5050e7-238b-4d45-a393-5931158352ae.jpg"
                  />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    04
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2012 - 2015
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  TikTok
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Strategy Consultant
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Developed content strategies and user engagement models,
                  emphasizing ethical AI integration and human creativity in
                  digital platforms.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 5 - Iguatemi S.A. */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Iguatemi S.A."
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="/beatriz-corporate.png"
                  />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    05
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2008 - 2012
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  Trinity College Dublin
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  PhD in Economics & Neuroscience
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Research in human decision-making, psychoanalysis, and
                  economic behavior, laying foundation for AI-human integration
                  philosophy.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
