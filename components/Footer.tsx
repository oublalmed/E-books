import Link from 'next/link';
import { BookOpen, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-blue-500" />
              <span className="text-2xl font-bold text-white">BookVault</span>
            </div>
            <p className="text-sm">
              Your premium destination for digital books. Read anywhere, anytime.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-white transition">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/books" className="hover:text-white transition">Browse Books</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition">Subscription Plans</Link></li>
              <li><Link href="/publish" className="hover:text-white transition">Become an Author</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-500 transition"><Facebook className="h-6 w-6" /></a>
              <a href="#" className="hover:text-blue-400 transition"><Twitter className="h-6 w-6" /></a>
              <a href="#" className="hover:text-pink-500 transition"><Instagram className="h-6 w-6" /></a>
              <a href="#" className="hover:text-red-500 transition"><Youtube className="h-6 w-6" /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; 2024 BookVault. All rights reserved. | <Link href="/privacy" className="hover:text-white">Privacy Policy</Link> | <Link href="/terms" className="hover:text-white">Terms of Service</Link></p>
        </div>
      </div>
    </footer>
  );
}
