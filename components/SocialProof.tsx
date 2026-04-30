"use client";

import { motion } from "framer-motion";

const avatars = [
  { initials: "AK", bg: "#c6a87a" },
  { initials: "JL", bg: "#7ab0c2" },
  { initials: "MP", bg: "#a67ab0" },
  { initials: "SH", bg: "#7ab08a" },
];

export default function SocialProof() {
  return (
    <motion.div
      className="flex items-center justify-center gap-2.5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
    >
      <div className="flex -space-x-[7px]">
        {avatars.map((a, i) => (
          <div
            key={a.initials}
            className="w-[30px] h-[30px] rounded-full border-[2px] border-[#f2f5e8] flex items-center justify-center text-white text-[9px] font-bold"
            style={{ backgroundColor: a.bg, zIndex: avatars.length - i }}
          >
            {a.initials}
          </div>
        ))}
        {/* Overflow indicator */}
        <div
          className="w-[30px] h-[30px] rounded-full border-[2px] border-[#f2f5e8] bg-[#e4ecca] flex items-center justify-center text-[#4a7c2f] text-[10px] font-bold"
          style={{ zIndex: 0 }}
        >
          +
        </div>
      </div>

      <p className="text-[13px] text-[#4a5e30] font-medium">
        Trusted by thousands of healthy families
      </p>
    </motion.div>
  );
}
