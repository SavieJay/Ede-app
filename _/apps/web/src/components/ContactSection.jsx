import React, { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate form submission
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });

      setTimeout(() => {
        setStatus("");
      }, 3000);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-20 lg:py-24 bg-white dark:bg-[#121212]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          {/* Eyebrow */}
          <div
            className="mb-2 font-medium tracking-[0.12em] uppercase text-[#B8860B] dark:text-[#B8860B]"
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "12px",
            }}
          >
            GET IN TOUCH
          </div>

          {/* Heading */}
          <h2
            className="mb-4 font-semibold leading-tight text-[#1B365D] dark:text-white/90"
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "clamp(28px, 3.5vw, 42px)",
              lineHeight: "1.2",
            }}
          >
            Contact Us
          </h2>

          <p
            className="text-[#555555] dark:text-white/70 max-w-2xl mx-auto"
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "clamp(14px, 1.2vw, 16px)",
              lineHeight: 1.6,
            }}
          >
            We'd love to hear from you. Reach out to discuss partnerships,
            opportunities, or learn more about our operations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div>
            <h3
              className="mb-6 font-semibold text-[#1B365D] dark:text-white/90"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "24px",
              }}
            >
              Contact Information
            </h3>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-[#B8860B]/10 dark:bg-[#B8860B]/20 flex items-center justify-center">
                    <Mail
                      className="w-6 h-6 text-[#B8860B]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <div>
                  <div
                    className="font-semibold text-[#1B365D] dark:text-white/90 mb-1"
                    style={{
                      fontFamily: '"Inter", sans-serif',
                      fontSize: "16px",
                    }}
                  >
                    Email
                  </div>
                  <a
                    href="mailto:info@eepl.com.ng"
                    className="text-[#555555] dark:text-white/70 hover:text-[#B8860B] dark:hover:text-[#B8860B] transition-colors"
                    style={{
                      fontFamily: '"Inter", sans-serif',
                      fontSize: "14px",
                    }}
                  >
                    info@eepl.com.ng
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-[#B8860B]/10 dark:bg-[#B8860B]/20 flex items-center justify-center">
                    <Phone
                      className="w-6 h-6 text-[#B8860B]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <div>
                  <div
                    className="font-semibold text-[#1B365D] dark:text-white/90 mb-1"
                    style={{
                      fontFamily: '"Inter", sans-serif',
                      fontSize: "16px",
                    }}
                  >
                    Phone
                  </div>
                  <a
                    href="tel:+2341234567890"
                    className="text-[#555555] dark:text-white/70 hover:text-[#B8860B] dark:hover:text-[#B8860B] transition-colors"
                    style={{
                      fontFamily: '"Inter", sans-serif',
                      fontSize: "14px",
                    }}
                  >
                    +234 123 456 7890
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-[#B8860B]/10 dark:bg-[#B8860B]/20 flex items-center justify-center">
                    <MapPin
                      className="w-6 h-6 text-[#B8860B]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <div>
                  <div
                    className="font-semibold text-[#1B365D] dark:text-white/90 mb-1"
                    style={{
                      fontFamily: '"Inter", sans-serif',
                      fontSize: "16px",
                    }}
                  >
                    Office Location
                  </div>
                  <p
                    className="text-[#555555] dark:text-white/70"
                    style={{
                      fontFamily: '"Inter", sans-serif',
                      fontSize: "14px",
                      lineHeight: 1.6,
                    }}
                  >
                    Lagos, Nigeria
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block mb-2 font-medium text-[#1B365D] dark:text-white/90"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "14px",
                  }}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-white/20 rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1B365D] dark:text-white/90 
                           focus:outline-none focus:ring-2 focus:ring-[#B8860B] focus:border-transparent transition-all"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "14px",
                  }}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 font-medium text-[#1B365D] dark:text-white/90"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "14px",
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-white/20 rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1B365D] dark:text-white/90 
                           focus:outline-none focus:ring-2 focus:ring-[#B8860B] focus:border-transparent transition-all"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "14px",
                  }}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block mb-2 font-medium text-[#1B365D] dark:text-white/90"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "14px",
                  }}
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-white/20 rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1B365D] dark:text-white/90 
                           focus:outline-none focus:ring-2 focus:ring-[#B8860B] focus:border-transparent transition-all"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "14px",
                  }}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block mb-2 font-medium text-[#1B365D] dark:text-white/90"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "14px",
                  }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-white/20 rounded-lg bg-white dark:bg-[#1E1E1E] text-[#1B365D] dark:text-white/90 
                           focus:outline-none focus:ring-2 focus:ring-[#B8860B] focus:border-transparent transition-all resize-none"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "14px",
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full px-8 py-3 bg-[#B8860B] text-white rounded-full transition-all duration-200 ease-in-out
                         hover:bg-[#9A6F09] disabled:bg-gray-400 disabled:cursor-not-allowed
                         active:bg-[#7D5907] active:scale-95 
                         focus:outline-none focus:ring-2 focus:ring-[#B8860B] focus:ring-opacity-40 focus:ring-offset-2"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 600,
                  fontSize: "14px",
                  letterSpacing: "0.5px",
                }}
              >
                {status === "sending"
                  ? "SENDING..."
                  : status === "success"
                    ? "MESSAGE SENT!"
                    : "SEND MESSAGE"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
