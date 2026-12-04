
"use client";

import { useReducedMotion } from "motion/react";
import { PERSONAL_EMAIL, PERSONAL_NUMBER, SOCIAL_LINKS } from "@/data/general";
import SocialIcon from "./social-icon";
import WhatsAppButton from "./WhatsAppButton";
import EmailButton from "./EmailButton";
import Aurora from "@/components/background/Aurora";

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative isolate w-full scroll-mt-20 overflow-hidden border-t border-white/8 bg-[#08090D]"
    >
      {/* Ambient Aurora Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[-1]"
      >
        <Aurora
          colorStops={["#2563EB", "#7C3AED", "#0EA5E9"]}
          amplitude={1.1}
          blend={0.45}
          speed={prefersReducedMotion ? 0 : 0.35}
          height={0.38}
          scale={1.2}
          glow={0.35}
          brightness={0.7}
          layers={2}
          opacity={0.45}
          mouseInteraction={false}
          paused={Boolean(prefersReducedMotion)}
        />
      </div>

      {/* Dark Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[-1] bg-linear-to-b from-[#08090D]/20 via-[#08090D]/65 to-[#08090D]"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-14 pt-20 sm:px-10 sm:pb-16 sm:pt-36">

        {/* Section Content */}
        <div className="flex max-w-2xl flex-col items-center text-center">
          <span className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-blue-400 sm:mb-6 sm:text-xs sm:tracking-[0.3em]">
            Get in touch
          </span>

          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-6xl">
            Let&apos;s connect<span className="text-blue-400">.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-400 sm:mt-6 sm:text-base">
            Whether you have an interesting project, an opportunity,
            or simply want to talk about technology, I&apos;d love to hear
            from you.
          </p>
        </div>

        {/* Social Links */}
        <div className="mt-10 grid w-full max-w-4xl grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {SOCIAL_LINKS.map((item) => (
            <SocialIcon key={item.label} {...item} />
          ))}
        </div>

        {/* Direct Contact */}
        <div className="mt-12 w-full max-w-2xl">
          <div className="mb-5 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Or reach me directly
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <WhatsAppButton
              phoneNumber={PERSONAL_NUMBER}
            />

            <EmailButton
              email={PERSONAL_EMAIL}
              subject="Hello!"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
