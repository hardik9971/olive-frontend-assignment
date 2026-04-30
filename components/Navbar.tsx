"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import Container from "./Container";

const navLinks = [
  { label: "Solutions", hasDropdown: true },
  { label: "Features", hasDropdown: false },
  { label: "Pricing", hasDropdown: false },
  { label: "Blog", hasDropdown: true },
  { label: "Restaurants", hasDropdown: false },
  { label: "Food", hasDropdown: true },
];

function OliveLogo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <ellipse cx="16" cy="18" rx="10" ry="12" fill="#4a7c2f" />
        <ellipse cx="16" cy="19" rx="5.5" ry="7" fill="#c8a97e" />
        <ellipse cx="16" cy="20" rx="3" ry="4" fill="#7a4f1e" />
        <path d="M16 8 C16 4, 21 3, 22 7 C22 10, 18 11, 16 8Z" fill="#6fa840" />
        <path d="M16 8 L19 5.5" stroke="#4a7c2f" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <span className="text-[#253d14] font-bold text-[1.1rem] tracking-[-0.01em]">
        olive
      </span>
    </Link>
  );
}

function Chevron() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="w-5 h-[18px] flex flex-col justify-between cursor-pointer">
      <motion.span
        animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
        className="block h-px w-full bg-[#1a2e0d] rounded-sm"
        transition={{ duration: 0.22 }}
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0.5 } : { opacity: 1, scaleX: 1 }}
        className="block h-px w-full bg-[#1a2e0d] rounded-sm"
        transition={{ duration: 0.18 }}
      />
      <motion.span
        animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
        className="block h-px w-full bg-[#1a2e0d] rounded-sm"
        transition={{ duration: 0.22 }}
      />
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 bg-[#f2f5e8]/88 backdrop-blur-sm border-b border-[#d8e4bc]/50"
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Container className="flex items-center justify-between h-[60px]">
        <OliveLogo />

        <nav className="hidden lg:flex items-center" aria-label="Main navigation">
          {navLinks.map((link) => (
            <button
              key={link.label}
              className="flex items-center gap-1 px-3 py-1.5 text-[13.5px] text-[#3a4f22] hover:text-[#253d14] hover:bg-[#e5ebd8] rounded-md transition-colors duration-150 font-medium"
            >
              {link.label}
              {link.hasDropdown && (
                <span className="text-[#8a9e72] mt-px">
                  <Chevron />
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <button className="text-[13.5px] text-[#3a4f22] hover:text-[#1a2e0d] font-medium px-3 py-1.5 rounded-md hover:bg-[#e5ebd8] transition-colors duration-150">
            Sign in
          </button>
          <motion.button
            className="flex items-center gap-1.5 bg-[#1c3010] text-white text-[13.5px] font-semibold px-4 py-2 rounded-full hover:bg-[#2d5a1b] transition-colors duration-200 shadow-sm"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Get Olive
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2.5 7H11.5M8 3.5L11.5 7L8 10.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>

        <button
          className="lg:hidden p-1.5"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <HamburgerIcon open={mobileOpen} />
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden border-t border-[#d8e4bc]/50 bg-[#f2f5e8]/96 backdrop-blur-sm overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: "easeInOut" }}
          >
            <div className="px-4 pt-3 pb-4 flex flex-col gap-0.5">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  className="flex items-center justify-between w-full px-3 py-2.5 text-[13.5px] text-[#3a4f22] hover:text-[#1a2e0d] hover:bg-[#e5ebd8] rounded-lg transition-colors font-medium"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                  {link.hasDropdown && <Chevron />}
                </button>
              ))}
              <div className="h-px bg-[#d8e4bc] my-2" />
              <button className="text-[13.5px] text-[#3a4f22] font-medium px-3 py-2.5 text-left hover:bg-[#e5ebd8] rounded-lg transition-colors">
                Sign in
              </button>
              <button className="flex items-center justify-center gap-2 bg-[#1c3010] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#2d5a1b] transition-colors mt-1">
                Get Olive →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
