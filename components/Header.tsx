'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Home, Users, Heart, Phone, FileInput } from 'lucide-react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close menu on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 h-16 flex items-center justify-between px-4 sm:px-6 bg-primary-dark shadow-lg border-b border-darker-green">
        <div className="text-2xl font-extrabold text-white tracking-tight">
          <Link href="/">MindCare</Link>
        </div>
        <nav className="hidden lg:flex space-x-10 text-base font-medium" aria-label="Primary">
          <Link href="/" className="nav-link active-nav text-white font-semibold transition duration-150">Home</Link>
          <Link href="/about" className="nav-link text-gray-300 hover:text-white transition duration-150">About</Link>
          <Link href="/services" className="nav-link text-gray-300 hover:text-white transition duration-150">Services</Link>
          <Link href="/contact" className="nav-link text-gray-300 hover:text-white transition duration-150">Contact</Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Link href="/contact#intake" className="hidden lg:inline-block py-2.5 px-5 bg-white text-black text-base font-semibold rounded-lg shadow-md hover:bg-primary-light hover:text-white transition-all duration-150">
            Book a Session
          </Link>
          <button onClick={() => setIsMobileMenuOpen(true)} className="text-base font-semibold text-white hover:opacity-80 lg:hidden transition duration-150" aria-label="Toggle navigation menu">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[99] transition-opacity duration-300 lg:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <div className={`fixed top-0 left-0 w-full h-full z-[100] transform transition-transform duration-400 ease-in-out lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="w-full h-full bg-gradient-to-b from-primary-dark to-darker-green overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-8">
              <div className="text-2xl font-extrabold text-white">MindCare</div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white transition duration-300">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="space-y-6">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="mobile-nav-item flex items-center space-x-4 text-lg font-semibold text-white py-4 px-4 bg-white/10 rounded-xl">
                <Home className="w-5 h-5" />
                <span>Home</span>
              </Link>
              <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="mobile-nav-item flex items-center space-x-4 text-lg font-medium text-gray-300 hover:text-white py-4 px-4 hover:bg-white/5 rounded-xl transition duration-300">
                <Users className="w-5 h-5" />
                <span>About</span>
              </Link>
              <Link href="/services" onClick={() => setIsMobileMenuOpen(false)} className="mobile-nav-item flex items-center space-x-4 text-lg font-medium text-gray-300 hover:text-white py-4 px-4 hover:bg-white/5 rounded-xl transition duration-300">
                <Heart className="w-5 h-5" />
                <span>Services</span>
              </Link>
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="mobile-nav-item flex items-center space-x-4 text-lg font-medium text-gray-300 hover:text-white py-4 px-4 hover:bg-white/5 rounded-xl transition duration-300">
                <Phone className="w-5 h-5" />
                <span>Contact</span>
              </Link>
            </nav>

            <div className="mt-12 pt-8 border-t border-white/20">
              <Link href="/contact#intake" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-4 bg-white text-black font-semibold rounded-xl hover:bg-primary-light hover:text-white transition duration-300 flex items-center justify-center space-x-3">
                <FileInput className="w-5 h-5" />
                <span>Book a Session</span>
              </Link>
            </div>

            <div className="mt-8 p-4 bg-white/5 rounded-xl">
              <p className="text-gray-300 text-sm text-center">
                Professional therapy services available 24/7
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
