"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import SocialProof from "./SocialProof";
import PhoneMockup from "./PhoneMockup";

function AppleLogo() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M11.182 0c.08.81-.23 1.63-.74 2.23-.51.62-1.3 1.1-2.13 1.03-.1-.8.26-1.63.74-2.18.52-.6 1.36-1.05 2.13-1.08zM13.5 5.48c-.13.07-2.06 1.2-2.04 3.58.03 2.83 2.46 3.77 2.54 3.8-.04.1-.4 1.36-1.3 2.66-.78 1.16-1.6 2.31-2.9 2.32-1.26.02-1.66-.76-3.12-.76-1.44 0-1.9.74-3.1.78-1.22.04-2.16-1.22-2.96-2.38C-.1 13.58-.88 10.36.7 8.09c.79-1.12 2.2-1.84 3.74-1.85 1.26-.02 2.44.86 3.22.86.76 0 2.2-1.06 3.7-.91.63.03 2.4.26 3.53 1.94l-.39.35z"
        fill="currentColor"
      />
    </svg>
  );
}

// Simple fade+lift — no separate component needed for something this small
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-[88px] overflow-hidden" aria-label="Hero">
      {/* Background — kept subtle, one main glow is enough */}
      <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[560px] h-[380px] rounded-full blur-3xl opacity-35"
          style={{ background: "radial-gradient(ellipse, #cde8a4 0%, transparent 70%)" }}
        />
        <div
          className="absolute -top-4 right-16 w-40 h-40 rounded-full blur-3xl opacity-[0.12]"
          style={{ background: "#6fa840" }}
        />
      </div>

      <Container className="text-center">
        <SocialProof />

        {/* Headline — line break is intentional for visual rhythm */}
        <motion.div {...fadeUp(0.18)} className="mt-5">
          <h1 className="text-[40px] sm:text-[52px] md:text-[60px] lg:text-[66px] font-extrabold text-[#1c3010] leading-[1.08] tracking-[-0.02em] max-w-[640px] mx-auto">
            The Safest Way to{" "}
            <span className="relative whitespace-nowrap">
              Shop for Groceries
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-[#6fa840] to-[#4a7c2f] rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.85, ease: "easeOut" }}
                style={{ transformOrigin: "left" }}
              />
            </span>
          </h1>
        </motion.div>

        {/* Subtitle — rewritten to sound less like a product brief */}
        <motion.p
          {...fadeUp(0.32)}
          className="mt-5 text-[15px] sm:text-[16px] text-[#4a5e30] max-w-[400px] mx-auto leading-[1.65] font-normal"
        >
          Scan any grocery product and instantly know if it&apos;s safe for your
          family — powered by expert nutritional analysis.
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.46)} className="mt-7">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <motion.a
              href="#download"
              className="inline-flex items-center gap-2 bg-[#1c3010] text-white text-[14px] font-semibold px-6 py-3 rounded-full hover:bg-[#2d5a1b] transition-colors duration-200 shadow-md shadow-[#1c3010]/25"
              whileHover={{ scale: 1.025 }}
              whileTap={{ scale: 0.975 }}
            >
              <AppleLogo />
              Download for iOS
            </motion.a>

            <a
              href="#community"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2d5a1b] hover:text-[#1c3010] transition-colors duration-150 group"
            >
              Join the Olive Community
              {/* Arrow nudges right on hover via group */}
              <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </motion.div>

        {/* Stats — slightly uneven gaps look more natural than equal spacing */}
        <motion.div {...fadeUp(0.62)} className="mt-11">
          <div className="flex items-center justify-center gap-10 sm:gap-14 flex-wrap">
            <div className="text-center">
              <p className="text-[22px] font-bold text-[#1c3010] tabular-nums">50K+</p>
              <p className="text-[11.5px] text-[#718054] font-medium mt-0.5 tracking-wide uppercase">Families</p>
            </div>
            {/* Divider dots between stats feel more designed than just spacing */}
            <div className="hidden sm:block w-1 h-1 rounded-full bg-[#c4d4a4]" />
            <div className="text-center">
              <p className="text-[22px] font-bold text-[#1c3010] tabular-nums">200K+</p>
              <p className="text-[11.5px] text-[#718054] font-medium mt-0.5 tracking-wide uppercase">Products scanned</p>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-[#c4d4a4]" />
            <div className="text-center">
              <p className="text-[22px] font-bold text-[#1c3010] tabular-nums">4.9★</p>
              <p className="text-[11.5px] text-[#718054] font-medium mt-0.5 tracking-wide uppercase">App store</p>
            </div>
          </div>
        </motion.div>
      </Container>

      <Container className="pb-6">
        <PhoneMockup />
      </Container>
    </section>
  );
}
