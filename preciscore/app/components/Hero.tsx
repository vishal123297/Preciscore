"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-[250px] sm:w-[350px] h-[250px] sm:h-[350px] bg-blue-200 rounded-full blur-3xl opacity-30 -z-10"></div>

      <div className="absolute bottom-0 right-0 w-[220px] sm:w-[300px] h-[220px] sm:h-[300px] bg-indigo-200 rounded-full blur-3xl opacity-30 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >

            <h1 className="font-extrabold text-[#0a1435] leading-tight">

              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Professional
              </span>

              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Industrial
              </span>

              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Solutions For
              </span>

              <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Modern Businesses
              </span>

            </h1>

            <p className="mt-6 text-gray-500 text-base sm:text-lg leading-7 sm:leading-8 max-w-xl mx-auto lg:mx-0">
              We help industries improve productivity with precision
              engineering, smart manufacturing, maintenance services,
              and reliable technical support.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">

              <button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 text-white px-8 py-4 rounded-2xl font-semibold transition duration-300 shadow-xl">
                Request Quote
              </button>

              <button className="w-full sm:w-auto bg-white border border-gray-300 hover:border-blue-600 hover:text-blue-600 hover:scale-105 px-8 py-4 rounded-2xl font-semibold transition duration-300 shadow-lg">
                Learn More
              </button>

            </div>

          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center order-1 lg:order-2"
          >

            <div className="relative w-full flex justify-center">

              {/* Glow */}
              <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 rounded-[40px] animate-pulse"></div>

              {/* Card */}
              <div className="relative bg-white/20 backdrop-blur-xl border border-white/30 p-3 sm:p-5 rounded-[30px] shadow-2xl hover:scale-105 transition duration-500">

                <Image
                  src="/logo1.jpeg"
                  alt="Preciscore"
                  width={500}
                  height={500}
                  priority
                  className="rounded-[20px] shadow-2xl w-[260px] sm:w-[360px] md:w-[450px] lg:w-[500px] h-auto"
                />

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}