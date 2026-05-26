"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl sm:text-3xl font-extrabold">
          <span className="text-black">Precis</span>
          <span className="text-blue-600">core</span>
        </h1>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-gray-700">

          <a href="#" className="hover:text-blue-600 transition">
            Home
          </a>

          <a href="#" className="hover:text-blue-600 transition">
            About
          </a>

          <a href="#" className="hover:text-blue-600 transition">
            Services
          </a>

          <a href="#" className="hover:text-blue-600 transition">
            Projects
          </a>

          <a href="#" className="hover:text-blue-600 transition">
            Contact
          </a>

        </nav>

        {/* Desktop Button */}
        <button className="hidden sm:block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:scale-105 transition duration-300 shadow-lg">
          Get Started
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden"
        >
          {isOpen ? (
            <X className="w-7 h-7 text-gray-700" />
          ) : (
            <Menu className="w-7 h-7 text-gray-700" />
          )}
        </button>

      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>

        {isOpen && (

          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-white border-t border-gray-200"
          >

            <div className="px-6 py-5 flex flex-col gap-5 text-gray-700 font-medium">

              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="hover:text-blue-600 transition"
              >
                Home
              </a>

              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="hover:text-blue-600 transition"
              >
                About
              </a>

              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="hover:text-blue-600 transition"
              >
                Services
              </a>

              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="hover:text-blue-600 transition"
              >
                Projects
              </a>

              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="hover:text-blue-600 transition"
              >
                Contact
              </a>

              {/* Mobile Button */}
              <button className="mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg">
                Get Started
              </button>
  
            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.header>
  );
}