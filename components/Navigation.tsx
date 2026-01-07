'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';
import { FaFacebookF } from 'react-icons/fa';

/**
 * Navigation Component
 * Two-tier header matching mhdplc.com structure:
 * 1. Top info bar with contact details and social
 * 2. Main navigation with logo and menu items
 * Sticky on scroll
 */

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'shadow-lg' : ''
    }`}>
      {/* Top Info Bar */}
      <div className="bg-primary-600 text-white py-2 text-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center flex-wrap gap-2">
            {/* Left side - Contact Info */}
            <div className="flex items-center gap-4 md:gap-6 flex-wrap">
              <a href="tel:+94117744844" className="flex items-center gap-2 hover:text-accent-300 transition-colors">
                <FiPhone size={14} />
                <span>+94 117 744 844</span>
              </a>
              <a href="mailto:marketing@mhdplc.com" className="flex items-center gap-2 hover:text-accent-300 transition-colors">
                <FiMail size={14} />
                <span className="hidden sm:inline">marketing@mhdplc.com</span>
              </a>
              <div className="hidden md:flex items-center gap-2">
                <FiMapPin size={14} />
                <span>No 66/9B, Green Path, Colombo - 07, Sri Lanka</span>
              </div>
              <div className="hidden lg:flex items-center gap-2">
                <FiClock size={14} />
                <span>8 am to 5 pm Monday to Friday</span>
              </div>
            </div>

            {/* Right side - Social Media */}
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-white/20 hover:bg-accent-500 flex items-center justify-center transition-colors"
              >
                <FaFacebookF size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className={`bg-white transition-all duration-300 ${
        isScrolled ? 'py-2' : 'py-4'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className="text-xl md:text-2xl font-bold">
                <span className="text-primary-600">Millennium Housing</span>
                <span className="text-accent-500"> Developers</span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                About
              </Link>
              <Link
                href="/agents"
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                Our Agents
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                Contact
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700 p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-2 animate-slide-up">
              <Link
                href="/"
                className="block py-3 text-gray-700 hover:text-primary-600 font-medium border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block py-3 text-gray-700 hover:text-primary-600 font-medium border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/agents"
                className="block py-3 text-gray-700 hover:text-primary-600 font-medium border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Our Agents
              </Link>
              <Link
                href="/contact"
                className="block py-3 text-gray-700 hover:text-primary-600 font-medium border-b border-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navigation;
