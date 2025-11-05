import React from "react";
import { Target, Compass, Users } from "lucide-react";

export default function VisionMissionSection() {
  const missionPoints = [
    {
      icon: Target,
      text: "To responsibly explore and produce oil and gas in a safe and sustainable manner.",
    },
    {
      icon: Compass,
      text: "To maximize value for all stakeholders through efficient operations and sound governance.",
    },
    {
      icon: Users,
      text: "To support local capacity development and community growth wherever we operate.",
    },
  ];

  return (
    <section
      id="vision-mission"
      className="py-16 md:py-20 lg:py-24 bg-white dark:bg-[#121212]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Vision Column */}
          <div>
            {/* Eyebrow */}
            <div
              className="mb-2 font-medium tracking-[0.12em] uppercase text-[#B8860B] dark:text-[#B8860B]"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "12px",
              }}
            >
              OUR VISION
            </div>

            {/* Vision Heading */}
            <h2
              className="mb-6 font-semibold leading-tight text-[#1B365D] dark:text-white/90"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "clamp(24px, 3vw, 36px)",
                lineHeight: "1.2",
              }}
            >
              A Respected Indigenous E&P Company
            </h2>

            {/* Vision Statement */}
            <p
              className="leading-relaxed text-[#555555] dark:text-white/70"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "clamp(14px, 1.2vw, 16px)",
                lineHeight: 1.7,
              }}
            >
              To be a respected indigenous exploration and production Company in
              Nigeria, known for operational excellence, transparency, and
              strong community relationships.
            </p>

            {/* Vision Image */}
            <div className="mt-8 relative">
              <img
                src="https://images.pexels.com/photos/3943882/pexels-photo-3943882.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Team collaboration representing our vision"
                className="w-full h-auto object-cover rounded-lg dark:opacity-90"
                style={{
                  aspectRatio: "16/10",
                }}
              />
              <div className="absolute inset-0 dark:bg-black/20 rounded-lg pointer-events-none" />
            </div>
          </div>

          {/* Mission Column */}
          <div>
            {/* Eyebrow */}
            <div
              className="mb-2 font-medium tracking-[0.12em] uppercase text-[#B8860B] dark:text-[#B8860B]"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "12px",
              }}
            >
              OUR MISSION
            </div>

            {/* Mission Heading */}
            <h2
              className="mb-8 font-semibold leading-tight text-[#1B365D] dark:text-white/90"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "clamp(24px, 3vw, 36px)",
                lineHeight: "1.2",
              }}
            >
              Responsible Resource Development
            </h2>

            {/* Mission Points */}
            <div className="space-y-6">
              {missionPoints.map((point, index) => {
                const IconComponent = point.icon;
                return (
                  <div key={index} className="flex gap-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 rounded-full bg-[#B8860B]/10 dark:bg-[#B8860B]/20 flex items-center justify-center">
                        <IconComponent
                          className="w-6 h-6 text-[#B8860B]"
                          strokeWidth={1.5}
                        />
                      </div>
                    </div>

                    {/* Text */}
                    <div className="flex-1">
                      <p
                        className="leading-relaxed text-[#555555] dark:text-white/70"
                        style={{
                          fontFamily: '"Inter", sans-serif',
                          fontSize: "clamp(14px, 1.2vw, 16px)",
                          lineHeight: 1.7,
                        }}
                      >
                        {point.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
