"use client";

import SplashScreen from "./components/SplashScreen";
import { useEffect, useState } from "react";
import { Cormorant_Garamond } from "next/font/google";
import Link from "next/link";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["700"],
});

export default function Home() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <main className="bg-[#f8f5f1] text-[#1a1a1a] overflow-hidden min-h-screen">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 md:px-14 py-6 max-w-7xl mx-auto">

        <h1
          className={`${cormorant.className} text-5xl md:text-6xl font-bold tracking-tight`}
        >
          Velora
        </h1>

        <button className="bg-black text-white px-6 py-3 rounded-full hover:scale-105 transition text-sm md:text-base">
          Explore Demo
        </button>

      </nav>

      {/* HERO SECTION */}
      <section className="px-8 md:px-14 py-4 md:py-8">

        <div className="grid md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">

          {/* LEFT SIDE */}
          <div>

            {/* TAG */}
            <div className="inline-block bg-white px-5 py-3 rounded-full shadow-md text-sm font-medium">
              AI Powered Smart Travel Planner
            </div>

            {/* BIG TEXT */}
            <h1 className="mt-6 text-5xl md:text-7xl font-black leading-[0.9] tracking-tight">
              Explore
              <br />
              More in
              <br />
              Less Time.
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-5 text-lg text-gray-600 leading-relaxed max-w-lg">
              Velora creates beautifully optimized travel itineraries
              with smart route planning, hidden gems, realistic timing,
              and stress-free adventures for modern travelers.
            </p>

            {/* BUTTONS */}
            <div className="flex gap-4 mt-8 flex-wrap">

              <Link
                href="/planner"
                className="bg-orange-500 hover:bg-orange-600 transition text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
              >
                Start Planning
              </Link>

              <button className="bg-white border border-gray-200 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition">
                Watch Demo
              </button>

            </div>

          </div>

          {/* RIGHT SIDE IMAGES */}
          <div className="hidden md:flex flex-col gap-5">

            {/* TOP BIG IMAGE */}
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"
              className="w-full h-64 object-cover rounded-[32px] shadow-2xl hover:scale-[1.02] transition duration-500"
              alt="Beach"
            />

            {/* BOTTOM IMAGES */}
            <div className="grid grid-cols-2 gap-5">

              <img
                src="https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1200&auto=format&fit=crop"
                className="h-56 w-full object-cover rounded-[32px] shadow-xl hover:scale-[1.02] transition duration-500"
                alt="Cafe"
              />

              <img
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1200&auto=format&fit=crop"
                className="h-56 w-full object-cover rounded-[32px] shadow-xl hover:scale-[1.02] transition duration-500"
                alt="Mountains"
              />

            </div>

          </div>

        </div>

      </section>

      {/* FEATURE SECTION */}
      <section className="px-8 md:px-14 py-20">

        <div className="text-center max-w-3xl mx-auto">

          <p className="uppercase tracking-[0.3em] text-orange-500 font-semibold text-sm">
            WHY VELORA
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black leading-tight">
            Smart travel planning
            <br />
            made effortless.
          </h2>

          <p className="mt-5 text-lg text-gray-600 leading-relaxed">
            Experience AI-powered planning that helps you
            explore efficiently while enjoying beautiful,
            stress-free travel experiences.
          </p>

        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-7xl mx-auto">

          {/* CARD 1 */}
          <div className="bg-white p-8 rounded-[32px] shadow-lg hover:-translate-y-2 transition">

            <div className="text-4xl mb-5">🗺️</div>

            <h3 className="text-2xl font-bold">
              Smart Routes
            </h3>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Optimize your journey and cover maximum places
              without wasting time in unnecessary travel.
            </p>

          </div>

          {/* CARD 2 */}
          <div className="bg-white p-8 rounded-[32px] shadow-lg hover:-translate-y-2 transition">

            <div className="text-4xl mb-5">✨</div>

            <h3 className="text-2xl font-bold">
              Hidden Gems
            </h3>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Discover underrated cafes, scenic spots,
              and local experiences beyond tourist traps.
            </p>

          </div>

          {/* CARD 3 */}
          <div className="bg-white p-8 rounded-[32px] shadow-lg hover:-translate-y-2 transition">

            <div className="text-4xl mb-5">⏳</div>

            <h3 className="text-2xl font-bold">
              Realistic Plans
            </h3>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Travel-time-aware itineraries with balanced schedules,
              smart recommendations, and practical timings.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}