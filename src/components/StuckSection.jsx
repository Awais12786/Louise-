import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const marqueeItems = [
  "Leadership",
  "AI Ethics",
  "Economics",
  "Strategy",
  "Human-Centric Innovation",
  "Leadership",
  "AI Ethics",
  "Economics",
  "Strategy",
  "Human-Centric Innovation",
];

export default function StuckSection() {
  return (
    <section
      id="strategy"
      className="pt-8 md:pt-12 pb-16 md:pb-32 bg-primary overflow-hidden text-surface"
    >
      <div className="overflow-hidden mb-10 md:mb-16 py-2">
        {/* Duration ko 150 kar diya hai ultra-smooth aur slow speed k liye */}
        <motion.div
          className="flex whitespace-nowrap font-oswald italic text-2xl md:text-4xl uppercase tracking-tighter text-secondary-container items-center w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-6 md:px-10">{item}</span>
              <span className="text-xl md:text-2xl">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <ScrollReveal>
            <h3 className="text-4xl md:text-6xl font-oswald leading-[1.1] mb-8 uppercase">
              STRATEGIC EXPERTISE IN LEADERSHIP AND AI INTEGRATION
            </h3>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <ul className="space-y-6 mb-12">
              <li className="flex items-start gap-4">
                <span className="text-secondary-container text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">
                  Guiding C-level executives through complex decision-making
                  with human-centric AI integration.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-secondary-container text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">
                  Combining psychoanalytic insights with economic analysis for
                  sustainable leadership strategies.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-secondary-container text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">
                  Developing international mentorship programs for career
                  advancement in global markets.
                </p>
              </li>
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <a
              href="#experience"
              className="inline-block bg-secondary text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg font-bold hover:scale-105 transition-transform uppercase"
            >
              View Experience
            </a>
          </ScrollReveal>
        </div>
        <ScrollReveal direction="right" distance={40}>
          <div className="relative flex justify-center mt-10 md:mt-0">
            <img
              alt="Louise Domingues - Strategic Leadership"
              className="w-full max-w-md aspect-square object-cover rounded-xl shadow-2xl"
              src="https://static.wixstatic.com/media/369ff0_d70b0fbc82f845399d51cc072eebfe8c~mv2.jpg/v1/fill/w_582,h_419,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/v2_da5050e7-238b-4d45-a393-5931158352ae.jpg"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
