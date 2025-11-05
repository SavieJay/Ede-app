import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1B365D] dark:bg-[#0F1A2E] text-white py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3
              className="font-semibold mb-4"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "20px",
              }}
            >
              EEPL
            </h3>
            <p
              className="text-white/70 leading-relaxed"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "14px",
                lineHeight: 1.6,
              }}
            >
              Ede Exploration & Production Limited - Contributing to Nigeria's
              energy security through responsible resource development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-semibold mb-4"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "16px",
              }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                "About",
                "Operations",
                "Vision & Mission",
                "Core Values",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                    className="text-white/70 hover:text-[#B8860B] transition-colors"
                    style={{
                      fontFamily: '"Inter", sans-serif',
                      fontSize: "14px",
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance */}
          <div>
            <h4
              className="font-semibold mb-4"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "16px",
              }}
            >
              Compliance & Regulation
            </h4>
            <p
              className="text-white/70 leading-relaxed"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "14px",
                lineHeight: 1.6,
              }}
            >
              Operating under the regulatory framework of the Nigerian Upstream
              Petroleum Regulatory Commission (NUPRC).
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p
              className="text-white/60 text-center md:text-left"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "14px",
              }}
            >
              © {currentYear} Ede Exploration & Production Limited. All rights
              reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-white/60 hover:text-[#B8860B] transition-colors"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "14px",
                }}
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-[#B8860B] transition-colors"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "14px",
                }}
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
