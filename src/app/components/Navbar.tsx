import React, { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Palette } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const mainNavLinks = [
  { to: "/", label: "Home" },
  { to: "/kursplan", label: "Kursplan" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#D9A282]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="https://ik.imagekit.io/gq3scqylx/66a0be2e6751535cbcb4d8ae_LogoGanz.svg?updatedAt=1772722462690"
              alt="Makeup Academy Logo"
              className="h-16 w-16 object-contain"
            />
            <div className="flex flex-col">
              <span className="text-lg font-bold bg-gradient-to-r from-[#1E0704] to-[#7F2E2C] bg-clip-text text-transparent">Makeup Academy</span>
              <span className="text-xs text-[#1E0704]/50 uppercase tracking-wide">by Magdalena Johanna</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {mainNavLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#7F2E2C]"
                      : "text-[#4f3d35] hover:text-[#7F2E2C]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-md text-[#1E0704] hover:text-[#7F2E2C] hover:bg-[#F0E4DA]"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-[#D9A282]/20"
            >
              <nav className="px-4 py-4 space-y-2">
                {mainNavLinks.map((link) => {
                  const isActive = location.pathname === link.to;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setOpen(false)}
                      className={`block px-3 py-2 text-base font-medium rounded-md transition-colors ${
                        isActive
                          ? "text-[#7F2E2C] bg-[#F0E4DA]"
                          : "text-[#4f3d35] hover:text-[#7F2E2C] hover:bg-[#F0E4DA]/50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}