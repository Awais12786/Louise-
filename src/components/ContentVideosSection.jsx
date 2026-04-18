import { motion } from "framer-motion";

// Content extracted from Louise's philosophy & methodology
const differentiators = [
  {
    icon: "water_drop", // Material symbol for 'Upstream'
    title: "Upstream Intervention",
    description: "Most consulting firms optimise systems. Most leadership services develop skills. Most mental health initiatives treat symptoms. We work upstream of all three.",
  },
  {
    icon: "psychology", // Material symbol for Psychoanalysis/Mental Health
    title: "System Outcomes",
    description: "Mental health at work is treated as a systemic outcome, not a standalone program. We create spaces for leaders to reorganise complexity before pressure turns into burnout.",
  },
  {
    icon: "memory", // Material symbol for AI/Tech
    title: "Conscious AI Integration",
    description: "Technology should reduce pressure, not amplify it. AI should support judgment, not replace it. For us, human thinking leads and artificial intelligence follows.",
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function DifferentiatorSection() {
  return (
    <section className="py-16 md:py-28 bg-primary relative overflow-hidden">
      {/* Subtle decorative background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-pink/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary-container/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Heading & Hook */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 lg:sticky lg:top-32"
          >
            <p className="font-script text-3xl md:text-4xl mb-4 text-accent-pink">
              Our Philosophy
            </p>
            <h2 className="text-5xl md:text-7xl font-oswald text-surface tracking-tighter leading-[1.05] uppercase mb-6">
              What Makes Us Different
            </h2>
            <p className="text-surface/70 text-base md:text-lg max-w-md leading-relaxed mb-8">
              Operating at the intersection of human judgment, economics, and strategic execution. We support leaders in navigating complexity without losing what makes leadership human.
            </p>
            
            {/* Stat/Highlight Box */}
            <div className="border-l-4 border-secondary-container pl-6 py-2">
              <p className="text-surface font-oswald text-2xl uppercase tracking-wide">
                Serious thinking for serious responsibility.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Staggered Concept Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8"
          >
            {differentiators.map((item, index) => {
              // Creating an asymmetrical layout for the cards
              const isLast = index === 2;
              
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`group bg-primary-container/20 border border-surface/5 backdrop-blur-sm p-8 md:p-10 rounded-3xl hover:bg-primary-container/40 transition-colors duration-500 ${
                    isLast ? "sm:col-span-2 sm:w-2/3 sm:mx-auto lg:w-full" : ""
                  }`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-secondary-container/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                    <span className="material-symbols-outlined text-4xl text-accent-pink">
                      {item.icon}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-oswald text-surface uppercase tracking-wide mb-4">
                    {item.title}
                  </h3>
                  
                  <p className="text-surface/70 leading-relaxed text-sm md:text-base">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}