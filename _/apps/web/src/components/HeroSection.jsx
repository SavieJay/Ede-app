import React from "react";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background image with gradient overlay */}
      <div className="absolute inset-0">
        {/* Background image - oil and gas facility */}
        <img
          src="https://images.pexels.com/photos/1268975/pexels-photo-1268975.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Oil and gas facility"
          className="w-full h-full object-cover object-center"
        />

        {/* Left-to-right gradient overlay for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #1B365D 0%, rgba(27, 54, 93, 0.95) 20%, rgba(27, 54, 93, 0.7) 40%, transparent 60%)",
          }}
        />

        {/* Additional dark mode overlay */}
        <div className="absolute inset-0 dark:bg-black/20" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 min-h-screen">
            {/* Left column - Text content */}
            <div className="flex flex-col justify-center py-20 lg:py-0 max-w-[600px]">
              {/* Main headline */}
              <div className="mb-6">
                <h1
                  className="font-semibold text-white leading-tight tracking-tight"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "clamp(36px, 5.5vw, 68px)",
                    lineHeight: "clamp(42px, 6.2vw, 76px)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Ede Exploration & Production Limited
                  {/* Accent dot - petroleum green */}
                  <span
                    className="inline-block ml-1 w-1.5 h-1.5 rounded-full bg-[#B8860B]"
                    style={{ transform: "translateY(-2px)" }}
                  />
                </h1>
              </div>

              {/* Tagline */}
              <div className="mb-8 max-w-[480px]">
                <p
                  className="leading-relaxed text-[#B8860B] font-medium"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "clamp(16px, 1.6vw, 20px)",
                    lineHeight: 1.5,
                  }}
                >
                  Responsible Energy Development in Nigeria
                </p>
              </div>

              {/* Description */}
              <div className="mb-8 max-w-[500px]">
                <p
                  className="leading-relaxed"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "clamp(14px, 1.4vw, 16px)",
                    lineHeight: 1.6,
                    color: "rgba(255, 255, 255, 0.90)",
                  }}
                >
                  A Nigerian-owned upstream oil and gas company engaged in the
                  exploration, development, and production of petroleum
                  resources. Operator of Ede Field, PPL 229.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#about"
                  className="px-8 py-3 bg-[#B8860B] text-white rounded-full transition-all duration-200 ease-in-out text-center
                           hover:bg-[#9A6F09] 
                           active:bg-[#7D5907] active:scale-95 
                           focus:outline-none focus:ring-2 focus:ring-[#B8860B] focus:ring-opacity-40 focus:ring-offset-2"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontWeight: 600,
                    fontSize: "14px",
                    letterSpacing: "0.5px",
                  }}
                >
                  LEARN MORE
                </a>

                <a
                  href="#contact"
                  className="px-8 py-3 border border-white/80 bg-transparent text-white rounded-full transition-all duration-200 ease-in-out text-center
                           hover:bg-white hover:text-[#1B365D] 
                           active:bg-white/90 active:scale-95 
                           focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-40 focus:ring-offset-2"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontWeight: 600,
                    fontSize: "14px",
                    letterSpacing: "0.5px",
                  }}
                >
                  CONTACT US
                </a>
              </div>
            </div>

            {/* Right column - Image area (handled by background image) */}
            <div className="hidden lg:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
