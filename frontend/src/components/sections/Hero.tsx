"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Fragment, useEffect, useRef, useState } from "react";
import { HERO_WORDS, PROFILE } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { usePageTransition } from "@/components/providers/Transition";
import { scrollToId, useLenis } from "@/components/providers/SmoothScroll";
import SplitText from "@/components/ui/SplitText";
import Icon from "@/components/ui/Icon";
import { SOCIAL_BG, SocialMark } from "@/components/ui/Logo";

const EASE = [0.22, 1, 0.36, 1] as const;
const [FIRST, ...REST] = PROFILE.name.split(" ");

/** A loose, hand-drawn ink loop that circles one phrase. It overshoots where it closes, like a pen mark. */
function InkLoop({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute -inset-x-[.4em] -inset-y-[.28em] h-[calc(100%+.56em)] w-[calc(100%+.8em)] overflow-visible text-wine">
      <motion.path
        d="M30 9 C 70 1, 165 2, 192 22 C 206 36, 170 55, 100 56 C 40 57, 4 47, 7 30 C 9 16, 40 6, 82 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={false}
        animate={on ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        transition={on ? { pathLength: { duration: 0.7, ease: EASE, delay: 0.15 }, opacity: { duration: 0.1 } } : { duration: 0.3 }}
      />
    </svg>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { ready } = usePageTransition();
  const lenis = useLenis();
  const [word, setWord] = useState(-1);

  // Once the page is in, the ink loop moves from one phrase to the next.
  useEffect(() => {
    if (!ready) return;
    const start = setTimeout(() => setWord(0), 1300);
    const t = setInterval(() => setWord((w) => (w + 1) % HERO_WORDS.length), 2600);
    return () => {
      clearTimeout(start);
      clearInterval(t);
    };
  }, [ready]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.fromTo("[data-photo]", { scale: 1.18 }, { scale: 1, yPercent: 8, ease: "none", scrollTrigger: st });
        // The note drifts down and away from the photo as you scroll, never up over the face.
        gsap.to("[data-note]", { y: 70, x: -24, rotate: -9, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const show = (delay: number) => ({ initial: { opacity: 0, y: 18 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.9, delay, ease: EASE } });

  return (
    <section ref={root} id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* soft blush and sage washes */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full bg-blush/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-60 bottom-0 h-[30rem] w-[30rem] rounded-full bg-sage-soft/60 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-28 px-5 pb-20 sm:px-8 md:grid-cols-[1.3fr_.7fr] md:gap-8 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.1fr_.9fr]">
        {/* Words */}
        <div data-copy className="order-2 md:order-1">
          <motion.p {...show(0)} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-bold uppercase tracking-[.18em] text-ink/80 sm:text-[13px]">
            <span>{PROFILE.role}</span>
            <span className="hidden text-gold lg:inline" aria-hidden="true">·</span>
            {/* A live location pin: it bobs while a signal ring pulses underneath */}
            <span className="flex items-center gap-2">
              <span className="relative grid h-5 w-5 place-items-center" aria-hidden="true">
                <span className="absolute bottom-0 h-1.5 w-3 rounded-[50%] bg-wine/30" />
                <span className="absolute bottom-[-2px] h-3 w-5 animate-ping rounded-[50%] border border-wine/60" />
                <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} className="relative -mt-1 text-wine">
                  <Icon name="pin" size={15} strokeWidth={2.2} />
                </motion.span>
              </span>
              {PROFILE.location}
            </span>
          </motion.p>

          {/* The name, set large like a magazine masthead */}
          <h1 aria-label={PROFILE.name} className="mt-5 font-serif text-[clamp(3.4rem,min(7.4vw,11svh),6.6rem)] font-normal leading-[.9] tracking-[-.035em] text-ink">
            <SplitText text={FIRST} by="char" play={ready} stagger={0.045} className="block" />
            <SplitText text={REST.join(" ")} by="char" play={ready} delay={0.25} stagger={0.045} className="block pl-[.9em]" />
          </h1>

          {/* What I do, as one sentence. A pen loop circles each part in turn. */}
          <motion.p {...show(0.55)} className="mt-7 max-w-[30ch] font-serif text-[clamp(1.3rem,2.1vw,1.75rem)] leading-[1.6] text-ink">
            I{" "}
            {HERO_WORDS.map((w, i) => (
              <Fragment key={w}>
                <span className="relative inline-block whitespace-nowrap">
                  {w}
                  <InkLoop on={i === word} />
                </span>
                {i < HERO_WORDS.length - 2 ? ", " : i === HERO_WORDS.length - 2 ? " and " : "."}
              </Fragment>
            ))}
          </motion.p>

          <motion.p {...show(0.85)} className="mt-5 max-w-[46ch] text-[16px] font-medium leading-relaxed text-ink/80 sm:text-[17px]">
            Computer Science student at Accra Technical University. I build full-stack web apps and n8n AI workflows, and I create student-life and tech content for my own channel and for brands.
          </motion.p>

          <motion.div {...show(1)} className="mt-8 flex flex-wrap items-center gap-3">
            <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} type="button" onClick={() => scrollToId(lenis, "work")} className="group inline-flex items-center gap-3 rounded-full bg-wine px-7 py-3.5 font-semibold text-paper shadow-[0_10px_30px_-12px_rgba(123,45,67,.6)] transition-colors hover:bg-ink">
              Browse my work
              <Icon name="arrow" size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
            <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} href={PROFILE.cv} download className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-[#fffdf8] px-6 py-3.5 font-semibold text-ink transition-colors hover:border-wine hover:text-wine">
              <Icon name="download" size={17} /> Download CV
            </motion.a>
          </motion.div>

          {/* Social links: just the icons */}
          <motion.div {...show(1.15)} className="mt-6 flex items-center gap-3">
            {PROFILE.socials.map((s) => (
              <motion.a
                key={s.label}
                whileHover={{ y: -4, rotate: -8, scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${s.label}: ${s.handle}`}
                title={s.label}
                className={`grid h-12 w-12 place-items-center rounded-full ${SOCIAL_BG[s.icon]} shadow-[0_10px_22px_-10px_rgba(42,32,36,.7)] ring-2 ring-paper transition-shadow hover:shadow-[0_14px_26px_-8px_rgba(42,32,36,.75)]`}
              >
                <SocialMark name={s.icon} size={20} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Portrait: a plain rounded rectangle */}
        <div className="relative order-1 mx-auto w-full max-w-[360px] sm:max-w-[420px] md:order-2 md:max-w-none">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 28px)" }}
            animate={ready ? { clipPath: "inset(0% 0% 0% 0% round 28px)" } : {}}
            transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
            className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-paper-3 shadow-[0_40px_80px_-40px_rgba(42,32,36,.45)]"
          >
            <div data-photo className="absolute inset-0">
              <Image src={PROFILE.headshot} alt={`Portrait of ${PROFILE.name}`} fill priority sizes="(min-width:768px) 45vw, 90vw" className="object-cover object-[50%_22%]" />
            </div>
          </motion.div>

          {/* Little note card: it hangs off the lower corner, clear of the face */}
          <motion.div data-note initial={{ opacity: 0, y: 30, rotate: 0 }} animate={ready ? { opacity: 1, y: 0, rotate: -4 } : {}} transition={{ duration: 1, delay: 1.2, ease: EASE }} className="absolute -bottom-16 -left-3 w-44 rounded-xl border border-line bg-paper/95 p-3.5 shadow-[0_18px_40px_-20px_rgba(42,32,36,.45)] backdrop-blur sm:-bottom-10 sm:-left-8 sm:w-52 sm:p-4 md:hidden lg:-left-12 lg:block lg:w-56">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.16em] text-sage">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-sage/60" />
                <span className="relative h-2 w-2 rounded-full bg-sage" />
              </span>
              Currently
            </p>
            <p className="mt-2 font-serif text-[16px] leading-snug sm:text-[17px]">Open to internships, freelance builds, automations &amp; brand collabs.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
