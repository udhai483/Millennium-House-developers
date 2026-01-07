import React from 'react';
import Link from 'next/link';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaGooglePlusG } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Company Info Column */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Millennium Housing Developers</h3>
            <p className="text-gray-400 mb-6">
              Your trusted partner in finding the perfect property. We specialize in premium housing developments across Sri Lanka.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <FiPhone className="text-accent-500" />
                <span>+94 117 744 844</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className="text-accent-500" />
                <span>info@millenniumhousing.lk</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMapPin className="text-accent-500" />
                <span>No 66/9B Green Path, Colombo 03, Sri Lanka</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-accent-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/agents" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Our Agents
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-accent-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media & Business Hours Column */}
          <div>
            <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
            <div className="flex gap-3 mb-6">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-accent-500 rounded-full flex items-center justify-center transition-colors"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-accent-500 rounded-full flex items-center justify-center transition-colors"
              >
                <FaLinkedinIn size={18} />
              </a>
              <a
                href="https://plus.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-accent-500 rounded-full flex items-center justify-center transition-colors"
              >
                <FaGooglePlusG size={18} />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-accent-500 rounded-full flex items-center justify-center transition-colors"
              >
                <FaYoutube size={18} />
              </a>
            </div>
            <h4 className="font-semibold mb-2">Business Hours</h4>
            <p className="text-gray-400">Monday - Friday: 8:00 AM - 5:00 PM</p>
            <p className="text-gray-400">Saturday: By Appointment</p>
            <p className="text-gray-400">Sunday: Closed</p>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-4">
          <p className="text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} Millennium Housing Developers PLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
