"use client";

import { motion } from "framer-motion";
import { BarChart3, Check, Monitor } from "lucide-react";

export default function WhyChoose() {
  return (
    <section className="py-16 sm:py-20 bg-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0a1435]">
            Why Choose Us
          </h2>

          <p className="text-gray-500 mt-4 text-base sm:text-lg max-w-2xl mx-auto leading-8">
            Delivering precision-driven engineering solutions
            with innovation and reliability.
          </p>

        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

          {/* Card 1 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition duration-300"
          >

            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
              <BarChart3 className="text-blue-600 w-7 h-7" />
            </div>

            <h3 className="text-2xl font-bold text-[#0a1435] mb-4">
              Industry Expertise
            </h3>

            <p className="text-gray-500 leading-8">
              Advanced engineering and drafting solutions with deep technical expertise.
            </p>

          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition duration-300"
          >

            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
              <Check className="text-blue-600 w-7 h-7" />
            </div>

            <h3 className="text-2xl font-bold text-[#0a1435] mb-4">
              Quality & Precision
            </h3>

            <p className="text-gray-500 leading-8">
              Accurate and high-performance engineering tailored for industries.
            </p>

          </motion.div>

          {/* Card 3 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition duration-300"
          >

            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
              <Monitor className="text-blue-600 w-7 h-7" />
            </div>

            <h3 className="text-2xl font-bold text-[#0a1435] mb-4">
              Innovative Solutions
            </h3>

            <p className="text-gray-500 leading-8">
              Efficient and manufacturable engineering systems for modern businesses.
            </p>

          </motion.div>

        </div>

      </div>
    </section>
  );
}