"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import DecryptedText from "../animated-texts/DecryptedText";
import RotatingText from "../animated-texts/RotatingText";
import ScrollDownIndicator from "../scroll-down-indicator";
import ShapeWaves from "../ShapeWaves";

export default function HeroSection() {
  const reducedMotion = useReducedMotion();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const screenMedia = window.matchMedia("(max-width: 767px)");
    const update = () => {
      setPrefersReducedMotion(motionMedia.matches);
      setIsSmallScreen(screenMedia.matches);
    };
    update();
    motionMedia.addEventListener("change", update);
    screenMedia.addEventListener("change", update);
    return () => {
      motionMedia.removeEventListener("change", update);
      screenMedia.removeEventListener("change", update);
    };
  }, []);

  const reduceMotion = Boolean(reducedMotion || prefersReducedMotion);

  return (
    <section className="relative w-full min-h-[calc(100dvh-5rem)] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ShapeWaves
          text="1729"
          fontFamily='Geist, "Geist Sans", system-ui, sans-serif'
          fontWeight={500}
          textSize={1}
          shapes="mixed"
          cellSize={isSmallScreen ? 12 : 10}
          dotSize={0.75}
          color="#232b47"
          hoverColor="#aaaaaa"
          backgroundColor="#1b1b1d"
          speed={reduceMotion ? 0 : isSmallScreen ? 0.7 : 1}
          scale={1}
          contrast={1}
          brightness={0.4}
          flow={0}
          direction={0}
          fade={0.25}
          interactive={!reduceMotion && !isSmallScreen}
          splashRadius={40}
          splashStrength={0.4}
          glow={reduceMotion ? 0.2 : isSmallScreen ? 0.25 : 0.35}
          intro={!reduceMotion}
          introDuration={2}
          paused={reduceMotion}
        />
      </div>

      {/* Foreground Content Layer */}
      <div className="relative z-10 w-full px-4 text-center pointer-events-none sm:px-16">
        <p className="mb-4 font-mono text-2xl sm:mb-5 sm:text-4xl lg:text-5xl">Hello, I&apos;m</p>
        <h1 className="pointer-events-auto inline-block max-w-full font-heading text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          {reduceMotion ? (
            <span className="text-foreground">Ranga Mudunkotuwa</span>
          ) : (
            <DecryptedText
              text="Ranga Mudunkotuwa"
              animateOn="inViewHover"
              effect="scramble"
              sequential
              revealDirection="start"
              speed={60}
              maxIterations={10}
              hoverRadius={100}
              scrambleColor="#888888"
              loop={false}
              loopDelay={2000}
              useOriginalCharsOnly={false}
              characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
              parentClassName="inline-block max-w-full"
              className="text-foreground"
              encryptedClassName="text-muted-foreground"
              clickMode="once"
            />
          )}
        </h1>

        <div className="mt-6 flex justify-center sm:mt-8">
          <div className="pointer-events-auto inline-flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 font-heading text-xl tracking-tight leading-[1.1] text-foreground sm:whitespace-nowrap sm:text-3xl lg:text-4xl">
            <span className="font-mono">I&apos;m a</span>
            {reduceMotion ? (
              <span className="inline-flex font-bold">Developer</span>
            ) : (
              <RotatingText
                texts={["Developer", "Teacher", "Student", "Guitarist"]}
                effect="drop"
                direction="up"
                className="inline-flex font-bold"
                highlight
                highlightColor="transparent"
                staggerFrom="last"
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                rotationInterval={2000}
                splitBy="characters"
                blur={0}
                auto
                loop
                pauseOnHover={false}
              />
            )}
          </div>
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-balance text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-base">
          Ranga Mudunkotuwa is a Full-Stack Software Engineer and G.C.E. O/L ICT Tutor based in Sri Lanka (Homagama / Habarakada).
        </p>
      </div>

      {/* Decorative Bottom Scroll Indicator */}
      <ScrollDownIndicator />
    </section>
  );
}