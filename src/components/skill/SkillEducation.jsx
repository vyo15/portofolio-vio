import { motion, useReducedMotion } from "framer-motion";
import SkillLeft from "./SkillLeft";
import SkillRight from "./SkillRight";

export default function SkillEducation() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skill-education" aria-label="Skill and Education" className="py-10 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-[760px] px-[18px] sm:px-6 lg:max-w-6xl lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 items-start gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12"
        >
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <SkillRight />
          </div>
          <div className="min-w-0 border-t border-slate-200 pt-7 lg:col-start-1 lg:row-start-1 lg:border-0 lg:pt-0">
            <SkillLeft />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
