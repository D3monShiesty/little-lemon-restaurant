/**
 * Header Component - Main navigation and branding
 * Design: Mediterranean Warmth & Hospitality
 * - Warm golden yellow (#F4D03F) primary color
 * - Deep charcoal (#2C3E50) text
 * - Responsive mobile menu
 * - Full accessibility support (ARIA labels, keyboard navigation)
 *
 * Accessibility Features:
 * - Semantic header with role="banner"
 * - ARIA labels for all interactive elements
 * - Keyboard navigation support (Tab, Enter)
 * - Focus indicators for keyboard users
 * - Mobile menu toggle with aria-expanded state
 *
 * Responsive Behavior:
 * - Desktop: Full horizontal navigation
 * - Mobile: Hamburger menu with dropdown
 * - Sticky positioning for easy access
 */

import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onBookingClick?: () => void;
}

export default function Header({ onBookingClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-50 bg-white border-b-2 border-[#E8D7C3] shadow-sm"
      role="banner"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo/Brand - Using Link which renders <a> internally */}
        <Link href="/">
          <div className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-[#F4D03F] focus:ring-offset-2 rounded px-2 py-1 cursor-pointer">
            <div className="text-2xl font-bold text-[#F4D03F] font-serif">
              🍋
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-[#2C3E50] font-serif">
                Little Lemon
              </span>
              <span className="text-xs text-[#556B2F] font-medium">
                Mediterranean Restaurant
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          <Link href="/">
            <span className="text-[#2C3E50] font-medium hover:text-[#D2691E] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4D03F] rounded px-2 py-1 cursor-pointer">
              Home
            </span>
          </Link>
          <a
            href="#about"
            className="text-[#2C3E50] font-medium hover:text-[#D2691E] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4D03F] rounded px-2 py-1"
          >
            About
          </a>
          <a
            href="#menu"
            className="text-[#2C3E50] font-medium hover:text-[#D2691E] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4D03F] rounded px-2 py-1"
          >
            Menu
          </a>
          <Button
            onClick={onBookingClick}
            className="bg-[#F4D03F] text-[#2C3E50] hover:bg-[#D2691E] hover:text-white font-semibold px-6 py-2 rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#556B2F] focus:ring-offset-2"
            aria-label="Reserve a table"
          >
            Reserve
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-lg hover:bg-[#FFF8E7] focus:outline-none focus:ring-2 focus:ring-[#F4D03F]"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6 text-[#2C3E50]" />
          ) : (
            <Menu className="w-6 h-6 text-[#2C3E50]" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden bg-[#FFF8E7] border-t-2 border-[#E8D7C3] py-4"
          aria-label="Mobile navigation"
        >
          <div className="container mx-auto px-4 flex flex-col gap-3">
            <Link href="/">
              <span
                onClick={closeMenu}
                className="text-[#2C3E50] font-medium hover:text-[#D2691E] transition-colors py-2 px-3 rounded focus:outline-none focus:ring-2 focus:ring-[#F4D03F] cursor-pointer block"
              >
                Home
              </span>
            </Link>
            <a
              href="#about"
              onClick={closeMenu}
              className="text-[#2C3E50] font-medium hover:text-[#D2691E] transition-colors py-2 px-3 rounded focus:outline-none focus:ring-2 focus:ring-[#F4D03F]"
            >
              About
            </a>
            <a
              href="#menu"
              onClick={closeMenu}
              className="text-[#2C3E50] font-medium hover:text-[#D2691E] transition-colors py-2 px-3 rounded focus:outline-none focus:ring-2 focus:ring-[#F4D03F]"
            >
              Menu
            </a>
            <Button
              onClick={() => {
                closeMenu();
                onBookingClick?.();
              }}
              className="bg-[#F4D03F] text-[#2C3E50] hover:bg-[#D2691E] hover:text-white font-semibold w-full py-2 rounded-lg transition-all duration-200"
              aria-label="Reserve a table"
            >
              Reserve
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
