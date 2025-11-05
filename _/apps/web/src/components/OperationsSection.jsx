import React from "react";

export default function OperationsSection() {
  return (
    <section
      id="operations"
      className="min-h-[70vh] md:min-h-[80vh] bg-[#F0F4F8] dark:bg-[#1A1A1A] flex items-center"
    >
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left column - Image */}
            <div className="relative order-2 lg:order-1">
              <img
                src="https://images.pexels.com/photos/3862632/pexels-photo-3862632.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Oil and gas operations - industrial facility at sunset"
                className="w-full h-auto object-cover rounded-lg dark:opacity-90"
                style={{
                  aspectRatio: "4/3",
                }}
              />
              {/* Dark mode overlay for image contrast */}
              <div className="absolute inset-0 dark:bg-black/20 rounded-lg pointer-events-none" />
            </div>

            {/* Right column - Content */}
            <div className="relative order-1 lg:order-2">
              {/* Eyebrow */}
              <div
                className="mb-2 font-medium tracking-[0.12em] uppercase text-[#B8860B] dark:text-[#B8860B]"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "12px",
                }}
              >
                OUR OPERATIONS
              </div>

              {/* Main Heading */}
              <h2
                className="text-[#1B365D] dark:text-white/90 mb-6"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 600,
                  fontSize: "clamp(28px, 4vw, 42px)",
                  lineHeight: "110%",
                  letterSpacing: "-0.01em",
                }}
              >
                Efficient Exploration, Development & Production
              </h2>

              {/* Body copy */}
              <div className="space-y-4 mb-8">
                <p
                  className="text-[#555555] dark:text-white/70"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontWeight: 400,
                    fontSize: "clamp(14px, 1.2vw, 16px)",
                    lineHeight: 1.6,
                  }}
                >
                  EEPL focuses on efficient field exploration, development,
                  production growth, and local participation. Our operations are
                  guided by best practices in engineering, safety, and
                  environmental protection.
                </p>

                <p
                  className="text-[#555555] dark:text-white/70"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontWeight: 400,
                    fontSize: "clamp(14px, 1.2vw, 16px)",
                    lineHeight: 1.6,
                  }}
                >
                  Through innovation and strong partnerships, we are building a
                  Company that supports Nigeria's energy future while empowering
                  local communities and creating opportunities for growth.
                </p>
              </div>

              {/* Key highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-[#262626] p-5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="text-[#B8860B] font-semibold text-2xl mb-1">
                    2022
                  </div>
                  <div className="text-[#555555] dark:text-white/60 text-sm">
                    Year Founded
                  </div>
                </div>
                <div className="bg-white dark:bg-[#262626] p-5 rounded-lg border border-gray-200 dark:border-white/10">
                  <div className="text-[#B8860B] font-semibold text-2xl mb-1">
                    PPL 229
                  </div>
                  <div className="text-[#555555] dark:text-white/60 text-sm">
                    Ede Field License
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
