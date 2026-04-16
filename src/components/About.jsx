"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="group relative overflow-hidden rounded-3xl shadow-2xl"
        >
          <img
            src="/about.png"
            alt="Students dancing at Maurya Star Dance Academy"
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          />
          <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition duration-500"></div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="group bg-white/30 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl hover:-translate-y-2 transition-all duration-500"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 relative inline-block">
            About Us
            <span className="absolute left-0 -bottom-2 w-16 h-1 bg-pink-500 rounded-full group-hover:w-full transition-all duration-500"></span>
          </h2>

          <p className="mt-8 text-lg text-black leading-relaxed">
            <span className="font-bold text-pink-500">
              Welcome to Maurya Star Dance Academy!
            </span>{" "}
            We believe every person carries a unique rhythm within. Our mission
            is to help you discover it through the beauty of{" "}
            <span className="font-semibold text-white">Classical</span>, the
            energy of{" "}
            <span className="font-semibold text-white">Hip-Hop</span>, and
            expressive dance styles that inspire confidence.
          </p>

          <p className="mt-5 text-gray-700 leading-relaxed">
            Our experienced choreographers create a supportive environment where
            students of all ages can learn, perform, and transform passion into
            confidence.
          </p>

          {/* Premium highlight */}
          <div className="mt-8 flex gap-6 text-center">
            <div>
              <h3 className="text-2xl font-bold text-pink-400">5+</h3>
              <p className="text-sm text-gray-300">Years Experience</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-pink-400">200+</h3>
              <p className="text-sm text-gray-300">Students Trained</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-pink-400">20+</h3>
              <p className="text-sm text-gray-300">Dance Events</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}