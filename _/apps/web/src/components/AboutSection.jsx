import React from "react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 md:py-20 lg:py-24 bg-white dark:bg-[#121212]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div
          className="rounded-[24px] md:rounded-[48px] px-6 md:px-12 lg:px-16 bg-[#F8F9FA] dark:bg-[#1E1E1E] transition-colors duration-300"
          style={{
            paddingTop: "clamp(48px, 8vw, 96px)",
            paddingBottom: "clamp(48px, 8vw, 96px)",
          }}
        >
          {/* Content wrapper */}
          <div className="max-w-[960px] mx-auto">
            {/* Eyebrow label */}
            <div
              className="mb-2 font-medium tracking-[0.12em] uppercase text-[#B8860B] dark:text-[#B8860B]"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "12px",
              }}
            >
              ABOUT EEPL
            </div>

            {/* Main headline */}
            <h2
              className="mb-6 font-semibold leading-tight text-[#1B365D] dark:text-white/90"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "clamp(28px, 3.5vw, 42px)",
                lineHeight: "1.2",
              }}
            >
              Contributing to Nigeria's Energy Security
            </h2>

            {/* Body copy */}
            <div className="space-y-6">
              <p
                className="leading-relaxed text-[#555555] dark:text-white/70"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "clamp(14px, 1.2vw, 16px)",
                  lineHeight: 1.7,
                }}
              >
                <strong className="text-[#1B365D] dark:text-white/90">
                  Ede Exploration & Production Limited (EEPL)
                </strong>{" "}
                is a Nigerian-owned upstream oil and gas company engaged in the
                exploration, development, and production of petroleum resources.
                EEPL is the Operator of{" "}
                <strong className="text-[#1B365D] dark:text-white/90">
                  Ede Field, PPL 229
                </strong>
                .
              </p>

              <p
                className="leading-relaxed text-[#555555] dark:text-white/70"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "clamp(14px, 1.2vw, 16px)",
                  lineHeight: 1.7,
                }}
              >
                Founded in 2022, EEPL was established to contribute to Nigeria's
                energy security and to create lasting value through responsible
                resource development. Our team brings together experienced
                professionals and technical advisors with a shared goal of
                operating safely, efficiently and sustainably.
              </p>

              <p
                className="leading-relaxed text-[#555555] dark:text-white/70"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "clamp(14px, 1.2vw, 16px)",
                  lineHeight: 1.7,
                }}
              >
                At EEPL, we believe that success in the oil and gas industry
                must go hand in hand with safety, environmental protection, and
                community partnership. We work closely with our host
                communities, regulators, and partners to ensure that our
                operations deliver positive and sustainable impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
