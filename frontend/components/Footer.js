'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-200 py-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">InstantPic</h3>
            <p className="text-sm text-gray-400">
              Making photo sharing simple and profitable for photographers
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Product</h4>
            <ul className="text-sm space-y-2">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/photographers" className="hover:text-white transition">Gallery</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="text-sm space-y-2">
              <li><Link href="/blog" className="hover:text-white transition">Blog</Link></li>
              <li><Link href="/docs" className="hover:text-white transition">Documentation</Link></li>
              <li><Link href="/support" className="hover:text-white transition">Support</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="text-sm space-y-2">
              <li>Email: <a href="mailto:hello@instantpic.com" className="hover:text-white">hello@instantpic.com</a></li>
              <li>Phone: +1 (555) 123-4567</li>
              <li><Link href="/contact" className="hover:text-white transition">Contact Form</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © {currentYear} InstantPic. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-sm hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms" className="text-sm hover:text-white transition">Terms of Service</Link>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-white transition">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
