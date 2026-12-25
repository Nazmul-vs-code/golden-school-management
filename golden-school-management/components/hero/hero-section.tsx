"use client";

import { Button } from "@heroui/react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

const headline = "A smarter foundation for every school day.";
const headlineLines = ["A smarter", "foundation for every school day."] as const;

const highlights = [
  "A clear, consistent interface",
  "A scalable role-ready architecture",
] as const;

async function playBrushSound() {
  const AudioContextConstructor =
    window.AudioContext ??
    (
      window as Window & {
        webkitAudioContext?: typeof AudioContext;
      }
    ).webkitAudioContext;

  if (!AudioContextConstructor) {
    return false;
  }

  const audioContext = new AudioContextConstructor();
  let resumed = false;

  try {
    await Promise.race([
      audioContext.resume(),
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, 250);
      }),
    ]);
    resumed = audioContext.state === "running";
  } catch {
    resumed = false;
  }

  if (!resumed) {
    void audioContext.close();
    return false;
  }

  const duration = 1.35;
  const frameCount = Math.floor(audioContext.sampleRate * duration);
  const noiseBuffer = audioContext.createBuffer(
    1,
    frameCount,
    audioContext.sampleRate,
  );
  const noise = noiseBuffer.getChannelData(0);

  for (let frame = 0; frame < frameCount; frame += 1) {
    const envelope = Math.sin((Math.PI * frame) / frameCount);
    noise[frame] = (Math.random() * 2 - 1) * envelope;
  }

  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();

  source.buffer = noiseBuffer;
  filter.type = "bandpass";
  filter.frequency.value = 1120;
  filter.Q.value = 0.58;
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.16,
    audioContext.currentTime + 0.12,
  );
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    audioContext.currentTime + duration,
  );

  source.connect(filter);
  filter.connect(gain);
  gain.connect(audioContext.destination);
  source.addEventListener("ended", () => {
    void audioContext.close();
  });
  source.start();
  return true;
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  useEffect(() => {
    let soundStarted = false;
    let fallbackAttached = false;

    const removeFallbackListeners = () => {
      window.removeEventListener("pointerdown", playSoundFromInteraction);
      window.removeEventListener("keydown", playSoundFromInteraction);
      fallbackAttached = false;
    };

    const attachFallbackListeners = () => {
      if (fallbackAttached || soundStarted) {
        return;
      }

      fallbackAttached = true;
      window.addEventListener("pointerdown", playSoundFromInteraction, {
        once: true,
      });
      window.addEventListener("keydown", playSoundFromInteraction, {
        once: true,
      });
    };

    const attemptBrushSound = (allowFallback: boolean) => {
      if (soundStarted) {
        return;
      }

      void playBrushSound()
        .then((played) => {
          soundStarted = played;
          if (played) {
            removeFallbackListeners();
          } else if (allowFallback) {
            attachFallbackListeners();
          }
        })
        .catch((error: unknown) => {
          console.warn("Brush sound could not autoplay.", error);
          if (allowFallback) {
            attachFallbackListeners();
          }
        });
    };

    function playSoundFromInteraction() {
      removeFallbackListeners();
      attemptBrushSound(false);
    }

    const startBrushAnimation = () => {
      setIsPageLoaded(true);

      if (!shouldReduceMotion) {
        attemptBrushSound(true);
      }
    };

    if (document.readyState === "complete") {
      startBrushAnimation();
      return;
    }

    window.addEventListener("load", startBrushAnimation, { once: true });
    return () => {
      window.removeEventListener("load", startBrushAnimation);
      removeFallbackListeners();
    };
  }, [shouldReduceMotion]);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="flex min-h-[calc(100vh-5rem)] items-center py-16 sm:py-20"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-primary"
          >
            Golden School Management
          </motion.p>
          <div className="relative -mx-3 px-3 py-5 sm:-mx-5 sm:px-5">
            <svg
              aria-hidden="true"
              viewBox="0 0 760 390"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 size-full overflow-visible"
            >
              <defs>
                <clipPath id="hero-brush-reveal" clipPathUnits="userSpaceOnUse">
                  <motion.rect
                    x="0"
                    y="0"
                    height="390"
                    initial={{ width: 0 }}
                    animate={{
                      width:
                        isPageLoaded || shouldReduceMotion ? 760 : 0,
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 1.35,
                            delay: 0.16,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                  />
                </clipPath>
                <linearGradient
                  id="hero-brush-gradient"
                  x1="45"
                  y1="55"
                  x2="716"
                  y2="326"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stopColor="#fb923c" />
                  <stop offset="0.24" stopColor="#ff6b35" />
                  <stop offset="0.52" stopColor="#f97316" />
                  <stop offset="0.76" stopColor="#ff8a3d" />
                  <stop offset="1" stopColor="#ea580c" />
                </linearGradient>
                <filter id="hero-brush-texture">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.018 0.14"
                    numOctaves="2"
                    seed="9"
                    result="noise"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale="11"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
              </defs>

              <g
                clipPath="url(#hero-brush-reveal)"
                filter="url(#hero-brush-texture)"
              >
                <path
                  d="M35 86 C137 48 264 75 371 58 C490 39 640 58 724 84 C702 125 712 154 697 184 C585 161 465 186 348 169 C227 151 134 174 52 144 C69 119 48 105 35 86 Z"
                  fill="url(#hero-brush-gradient)"
                  opacity="0.9"
                />
                <path
                  d="M63 181 C175 150 295 177 410 160 C518 144 625 167 706 192 C686 225 696 252 674 280 C569 260 451 282 340 267 C231 252 130 276 55 245 C76 219 61 205 63 181 Z"
                  fill="url(#hero-brush-gradient)"
                  opacity="0.78"
                />
                <path
                  d="M94 274 C196 243 299 270 405 252 C517 233 618 262 698 287 C671 316 684 340 658 359 C549 337 451 365 337 344 C235 325 158 349 82 321 C101 301 88 292 94 274 Z"
                  fill="url(#hero-brush-gradient)"
                  opacity="0.66"
                />
              </g>

              <path
                d="M62 195 C129 158 185 226 257 190 C324 156 382 227 454 190 C522 155 584 218 700 174"
                fill="none"
                stroke="#c2410c"
                strokeWidth="11"
                strokeLinecap="round"
                opacity="0.56"
              />
              <path
                d="M78 205 C142 174 194 231 264 202 C330 174 389 235 457 202 C529 168 589 225 687 190"
                fill="none"
                stroke="#fff7ed"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>

            <h1
              id="hero-title"
              aria-label={headline}
              className="relative z-10 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-black sm:text-5xl lg:text-6xl"
            >
              {headlineLines.map((line, lineIndex) => (
                <span key={line} className="block">
                  {line.split(" ").map((word, wordIndex) => {
                    const wordPosition =
                      headlineLines
                        .slice(0, lineIndex)
                        .reduce(
                          (count, previousLine) =>
                            count + previousLine.split(" ").length,
                          0,
                        ) + wordIndex;

                    return (
                      <motion.span
                        key={`${word}-${wordPosition}`}
                        aria-hidden="true"
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 28, rotateX: 55 }
                        }
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        transition={{
                          duration: 0.55,
                          delay: 0.12 + wordPosition * 0.055,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="mr-[0.24em] inline-block"
                        style={{ transformOrigin: "bottom center" }}
                      >
                        {word}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h1>
          </div>
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="mt-4 origin-left text-5xl font-bold leading-none tracking-[0.12em] text-primary sm:text-6xl"
          >
            _________
          </motion.div>
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-6 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg"
          >
            A professional school management platform designed for clear
            workflows, connected teams, and confident decisions.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.62 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button type="button" size="lg" className="bg-black text-white">
              Explore platform
            </Button>
            <Button
              type="button"
              size="lg"
              variant="outline"
              className="border-black text-black"
            >
              Learn more
            </Button>
          </motion.div>
        </motion.div>

        <motion.aside
          id="overview"
          aria-labelledby="overview-title"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.34 }}
          className="border-l-2 border-primary bg-surface px-6 py-8 sm:px-8"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Built for growth
          </p>
          <h2
            id="overview-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-text-primary"
          >
            One clear system foundation.
          </h2>
          <ul className="mt-6 space-y-4">
            {highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm leading-6 text-text-secondary"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-primary"
                />
                {highlight}
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}
