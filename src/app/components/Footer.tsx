import React from "react";
import { Link } from "react-router";
import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F0E4DA] border-t border-[#D9A282]/30 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <img 
                src="https://ik.imagekit.io/gq3scqylx/66a0be2e6751535cbcb4d8ae_LogoGanz.svg?updatedAt=1772722462690"
                alt="Makeup Academy Logo"
                className="h-20 w-20 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold bg-gradient-to-r from-[#1E0704] to-[#7F2E2C] bg-clip-text text-transparent">Makeup Academy</span>
                <span className="text-xs text-[#1E0704]/50 uppercase tracking-wide">by Magdalena Johanna</span>
              </div>
            </Link>
            <p className="text-sm text-[#4f3d35] leading-relaxed">
              Professionelle Schminktechniken für Braut, Event und Portfolio. Discover the art of makeup with Lena.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#1E0704] mb-4 uppercase tracking-wide">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-sm text-[#4f3d35] hover:text-[#7F2E2C] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/kursplan" className="text-sm text-[#4f3d35] hover:text-[#7F2E2C] transition-colors">
                  Kursplan
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-[#1E0704] mb-4 uppercase tracking-wide">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-[#4f3d35]">
                <Mail className="h-4 w-4 text-[#D9A282]" />
                <a href="mailto:lena@makeup-academy.de" className="hover:text-[#7F2E2C] transition-colors">
                  lena@makeup-academy.de
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-[#4f3d35]">
                <Phone className="h-4 w-4 text-[#D9A282]" />
                <a href="tel:+49123456789" className="hover:text-[#7F2E2C] transition-colors">
                  +49 123 456789
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#4f3d35]">
                <MapPin className="h-4 w-4 text-[#D9A282] mt-0.5" />
                <span>München, Deutschland</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold text-[#1E0704] mb-4 uppercase tracking-wide">Folge uns</h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-white hover:bg-[#D9A282]/20 text-[#7F2E2C] transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-white hover:bg-[#D9A282]/20 text-[#7F2E2C] transition-all"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#D9A282]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[#4f3d35]/60">
              © {currentYear} Makeup Academy. Alle Rechte vorbehalten.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-[#4f3d35]/60 hover:text-[#7F2E2C]">
                Impressum
              </a>
              <a href="#" className="text-xs text-[#4f3d35]/60 hover:text-[#7F2E2C]">
                Datenschutz
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}