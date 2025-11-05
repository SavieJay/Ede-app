import React from "react";
import { ShieldCheck, Award, TrendingUp, Handshake, Leaf } from "lucide-react";

export default function CoreValuesSection() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Safety First",
      description: "We put people and the environment above everything else.",
    },
    {
      icon: Award,
      title: "Integrity",
      description: "We act honestly and ethically in all our dealings.",
    },
    {
      icon: TrendingUp,
      title: "Excellence",
      description:
        "We aim to achieve the highest standards in performance and delivery.",
    },
    {
      icon: Handshake,
      title: "Partnership",
      description:
        "We collaborate openly with our host communities, partners, and government agencies.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description:
        "Committed to responsible resource management and long-term development.",
    },
  ];

  return (
    <section
      id="values"
      className="py-16 md:py-20 lg:py-24 bg-[#1B365D] dark:bg-[#0F1A2E]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          {/* Eyebrow */}
          <div
            className="mb-2 font-medium tracking-[0.12em] uppercase text-[#B8860B]"
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "12px",
            }}
          >
            OUR CORE VALUES
          </div>

          {/* Heading */}
          <h2
            className="font-semibold leading-tight text-white"
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "clamp(28px, 3.5vw, 42px)",
              lineHeight: "1.2",
            }}
          >
            The Principles That Guide Us
          </h2>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div
                key={index}
                className="bg-white/5 dark:bg-white/3 backdrop-blur-sm border border-white/10 rounded-2xl p-8 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-lg"
              >
                {/* Icon */}
                <div className="mb-5">
                  <div className="w-14 h-14 rounded-full bg-[#B8860B]/20 flex items-center justify-center">
                    <IconComponent
                      className="w-7 h-7 text-[#B8860B]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* Title */}
                <h3
                  className="mb-3 font-semibold text-white"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "18px",
                  }}
                >
                  {value.title}
                </h3>

                {/* Description */}
                <p
                  className="leading-relaxed text-white/70"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "14px",
                    lineHeight: 1.6,
                  }}
                >
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
