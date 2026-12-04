"use client";

import { motion, type Variants } from "motion/react";
import RoleCardsDeck from "./hero/role-cards-deck";
import SectionHeader from "./section-header";
import { ABOUTE_ME_MAIN_TEXT, ABOUTE_ME_SUB_TEXT } from "@/data/general";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function AboutMeSection() {
  return (
    <section
      id="about"
      className="w-full scroll-mt-20 border-t border-border px-4 py-16 sm:px-8 sm:py-24 lg:px-16"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="flex flex-col gap-10 sm:gap-16"
      >
        <SectionHeader title={"About Me"} />

        {/* Main Bio + Focus Grid */}
        <div className="flex flex-col items-center justify-center gap-10 sm:gap-12">
          {/* Top Section: Narrative Bio */}
          <motion.div
            variants={itemVariants}
            className="flex w-full flex-col items-center gap-8"
          >
            <div className="w-full space-y-4 px-0 text-base leading-relaxed text-muted-foreground sm:px-6 lg:px-10">
              <p className="text-left text-base font-medium text-foreground sm:text-lg sm:text-justify">
                {ABOUTE_ME_MAIN_TEXT}
              </p>
            </div>
          </motion.div>

          {/* Bottom Section: Role Bento Cards */}
          <motion.div
            variants={containerVariants}
            className="flex w-full items-center justify-center"
          >
            <motion.div
              variants={itemVariants}
              className="flex w-full items-center justify-center"
            >
              <RoleCardsDeck />
            </motion.div>
          </motion.div>
        </div>
        <div className="w-full space-y-4 px-0 text-base leading-relaxed text-muted-foreground sm:px-6 lg:px-10">
          <p className="text-left text-base font-medium text-foreground sm:text-lg sm:text-justify">
            {ABOUTE_ME_SUB_TEXT}
          </p>
        </div>
      </motion.div>
    </section>
  );
}