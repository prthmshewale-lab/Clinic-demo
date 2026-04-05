import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <h3 className="text-2xl font-bold text-primary-light mb-4">
              MindCare
            </h3>
            <p className="text-gray-300 mb-6 max-w-md">
              Professional online counseling serving individuals, couples, and
              families across Alberta. Your mental wellness is our priority.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-accent-copper transition duration-150" aria-label="Facebook"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-300 hover:text-accent-copper transition duration-150" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-300 hover:text-accent-copper transition duration-150" aria-label="Instagram"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-300 hover:text-accent-copper transition duration-150" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-accent-copper transition duration-150">Home</Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-accent-copper transition duration-150">About</Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-accent-copper transition duration-150">Services</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-accent-copper transition duration-150">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/faq" className="text-gray-300 hover:text-accent-copper transition duration-150">Individual Therapy</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-accent-copper transition duration-150">Couples Counseling</Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-accent-copper transition duration-150">Family Therapy</Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-accent-copper transition duration-150">Specialized Treatments</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="section-divider my-8"></div>

        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} MindCare. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 md:space-x-6 text-sm text-gray-400">
            <span>Licensed in Alberta, Canada</span>
            <span className="hidden sm:inline">•</span>
            <span className="sm:hidden">|</span>
            <span>HIPAA Compliant</span>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-gray-500">
          <p className="mb-2">
            <span className="text-red-400 font-medium">EMERGENCY NOTICE:</span> If
            you are experiencing a medical emergency or a crisis, please call
            911 or go to your nearest emergency room.
          </p>
          <p>
            Canada Suicide Crisis Helpline:
            <strong className="text-white"> 1-877-303-2642 (toll-free).</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}
