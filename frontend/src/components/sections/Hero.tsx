"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useRef } from "react";
import { PROFILE, PROJECTS } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { usePageTransition } from "@/components/providers/Transition";
import { scrollToId, useLenis } from "@/components/providers/SmoothScroll";
import SplitText from "@/components/ui/SplitText";
import TransitionLink from "@/components/ui/TransitionLink";
import Icon from "@/components/ui/Icon";
import { SOCIAL_BG, SocialMark } from "@/components/ui/Logo";

const EASE = [0.22, 1, 0.36, 1] as const;
/** The products that are live right now, shown under the headline. */
const LIVE = ["daylo", "mh-digilab", "study-mate"].flatMap((slug) => PROJECTS.filter((p) => p.slug === slug));

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { ready } = usePageTransition();
  const lenis = useLenis();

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

      <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-28 px-5 pb-20 sm:px-8 md:grid-cols-[1.3fr_.7fr] md:gap-10 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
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

          {/* One plain statement: the name in full ink, what she does in a softer tone. */}
          <h1 className="mt-6 font-serif text-[clamp(2.3rem,3.7vw,3.6rem)] font-medium leading-[1.07] tracking-[-.022em] text-ink">
            <SplitText text={PROFILE.name} play={ready} stagger={0.06} />{" "}
            <SplitText text="builds web apps, designs AI workflows and creates content, from Accra." play={ready} delay={0.18} stagger={0.035} className="text-[#9a6f7b]" />
          </h1>

          <motion.p {...show(0.75)} className="mt-5 max-w-[48ch] text-[16px] font-medium leading-relaxed text-ink/80 sm:text-[17px]">
            Level 300 Computer Science student at Accra Technical University. I ship full-stack products, automate work with n8n, and create student-life and tech content for my channel and for brands.
          </motion.p>

          {/* What's live right now: real products, each with a tiny screenshot */}
          <motion.div {...show(0.9)} className="mt-7">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.18em] text-sage">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inset-0 animate-ping rounded-full bg-sage/60" />
                <span className="relative h-2 w-2 rounded-full bg-sage" />
              </span>
              Live now
            </p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {LIVE.map((p, i) => (
                <motion.li key={p.slug} initial={{ opacity: 0, y: 10 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 1 + i * 0.1, ease: EASE }}>
                  <TransitionLink href={`/projects/${p.slug}`} label={p.title} aria-label={`${p.title}: ${p.category}`} className="group flex items-center gap-2.5 rounded-full border border-line bg-[#fffdf8]/80 py-1.5 pl-1.5 pr-4 shadow-[0_6px_18px_-12px_rgba(42,32,36,.5)] transition-all duration-300 hover:-translate-y-0.5 hover:border-wine/40 hover:shadow-[0_12px_24px_-12px_rgba(123,45,67,.55)]">
                    <span className="relative h-7 w-7 overflow-hidden rounded-full bg-paper-3 ring-1 ring-line">
                      {p.image && <Image src={p.image} alt="" fill sizes="28px" className="object-cover object-left-top" />}
                    </span>
                    <span className="text-[14px] font-semibold text-ink">{p.title}</span>
                    <span className="hidden text-[13px] text-ink-soft sm:inline">{p.category}</span>
                    <Icon name="arrow" size={14} className="-rotate-45 text-ink-soft transition-all duration-300 group-hover:rotate-0 group-hover:text-wine" />
                  </TransitionLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...show(1.1)} className="mt-8 flex flex-wrap items-center gap-3">
            <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} type="button" onClick={() => scrollToId(lenis, "work")} className="group inline-flex items-center gap-3 rounded-full bg-wine px-7 py-3.5 font-semibold text-paper shadow-[0_10px_30px_-12px_rgba(123,45,67,.6)] transition-colors hover:bg-ink">
              Browse my work
              <Icon name="arrow" size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
            <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} href={PROFILE.cv} download className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-[#fffdf8] px-6 py-3.5 font-semibold text-ink transition-colors hover:border-wine hover:text-wine">
              <Icon name="download" size={17} /> Download CV
            </motion.a>
            {/* Social links: just the icons */}
            <span className="flex items-center gap-2.5 sm:ml-2">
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
                  className={`grid h-11 w-11 place-items-center rounded-full ${SOCIAL_BG[s.icon]} shadow-[0_10px_22px_-10px_rgba(42,32,36,.7)] ring-2 ring-paper transition-shadow hover:shadow-[0_14px_26px_-8px_rgba(42,32,36,.75)]`}
                >
                  <SocialMark name={s.icon} size={18} />
                </motion.a>
              ))}
            </span>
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
