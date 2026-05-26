"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-[#071225] text-white pt-16 pb-8"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo */}
          <div>

            <h2 className="text-3xl font-extrabold mb-5">
              <span>Precis</span>
              <span className="text-blue-500">core</span>
            </h2>

            <p className="text-gray-400 leading-8">
              Delivering professional engineering and industrial solutions with innovation.
            </p>

          </div>

          {/* Company */}
          <div>

            <h3 className="font-bold text-xl mb-5">
              Company
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white transition cursor-pointer">Home</li>
              <li className="hover:text-white transition cursor-pointer">About</li>
              <li className="hover:text-white transition cursor-pointer">Services</li>
              <li className="hover:text-white transition cursor-pointer">Contact</li>
            </ul>

          </div>

          {/* Services */}
          <div>

            <h3 className="font-bold text-xl mb-5">
              Services
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>Engineering</li>
              <li>Manufacturing</li>
              <li>Maintenance</li>
              <li>Automation</li>
            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="font-bold text-xl mb-5">
              Contact
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>Pune, Maharashtra</li>
              <li>+91 98765 43210</li>
              <li>precisionengineer123@gmail.com</li>
            </ul>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500 text-sm">
          © 2026 Preciscore. All Rights Reserved.
        </div>

      </div>
    </motion.footer>
  );
}