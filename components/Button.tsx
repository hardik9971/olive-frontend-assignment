"use client";

import { motion } from "framer-motion";
import React from "react";

// Only two variants actually used in the codebase — kept it honest
type Variant = "primary" | "ghost";

interface ButtonProps {
  variant?: Variant;
  children: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const styles: Record<Variant, string> = {
  primary: "bg-[#1c3010] text-white hover:bg-[#2d5a1b] shadow-md shadow-[#1c3010]/20",
  ghost: "text-[#2d5a1b] hover:text-[#1c3010]",
};

export default function Button({
  variant = "primary",
  children,
  icon,
  href,
  onClick,
  className = "",
}: ButtonProps) {
  const base = `
    inline-flex items-center gap-2 rounded-full text-[14px] font-semibold
    px-6 py-[11px] transition-colors duration-200 cursor-pointer
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6fa840]/50
    ${styles[variant]} ${className}
  `;

  if (href) {
    return (
      <motion.a
        href={href}
        className={base}
        whileHover={{ scale: 1.025 }}
        whileTap={{ scale: 0.975 }}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={base}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.975 }}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </motion.button>
  );
}
