"use client";

import { motion } from "framer-motion";

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-[#f8f5f1] flex flex-col items-center justify-center z-50">

      {/* LOGO */}
      <motion.img
        src="/velora-logo.png"
        alt="Velora Logo"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-44"
      />

      {/* BRAND NAME */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="text-6xl font-bold mt-6 tracking-tight"
      >
        Velora
      </motion.h1>

      {/* TAGLINE */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="mt-4 text-gray-600 text-lg"
      >
        Explore More in Less Time.
      </motion.p>

    </div>
  );
}