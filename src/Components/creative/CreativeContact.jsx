import React, { useState } from "react";
import {
  RiMailLine,
  RiPhoneLine,
  RiWhatsappLine,
  RiSendPlaneFill,
  RiArrowDownSLine,
} from "@remixicon/react";

const CreativeContact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/08ffb4cb0307694b2e9b8cba368abb50",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _subject: `Creative Portfolio Contact: ${formData.subject}`,
            subject: formData.subject,
            message: formData.message,
            _captcha: "false",
            _template: "table",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || result.success === "false") {
        throw new Error("Unable to send message right now.");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    } catch {
      setSubmitError(
        "Couldn't send your message. Please try again in a moment."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialHandles = [
    {
      icon: RiPhoneLine,
      label: "Phone",
      value: "+91 9910526604",
      link: "tel:+919910526604",
    },
    {
      icon: RiWhatsappLine,
      label: "WhatsApp",
      value: "+91 9910526604",
      link: "https://wa.me/919910526604",
    },
    {
      icon: RiMailLine,
      label: "Email",
      value: "parasarya72@gmail.com",
      link: "mailto:parasarya72@gmail.com",
    },
  ];

  return (
    <>
      <hr className="w-4/5 mx-auto border-gray-700" />

      <section
        id="contact"
        className="w-full max-w-[100vw] overflow-x-clip bg-black text-white px-4 py-16 md:px-12 relative"
      >
        <div className="min-h-screen w-full max-w-6xl mx-auto bg-black flex flex-col items-center justify-center relative px-0 sm:px-4 py-16 md:px-12 min-w-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-200 text-center mb-4 sm:mb-6 px-1">
            Get in <span className="text-green-500">Touch.</span>
          </h2>
          <p className="text-center text-gray-400 mb-10 sm:mb-12 text-sm sm:text-base md:text-lg max-w-xl mx-auto px-2">
            Need logo design, packaging, video editing, shooting, or social
            media management? Let's talk!
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 w-full min-w-0">
            {/* Left Side */}
            <div className="flex flex-col">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 text-green-500">
                Connect With Me
              </h3>

              <div className="flex flex-col gap-8">
                {socialHandles.map((handle, index) => {
                  const Icon = handle.icon;
                  return (
                    <a
                      key={index}
                      href={handle.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 group transition-all duration-300"
                    >
                      <div className="p-4 rounded-lg text-black text-4xl tracking-wider group-hover:scale-110 transition-transform duration-300">
                        <Icon size="32px" style={{ color: "green" }} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-gray-400 text-xs sm:text-sm font-semibold uppercase tracking-wider">
                          {handle.label}
                        </h4>
                        <p className="text-white text-sm sm:text-base md:text-lg font-bold tracking-wide sm:tracking-wider break-all sm:break-normal group-hover:text-green-500 transition-colors duration-300">
                          {handle.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="mt-12 p-6 border border-gray-700 rounded-xl hover:border-green-500/50 transition-all duration-300">
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                  <span className="text-green-500 font-bold">
                    Response Time:
                  </span>{" "}
                  I typically respond within 24 hours. For urgent shoots, video
                  edits, or design turnarounds, WhatsApp is the fastest way to
                  reach me.
                </p>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex flex-col">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 text-green-500">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <input type="hidden" name="_captcha" value="false" />
                <input
                  type="text"
                  name="_honey"
                  style={{ display: "none" }}
                  tabIndex="-1"
                  autoComplete="off"
                />

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-gray-900 border border-gray-700 rounded-lg text-white text-base placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all duration-300"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-gray-900 border border-gray-700 rounded-lg text-white text-base placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all duration-300"
                />

                <div className="relative w-full">
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 sm:py-4 bg-gray-900 border border-gray-700 text-gray-400 text-base rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all duration-300 appearance-none pr-12"
                  >
                    <option value="" disabled>
                      Select Service
                    </option>
                    <option value="Logo_And_Packaging">
                      Logo Design &amp; Packaging
                    </option>
                    <option value="Graphic_Design">
                      Graphic Design &amp; Print
                    </option>
                    <option value="Video_Editing_Motion">
                      Video Editing &amp; Motion Graphics
                    </option>
                    <option value="Video_Shooting">
                      Video Shooting &amp; Production
                    </option>
                    <option value="Social_Media_Management">
                      Social Media Management
                    </option>
                  </select>
                  <RiArrowDownSLine
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none"
                    size="20px"
                  />
                </div>

                <textarea
                  name="message"
                  placeholder="Tell me about your project, timeline, and references..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-gray-900 border border-gray-700 rounded-lg text-white text-base placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all duration-300 resize-none min-h-32 sm:min-h-0"
                ></textarea>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 bg-green-500 text-black px-5 py-3 sm:px-6 sm:py-4 rounded-full font-bold text-sm sm:text-base md:text-lg hover:bg-green-600 transition-all duration-300 hover:scale-105 tracking-wide sm:tracking-wider cursor-pointer"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <RiSendPlaneFill className="text-lg" />
                </button>

                {submitted && (
                  <p className="text-green-500 font-semibold text-center text-sm sm:text-base animate-pulse px-2">
                    ✓ Message sent successfully!
                  </p>
                )}
                {submitError && (
                  <p className="text-red-400 font-semibold text-center text-sm sm:text-base px-2">
                    {submitError}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        <hr
          className="w-[90%] mx-auto"
          style={{ backgroundColor: "red", height: "1px" }}
        />
        <div className="absolute bottom-0 left-0 w-full bg-black flex items-center justify-center text-center py-3 sm:py-4 px-3 text-xs sm:text-sm md:text-base text-white/60 tracking-wide">
          &copy; {new Date().getFullYear()} Paras Arya. All rights reserved.
        </div>
      </section>
    </>
  );
};

export default CreativeContact;
