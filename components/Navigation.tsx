'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="text-2xl">🎨</span>
            <span className="gradient-text">Portfolio</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-indigo-600 transition-colors font-medium">
              Home
            </Link>
            <Link href="/projects" className="text-gray-700 hover:text-indigo-600 transition-colors font-medium">
              Projects
            </Link>
            <Link href="/skills" className="text-gray-700 hover:text-indigo-600 transition-colors font-medium">
              Skills
            </Link>
            <Link href="/experience" className="text-gray-700 hover:text-indigo-600 transition-colors font-medium">
              Experience
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2 rounded-full gradient-bg text-white font-medium hover:opacity-90 transition-opacity"
            >
              Contact
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-gray-200">
            <Link href="/" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <Link href="/projects" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>
              Projects
            </Link>
            <Link href="/skills" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>
              Skills
            </Link>
            <Link href="/experience" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>
              Experience
            </Link>
            <Link href="/contact" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}