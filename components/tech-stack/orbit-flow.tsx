"use client";

import { useMemo } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import type { TechStackItem } from "@/data/general";
import OrbitCore from "./orbit-core";
import OrbitRing from "./orbit-ring";

interface OrbitFlowProps {
  items: TechStackItem[];
}

const STAGE_SIZE = 640;

const RING_LABELS: Record<TechStackItem["ring"], string> = {
  inner: "Core",
  middle: "Platform & Tools",
  outer: "Ecosystem",
};

export default function OrbitFlow({ items }: OrbitFlowProps) {
  const { innerItems, middleItems, outerItems } = useMemo(
    () => ({
      innerItems: items.filter((item) => item.ring === "inner"),
      middleItems: items.filter((item) => item.ring === "middle"),
      outerItems: items.filter((item) => item.ring === "outer"),
    }),
    [items]
  );

  const groups = [
    { key: "inner" as const, label: RING_LABELS.inner, items: innerItems },
    { key: "middle" as const, label: RING_LABELS.middle, items: middleItems },
    { key: "outer" as const, label: RING_LABELS.outer, items: outerItems },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="w-full">
      {/* Mobile fallback: readable list */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-4 sm:hidden"
      >
        {groups.map((group) => (
          <div
            key={group.key}
            className="rounded-xl border border-border bg-card/50 p-4"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {group.label}
              </span>
              <div className="h-px flex-1 bg-border/70" />
            </div>

            <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="flex min-w-0 items-center gap-2.5 rounded-lg border border-border/70 bg-background/70 px-3 py-2"
                >
                  <Image
                    src={item.iconUrl}
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    unoptimized
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                  <span className="truncate text-sm text-foreground">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Desktop/tablet: orbital visualization */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative hidden h-140 min-h-140 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-card/40 sm:flex md:h-185 md:min-h-185"
      >
        {/* Subtle Radial Ambient Depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(224,224,224,0.05)_0%,transparent_65%)]"
        />

        {/* Responsive Orbital Stage */}
        <div
          style={{ width: STAGE_SIZE, height: STAGE_SIZE }}
          className="relative flex shrink-0 scale-[0.72] items-center justify-center md:scale-100"
        >
          <OrbitCore />

          <OrbitRing
            items={innerItems}
            radius={115}
            duration={28}
            direction={1}
          />

          <OrbitRing
            items={middleItems}
            radius={205}
            duration={40}
            direction={-1}
          />

          <OrbitRing
            items={outerItems}
            radius={295}
            duration={54}
            direction={1}
          />
        </div>
      </motion.div>
    </div>
  );
}