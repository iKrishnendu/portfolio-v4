"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaFilePdf, FaLinkedinIn } from "react-icons/fa";

export default function Header({
  isDark,
  toggleTheme,
}: {
  isDark: boolean;
  toggleTheme: () => void;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const navItems = isHome
    ? [
        { href: "#about", label: "About" },
        { href: "#skills", label: "Skills" },
        { href: "#experience", label: "Experience" },
        { href: "#projects", label: "Projects" },
        { href: "#contact", label: "Contact" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/projects", label: "Projects" },
      ];

  const handleResumeDownload = () => {
    setIsPopupOpen(true);
  };

  const confirmDownload = () => {
    const link = document.createElement("a");
    link.href = "/Krishnendu_Sahoo_Resume.pdf";
    link.download = "Krishnendu_Sahoo_Resume.pdf";
    link.click();
    setIsPopupOpen(false);
  };

  const cancelDownload = () => {
    setIsPopupOpen(false);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 animate-fadeIn">
      <nav className="max-w-4xl mx-auto">
        <div className="bg-background/80 backdrop-blur-md border border-border/40 rounded-full px-4 py-3 sm:px-8 sm:py-4 flex items-center justify-between shadow-lg hover:shadow-2xl hover:border-orange-500/30 transition-all duration-300">
          {/* LOGO */}
          <Link
            href="/"
            className="text-lg sm:text-xl font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent hover:from-cyan-400 hover:to-orange-400 transition-all duration-300 hover:scale-110 active:scale-95"
          >
            Krish.
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden sm:flex items-center gap-1">
            {navItems.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-foreground/70 hover:text-orange-500 transition-all duration-300 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}

            <Link
              href="https://www.linkedin.com/in/krishnendusahoo"
              target="_blank"
              className="ml-2 mr-2 px-4 py-2 text-sm font-medium flex items-center gap-2 rounded-lg
                       bg-[#0A66C2]/15 text-[#0A66C2] dark:bg-[#0A66C2]/30 dark:text-[#7ab8ff] hover:bg-[#0A66C2] hover:text-white
                         transition-all duration-300"
            >
              <FaLinkedinIn />
              LinkedIn
            </Link>

            <button
              onClick={handleResumeDownload}
              className="ml-2 px-4 py-2 text-sm font-medium flex items-center gap-2 rounded-lg
                      bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400
                      hover:bg-orange-500 hover:text-white transition-all duration-300 cursor-pointer"
            >
              <FaFilePdf />
              Resume
            </button>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3">
            {/* 🔵 LINKEDIN (MOBILE) */}
            <Link
              href="https://www.linkedin.com/in/krishnendusahoo"
              target="_blank"
              className="sm:hidden p-2 rounded-lg bg-[#0A66C2]/15 text-[#0A66C2]
                        dark:bg-[#0A66C2]/30 dark:text-[#7ab8ff] hover:bg-[#0A66C2] hover:text-white
                        transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </Link>

            {/* Mobile Resume */}
            <button
              onClick={handleResumeDownload}
              className="sm:hidden px-3 py-2 text-sm font-medium
                      flex items-center gap-2 rounded-lg
                      bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400
                      hover:bg-orange-500 hover:text-white transition-all duration-300"
            >
              <FaFilePdf />
              Resume
            </button>

            {/* THEME TOGGLE */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-muted/50 hover:bg-muted transition-all duration-300 hover:scale-110 active:scale-95"
              aria-label="Toggle theme"
            >
              {isDark ? "☀️" : "🌙"}
            </button>

            {/* HAMBURGER */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="sm:hidden p-2 rounded-full bg-muted/50 hover:bg-muted transition-all duration-300"
              aria-label="Toggle menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="sm:hidden mt-2 bg-background/90 backdrop-blur-md border border-border/40 rounded-2xl p-4 space-y-2"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2 text-sm text-foreground/70 hover:text-orange-500 hover:bg-muted/50 rounded-lg transition-all duration-300"
                >
                  {item.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* RESUME POPUP (unchanged) */}
      <AnimatePresence>
        {isPopupOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-background rounded-xl p-6 max-w-sm w-full text-center shadow-xl"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              <p className="mb-4 text-lg font-medium text-foreground">
                Do you want to download the resume?
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={confirmDownload}
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all duration-300"
                >
                  Yes
                </button>
                <button
                  onClick={cancelDownload}
                  className="px-4 py-2 bg-muted/50 rounded-lg hover:bg-muted transition-all duration-300"
                >
                  No
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
