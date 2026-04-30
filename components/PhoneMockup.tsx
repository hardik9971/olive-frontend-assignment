"use client";

import { motion } from "framer-motion";

// Four filled stars + one partial feels more real than a perfect 4.8
function Stars() {
  return (
    <div className="flex items-center gap-[3px]" aria-label="4.8 out of 5 stars">
      {[1, 2, 3, 4].map((s) => (
        <svg key={s} width="9" height="9" viewBox="0 0 10 10" fill="#f59e0b" aria-hidden="true">
          <path d="M5 1L6.12 3.29L8.66 3.64L6.83 5.42L7.24 7.95L5 6.77L2.76 7.95L3.17 5.42L1.34 3.64L3.88 3.29L5 1Z" />
        </svg>
      ))}
      {/* Partial star */}
      <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
        <path d="M5 1L6.12 3.29L8.66 3.64L6.83 5.42L7.24 7.95L5 6.77L2.76 7.95L3.17 5.42L1.34 3.64L3.88 3.29L5 1Z" fill="#e9d8b0" />
        <clipPath id="half">
          <rect x="0" y="0" width="5" height="10" />
        </clipPath>
        <path d="M5 1L6.12 3.29L8.66 3.64L6.83 5.42L7.24 7.95L5 6.77L2.76 7.95L3.17 5.42L1.34 3.64L3.88 3.29L5 1Z" fill="#f59e0b" clipPath="url(#half)" />
      </svg>
    </div>
  );
}

function ScoreBadge({ score }: { score: number }) {
  // 40–69 is "Fair" territory — amber badge
  const isFair = score >= 40 && score < 70;
  return (
    <div
      className="inline-flex items-center gap-1.5 px-2.5 py-[3px] rounded-full text-[11px] font-semibold"
      style={
        isFair
          ? { backgroundColor: "#fef3c7", color: "#92400e" }
          : { backgroundColor: "#dcfce7", color: "#14532d" }
      }
    >
      <span aria-hidden="true">{isFair ? "⚠️" : "✅"}</span>
      {score}/100 — {isFair ? "Fair" : "Good"}
    </div>
  );
}

function OliverAvatar() {
  return (
    <div className="w-[30px] h-[30px] rounded-full bg-[#eaf5e4] border border-[#b5d6a8] flex items-center justify-center flex-shrink-0">
      <svg width="17" height="17" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <ellipse cx="16" cy="18" rx="10" ry="12" fill="#4a7c2f" />
        <ellipse cx="16" cy="19" rx="5.5" ry="7" fill="#c8a97e" />
        <ellipse cx="16" cy="20" rx="3" ry="4" fill="#7a4f1e" />
        <path d="M16 8 C16 4, 21 3, 22 7 C22 10, 18 11, 16 8Z" fill="#6fa840" />
      </svg>
    </div>
  );
}

function ProductThumbnail() {
  return (
    <div className="w-[52px] h-[52px] rounded-xl bg-gradient-to-br from-[#d8e8bc] to-[#b8d48a] flex items-center justify-center flex-shrink-0 border border-[#c4d8a0]">
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="10" height="8" rx="2" fill="#c8a97e" />
        <rect x="4" y="18" width="10" height="6" rx="2" fill="#b8956e" />
        <rect x="16" y="8" width="12" height="6" rx="2" fill="#d4b48a" />
        <rect x="16" y="16" width="12" height="8" rx="2" fill="#c8a97e" />
        <circle cx="9" cy="12" r="1.5" fill="#a07850" />
        <circle cx="22" cy="20" r="1.5" fill="#a07850" />
      </svg>
    </div>
  );
}

// The blurred background cards on each side
function SideCard({ side }: { side: "left" | "right" }) {
  return (
    <motion.div
      className={`hidden md:block absolute top-[46%] -translate-y-1/2 w-40 ${
        side === "left" ? "-left-6 lg:-left-16" : "-right-6 lg:-right-16"
      }`}
      initial={{ opacity: 0, x: side === "left" ? -20 : 20 }}
      animate={{ opacity: 0.6, x: 0 }}
      transition={{ duration: 0.7, delay: 1.1, ease: "easeOut" }}
    >
      <div className="bg-white/65 rounded-2xl p-3.5 shadow-md border border-[#dde8c8]/50 backdrop-blur-sm">
        <div className="w-full h-24 rounded-xl bg-gradient-to-br from-[#e4f0d0] to-[#c8dca8] mb-3 flex items-center justify-center">
          <span className="text-[28px]">{side === "left" ? "🥛" : "🫙"}</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 bg-[#dde8c8] rounded-full w-4/5" />
          <div className="h-1.5 bg-[#e8eddb] rounded-full w-3/5" />
          <div className="mt-2 flex items-center gap-1.5">
            <div className="h-4 w-10 bg-[#dcfce7] rounded-full" />
            <div className="h-1.5 bg-[#e8eddb] rounded-full flex-1" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PhoneMockup() {
  return (
    <div className="relative flex justify-center mt-14 lg:mt-16">
      {/* Subtle green glow behind the phone */}
      <div
        className="absolute inset-0 -z-10 blur-3xl opacity-25"
        style={{ background: "radial-gradient(ellipse 55% 45% at 50% 65%, #a3cc6c 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <SideCard side="left" />
      <SideCard side="right" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 36 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.6, ease: [0.34, 1.4, 0.64, 1] }}
        whileHover={{ y: -3 }}
        className="relative z-10"
      >
        {/* Phone shell */}
        <div
          className="relative bg-white rounded-[40px] shadow-xl shadow-[#1a2e0d]/18 overflow-hidden border border-[#e0e8d0]"
          style={{ width: 272, minHeight: 510 }}
        >
          {/* Dynamic Island-style notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[26px] bg-[#181818] rounded-b-[18px] z-20 flex items-center justify-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#262626]" />
            <div className="w-8 h-[3px] rounded-full bg-[#262626]" />
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between px-5 pt-8 pb-2 text-[10px] text-[#3d5224] font-semibold">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              {/* Signal bars */}
              <div className="flex gap-[2px] items-end h-3">
                {[3, 5, 7, 9].map((h, i) => (
                  <div key={i} className="w-[2px] bg-[#3d5224] rounded-sm" style={{ height: h }} />
                ))}
              </div>
              {/* Battery */}
              <svg width="13" height="9" viewBox="0 0 13 9" fill="none" aria-hidden="true">
                <rect x="0.5" y="0.5" width="10" height="8" rx="1.5" stroke="#3d5224" strokeWidth="1" />
                <rect x="11" y="3" width="1.5" height="3" rx="0.75" fill="#3d5224" />
                <rect x="1.5" y="1.5" width="8" height="6" rx="1" fill="#3d5224" />
              </svg>
            </div>
          </div>

          {/* App bar */}
          <div className="px-4 pb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <OliverAvatar />
              <span className="text-[11.5px] font-bold text-[#1c3010] tracking-tight">olive</span>
            </div>
            <button className="text-[11px] text-[#4a7c2f] font-semibold bg-[#eef8e6] px-2.5 py-1 rounded-full">
              Scan
            </button>
          </div>

          {/* Product result card */}
          <div className="mx-3.5 mb-2.5 bg-[#f8faf2] rounded-[18px] p-3 border border-[#e4edda]">
            <div className="flex items-start gap-2.5">
              <ProductThumbnail />
              <div className="flex-1 min-w-0">
                <p className="text-[11.5px] font-bold text-[#1c3010] leading-snug">
                  Fig and Olive Crackers, Fig and Olive
                </p>
                <p className="text-[10px] text-[#7a8c64] mt-[3px]">Lesley Stowe</p>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <Stars />
                  <span className="text-[9.5px] text-[#7a8c64] font-medium">4.8</span>
                </div>
              </div>
              {/* Action icons */}
              <div className="flex flex-col gap-1 pt-0.5">
                <button className="p-1 rounded-full hover:bg-[#f0f8e8] transition-colors" aria-label="Save">
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <path d="M7 12.25C7 12.25 1.75 9.1 1.75 5.25A2.75 2.75 0 0 1 7 4.08 2.75 2.75 0 0 1 12.25 5.25C12.25 9.1 7 12.25 7 12.25Z" stroke="#b0b8a0" strokeWidth="1.2" />
                  </svg>
                </button>
                <button className="p-1 rounded-full hover:bg-[#f0f8e8] transition-colors" aria-label="Share">
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <circle cx="10.5" cy="3.5" r="1.4" stroke="#b0b8a0" strokeWidth="1.1" />
                    <circle cx="3.5" cy="7" r="1.4" stroke="#b0b8a0" strokeWidth="1.1" />
                    <circle cx="10.5" cy="10.5" r="1.4" stroke="#b0b8a0" strokeWidth="1.1" />
                    <path d="M4.9 6.3L9.1 4.2M4.9 7.7L9.1 9.8" stroke="#b0b8a0" strokeWidth="1.1" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <ScoreBadge score={46} />
              <span className="text-[10px] text-[#a8b498]">Nutri Score</span>
            </div>
          </div>

          {/* Oliver Says */}
          <div className="mx-3.5 mb-3">
            <div className="bg-[#f0f8e8] rounded-[18px] p-3 border border-[#cfe8b8]">
              <div className="flex items-center gap-1.5 mb-1.5">
                <OliverAvatar />
                <span className="text-[11px] font-bold text-[#1c3010]">Oliver Says</span>
              </div>
              <p className="text-[10px] text-[#3d5224] leading-[1.55]">
                &ldquo;The main concern here is the added sugars — honey and brown sugar. Fine occasionally,
                but worth limiting if you have young kids at home.&rdquo;
              </p>
            </div>

            {/* Breakdown */}
            <p className="text-[10.5px] font-bold text-[#1c3010] mt-3 mb-1.5">Breakdown</p>
            <div className="space-y-[7px]">
              {[
                { label: "Sugars", pct: 62, color: "#f59e0b" },
                { label: "Fiber",  pct: 78, color: "#4ade80" },
                { label: "Sodium", pct: 41, color: "#34d399" },
              ].map(({ label, pct, color }) => (
                <div key={label} className="flex items-center gap-2">
                  <span className="text-[9.5px] text-[#7a8c64] w-9 flex-shrink-0">{label}</span>
                  <div className="flex-1 bg-[#e4edda] rounded-full h-[5px] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
                  </div>
                  <span className="text-[9.5px] text-[#7a8c64] w-6 text-right">{pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Home indicator */}
          <div className="flex justify-center pb-2.5">
            <div className="w-20 h-[3px] bg-black/15 rounded-full" />
          </div>
        </div>

        {/* Cast shadow underneath phone */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-44 h-5 bg-[#2d5a1b]/12 blur-lg rounded-full" />
      </motion.div>
    </div>
  );
}
