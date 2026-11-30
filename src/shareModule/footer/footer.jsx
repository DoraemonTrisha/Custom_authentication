import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <p className="text-xl font-bold text-white mb-4">
              LearnHub
            </p>
            <p className="text-sm leading-6 text-gray-400">
              Learn new skills, explore new ideas, and build your
              future with LearnHub. Your journey towards knowledge
              starts here.
            </p>
          </div>
          <div>
            <p className="text-lg font-semibold text-white mb-4">
              Quick Links
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="/" className="hover:text-blue-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-blue-400 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-blue-400 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-blue-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-lg font-semibold text-white mb-4">
              Learning Categories
            </p>
            <ul className="space-y-3 text-sm">
              <li>Web Development</li>
              <li>Data Analytics</li>
              <li>Digital Marketing</li>
              <li>Python & Django</li>
            </ul>
          </div>
          <div>
            <p className="text-lg font-semibold text-white mb-4">
              Contact Us
            </p>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>📧 support@learnhub.com</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 India</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400 text-center">
            &copy; {new Date().getFullYear()} LearnHub. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm">
            <a href="#" className="hover:text-blue-400 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}