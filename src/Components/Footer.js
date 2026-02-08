import React, { useState, useEffect } from "react";
import {
  FaPhone,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaGoogle,
  FaTimes,
  FaCommentDots,
  FaEnvelope,
  FaHome,
  FaStar,
  FaChevronUp,
} from "react-icons/fa";

// Logo Options - Choose ONE of these:
// Option 1: Local logo file (recommended - place your logo in src/assets)
import Logo from "../Assests/logo.jpg";

// Option 2: Use a placeholder logo with luxury design
// const LogoImage = "https://i.ibb.co/8z1yW0t/luxury-logo.png";

// Option 3: Text-based logo
// const LogoImage = null; // We'll use text instead

function Footer() {
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [buttonPulse, setButtonPulse] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Toggle pulse animation every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setButtonPulse((prev) => !prev);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Handle scroll to show back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (showWhatsAppModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showWhatsAppModal]);

  // ✅ Direct WhatsApp connection
  const handleWhatsAppClick = () => {
    const phoneNumber = "25472748";
    const whatsappUrl = `https://wa.me/${phoneNumber}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCallClick = () => {
    window.location.href = "tel:+254715657800";
  };

  const handleEmailClick = () => {
    window.location.href =
      "mailto:erastusngamau90@gmail.com?subject=Booking%20Inquiry&body=Hello%20Racha%20Homes,%20I%20would%20like%20to%20inquire%20about%20your%20luxury%20homes.";
  };

  // Logo fallback function
  const handleLogoError = (e) => {
    e.target.onerror = null;
    // Create a beautiful text-based logo as fallback
    e.target.style.display = "none";
    const parent = e.target.parentElement;
    const fallbackLogo = document.createElement("div");
    fallbackLogo.className = "fallback-logo";
    fallbackLogo.innerHTML = `
      <div class="flex flex-col items-center justify-center w-full h-full">
        <span class="text-2xl font-bold bg-gradient-to-r from-gold to-yellow-300 bg-clip-text text-transparent">RACHA</span>
        <span class="text-lg font-semibold text-white">HOMES</span>
        <div class="flex mt-1">
          <span class="text-yellow-400 text-xs mx-0.5">★</span>
          <span class="text-yellow-400 text-xs mx-0.5">★</span>
          <span class="text-yellow-400 text-xs mx-0.5">★</span>
          <span class="text-yellow-400 text-xs mx-0.5">★</span>
          <span class="text-yellow-400 text-xs mx-0.5">★</span>
        </div>
      </div>
    `;
    parent.appendChild(fallbackLogo);
  };

  return (
    <>
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-32 right-8 z-40 w-12 h-12 bg-gradient-to-br from-gold via-yellow-500 to-amber-600 rounded-full flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 group"
          aria-label="Scroll to top"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent"></div>
          <FaChevronUp className="w-5 h-5 text-gray-900 font-bold" />
          <div className="absolute -inset-1 bg-gradient-to-br from-gold to-yellow-500 rounded-full blur-md opacity-20 group-hover:opacity-30 transition-opacity"></div>
        </button>
      )}

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={handleWhatsAppClick}
          className="relative group"
          aria-label="Chat on WhatsApp"
        >
          {/* Elegant glow effect */}
          <div
            className={`absolute -inset-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur-md opacity-20 group-hover:opacity-30 transition-opacity duration-500 ${
              buttonPulse ? "animate-pulse-slow" : ""
            }`}
          ></div>

          {/* Main button with refined gradient */}
          <div className="relative w-20 h-20 bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group-active:scale-95 overflow-hidden">
            {/* Inner shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent rounded-full"></div>

            {/* WhatsApp icon */}
            <div className="relative z-10">
              <FaWhatsapp className="w-10 h-10 text-white drop-shadow-md" />
            </div>

            {/* Subtle message indicator */}
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-gradient-to-r from-gold to-amber-500 rounded-full flex items-center justify-center shadow-lg animate-float border-2 border-white">
              <FaCommentDots className="w-4 h-4 text-gray-900" />
            </div>

            {/* Elegant ring animation */}
            <div className="absolute inset-0 border-2 border-white/40 rounded-full animate-ping-slow"></div>
          </div>

          {/* Refined Tooltip */}
          <div className="absolute right-full top-1/2 transform -translate-y-1/2 mr-4 bg-gradient-to-r from-gray-900/95 to-gray-800/95 backdrop-blur-sm text-white px-4 py-3 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-lg border border-gray-700 min-w-[180px]">
            <span className="text-sm font-semibold text-green-300 flex items-center">
              <FaWhatsapp className="w-4 h-4 mr-2" />
              Chat Now
            </span>
            <p className="text-xs text-gray-300 mt-1">
              Direct WhatsApp Connection
            </p>
            <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-800 rotate-45 border-r border-b border-gray-700"></div>
          </div>
        </button>
      </div>

      {/* WhatsApp Modal */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-700 animate-slideUp">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur opacity-40"></div>
                  <div className="relative w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                    <FaWhatsapp className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Let's Chat 💬
                  </h3>
                  <p className="text-emerald-300 text-sm">
                    Direct WhatsApp Connection
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowWhatsAppModal(false)}
                className="text-gray-400 hover:text-white transition-colors hover:bg-gray-700/50 p-2 rounded-full"
                aria-label="Close"
              >
                <FaTimes className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 mb-8">
              <div className="text-center">
                <p className="text-gray-300 mb-6">
                  Click below to start a direct conversation on WhatsApp
                </p>

                {/* WhatsApp Number Card */}
                <div className="bg-gradient-to-r from-gray-800/80 to-gray-900/80 rounded-xl p-6 mb-6 border border-gray-700">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                      <FaWhatsapp className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-2">
                        Direct WhatsApp Number
                      </p>
                      <div className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                        0715657800
                      </div>
                    </div>
                    <p className="text-gray-400 text-xs">
                      ✅ Opens WhatsApp directly
                    </p>
                  </div>
                </div>

                {/* Alternative Contact Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    onClick={handleCallClick}
                    className="bg-gradient-to-br from-blue-900/20 to-blue-800/10 rounded-lg p-4 hover:from-blue-900/30 hover:to-blue-800/20 cursor-pointer transition-all duration-300 transform hover:-translate-y-1 border border-blue-800/20 group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                        <FaPhone className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-blue-300 text-sm font-semibold">
                          Call
                        </p>
                        <p className="text-white">0727484317</p>
                      </div>
                    </div>
                  </div>

                  <div
                    onClick={handleEmailClick}
                    className="bg-gradient-to-br from-gold/20 to-yellow-600/10 rounded-lg p-4 hover:from-gold/30 hover:to-yellow-600/20 cursor-pointer transition-all duration-300 transform hover:-translate-y-1 border border-yellow-800/20 group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-gold to-yellow-500 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                        <FaEnvelope className="w-5 h-5 text-gray-900" />
                      </div>
                      <div>
                        <p className="text-yellow-300 text-sm font-semibold">
                          Email
                        </p>
                        <p className="text-white text-xs break-words max-w-[120px]">
                        rachahome@gmail.com
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleWhatsAppClick}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-3 shadow-lg group"
              >
                <FaWhatsapp className="w-5 h-5 group-hover:animate-bounce" />
                <span>Open WhatsApp</span>
              </button>

              <button
                onClick={() => setShowWhatsAppModal(false)}
                className="flex-1 bg-gradient-to-r from-gray-700 to-gray-800 text-white font-semibold py-3 px-6 rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] border border-gray-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Component */}
      <footer className="w-full bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-30"></div>
        
        {/* Luxury pattern overlay - Fixed SVG */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px'
        }}></div>

        {/* Upper section with contact info */}
        <div className="max-w-7xl mx-auto px-4 py-16 w-full relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Logo Section - Enhanced with luxury styling */}
            <div className="w-full lg:w-auto flex justify-center lg:justify-start">
              <div className="relative group transform transition-all duration-700 hover:scale-105">
                {/* Outer glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-gold via-yellow-500 to-amber-500 rounded-full blur-xl opacity-10 group-hover:opacity-20 transition-opacity duration-700"></div>
                
                {/* Luxury badge border */}
                <div className="absolute -inset-1 bg-gradient-to-br from-gold via-yellow-500 to-amber-600 rounded-full animate-spin-slow opacity-80"></div>
                
                {/* Main logo container */}
                <div className="relative bg-gradient-to-br from-gold via-yellow-400 to-amber-500 p-[3px] rounded-2xl shadow-2xl">
                  <div className="bg-gray-900 rounded-2xl p-4 overflow-hidden">
                    {Logo? (
                      <img
                        src={Logo}
                        alt="Racha Homes Luxury Logo"
                        className="w-36 h-36 sm:w-40 sm:h-40 object-contain cursor-pointer transition-all duration-700 
                                 group-hover:scale-110 group-hover:rotate-3 
                                 rounded-xl shadow-inner"
                        onError={handleLogoError}
                      />
                    ) : (
                      <div className="w-36 h-36 sm:w-40 sm:h-40 flex flex-col items-center justify-center p-4">
                        <FaHome className="w-16 h-16 text-gold mb-2" />
                        <span className="text-xl font-bold bg-gradient-to-r from-gold to-yellow-300 bg-clip-text text-transparent">RACHA</span>
                        <span className="text-lg font-semibold text-white">HOMES</span>
                        <div className="flex mt-2">
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className="w-3 h-3 text-yellow-400 mx-0.5" />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full flex items-center justify-center shadow-xl animate-float-slow border-2 border-gray-900">
                  <span className="text-sm font-bold text-gray-900">✨</span>
                </div>
                <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center shadow-xl animate-float-reverse border-2 border-gray-900">
                  <span className="text-xs font-bold text-gray-900">🏠</span>
                </div>
              </div>
            </div>

            {/* Contact Info Grid */}
            <div className="w-full lg:w-2/3">
              <div className="text-center mb-12">
                <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4 relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-gold via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                    Experience Luxury Living
                  </span>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-gold to-amber-500 rounded-full"></div>
                </h2>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
                  Luxury Racha Homes crafted to make you feel at home while enjoying refreshing, 
                  welcoming environments. Book with us and experience exceptional hospitality.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Phone Card */}
                <div
                  onClick={handleCallClick}
                  className="relative group transform transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/80 rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-colors cursor-pointer">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <div className="absolute -inset-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full blur opacity-20"></div>
                        <div className="relative w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center shadow-lg">
                          <FaPhone className="w-7 h-7 text-white group-hover:animate-bounce" />
                        </div>
                      </div>
                      <h3 className="font-bold text-xl text-white mb-2">Direct Call</h3>
                      <p className="text-blue-300 text-lg font-semibold mb-3">0727484317</p>
                      <p className="text-gray-400 text-sm">Instant connection for inquiries</p>
                    </div>
                  </div>
                </div>

                {/* Email Card */}
                <div
                  onClick={handleEmailClick}
                  className="relative group transform transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-gold to-amber-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/80 rounded-2xl p-6 border border-gray-700/50 hover:border-gold/50 transition-colors cursor-pointer">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <div className="absolute -inset-3 bg-gradient-to-r from-gold to-amber-500 rounded-full blur opacity-20"></div>
                        <div className="relative w-16 h-16 bg-gradient-to-r from-gold to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                          <FaEnvelope className="w-7 h-7 text-gray-900" />
                        </div>
                      </div>
                      <h3 className="font-bold text-xl text-white mb-2">Email Us</h3>
                      <p className="text-yellow-300 text-sm font-medium break-all mb-3 line-clamp-2">
                        rachahome@gmail.com
                      </p>
                      <p className="text-gray-400 text-sm">Detailed responses within hours</p>
                    </div>
                  </div>
                </div>

                {/* Location Card */}
                <div className="relative group transform transition-all duration-500 hover:-translate-y-2">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/80 rounded-2xl p-6 border border-gray-700/50 hover:border-purple-500/50 transition-colors">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <div className="absolute -inset-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur opacity-20"></div>
                        <div className="relative w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                          <FaMapMarkerAlt className="w-7 h-7 text-white group-hover:animate-spin-slow" />
                        </div>
                      </div>
                      <h3 className="font-bold text-xl text-white mb-2">Our Location</h3>
                      <p className="text-purple-300 text-lg font-semibold mb-3">Mombasa, Kenya</p>
                      <p className="text-gray-400 text-sm">Luxury Homes Headquarters</p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Card */}
                <div
                  onClick={handleWhatsAppClick}
                  className="relative group transform transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-400 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/80 rounded-2xl p-6 border border-gray-700/50 hover:border-green-500/50 transition-colors cursor-pointer">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <div className="absolute -inset-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full blur opacity-20"></div>
                        <div className="relative w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full flex items-center justify-center shadow-lg">
                          <FaWhatsapp className="w-7 h-7 text-white group-hover:animate-bounce" />
                        </div>
                      </div>
                      <h3 className="font-bold text-xl text-white mb-2">WhatsApp</h3>
                      <p className="text-green-300 text-lg font-semibold mb-3">0727484317</p>
                      <p className="text-gray-400 text-sm">✅ Direct chat with manager</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleWhatsAppClick}
                  className="group relative flex items-center justify-center space-x-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-4 px-8 rounded-full hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-2xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent transform -skew-x-12 group-hover:translate-x-48 transition-transform duration-1000"></div>
                  <FaWhatsapp className="w-6 h-6 relative z-10 group-hover:animate-wiggle" />
                  <span className="relative z-10">WhatsApp Direct</span>
                </button>

                <button
                  onClick={handleCallClick}
                  className="group relative flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-bold py-4 px-8 rounded-full hover:from-blue-600 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-2xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent transform -skew-x-12 group-hover:translate-x-48 transition-transform duration-1000"></div>
                  <FaPhone className="w-6 h-6 relative z-10 group-hover:animate-bounce" />
                  <span className="relative z-10">Call Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Section */}
        <div className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-t border-gray-700/30 text-center py-8 relative">
          {/* Decorative top border */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-gold to-transparent"></div>
          
          <div className="max-w-7xl mx-auto px-4">
            {/* Animated Copyright Text */}
            <div className="rainbow-text text-2xl sm:text-3xl font-bold mb-6 tracking-wider">
              RACHA HOMES LUXURY LIVING
            </div>

            {/* Tagline */}
            <div className="text-gray-300 text-lg mb-8">
              <p>Experience Unmatched Comfort & Elegance</p>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-gold">
                <FaMapMarkerAlt className="w-4 h-4" />
                <span>Mombasa, Kenya</span>
              </div>
              <div className="hidden sm:block text-gray-600">•</div>
              <div className="flex items-center gap-2 text-gold">
                <FaEnvelope className="w-4 h-4" />
                <span>rachahome@gmail.com</span>
              </div>
              <div className="hidden sm:block text-gray-600">•</div>
              <div className="flex items-center gap-2 text-gold">
                <FaPhone className="w-4 h-4" />
                <span>+254 727484317</span>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-gray-500 text-sm">
              <p className="mb-2">© {new Date().getFullYear()} Racha Homes Luxury Properties. All rights reserved.</p>
              <p className="text-gray-600">Powered by Dr.Erastus Coding cooperation</p>
            </div>
          </div>
        </div>

        {/* Custom CSS Animations */}
        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes float {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-10px);
            }
          }

          @keyframes float-slow {
            0%,
            100% {
              transform: translateY(0) rotate(0deg);
            }
            33% {
              transform: translateY(-8px) rotate(5deg);
            }
            66% {
              transform: translateY(6px) rotate(-5deg);
            }
          }

          @keyframes float-reverse {
            0%,
            100% {
              transform: translateY(0) rotate(0deg);
            }
            33% {
              transform: translateY(6px) rotate(-5deg);
            }
            66% {
              transform: translateY(-8px) rotate(5deg);
            }
          }

          @keyframes pulse-slow {
            0%,
            100% {
              opacity: 0.2;
            }
            50% {
              opacity: 0.3;
            }
          }

          @keyframes ping-slow {
            75%,
            100% {
              transform: scale(1.4);
              opacity: 0;
            }
          }

          @keyframes spin-slow {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes rainbow {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }

          @keyframes wiggle {
            0%,
            100% {
              transform: rotate(0deg);
            }
            25% {
              transform: rotate(-5deg);
            }
            75% {
              transform: rotate(5deg);
            }
          }

          .animate-fadeIn {
            animation: fadeIn 0.5s ease-out;
          }

          .animate-slideUp {
            animation: slideUp 0.6s ease-out;
          }

          .animate-float {
            animation: float 3s ease-in-out infinite;
          }

          .animate-float-slow {
            animation: float-slow 6s ease-in-out infinite;
          }

          .animate-float-reverse {
            animation: float-reverse 7s ease-in-out infinite;
          }

          .animate-pulse-slow {
            animation: pulse-slow 3s ease-in-out infinite;
          }

          .animate-ping-slow {
            animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
          }

          .animate-spin-slow {
            animation: spin-slow 20s linear infinite;
          }

          .animate-wiggle {
            animation: wiggle 0.5s ease-in-out;
          }

          .rainbow-text {
            background: linear-gradient(
              90deg,
              #fbbf24,
              #f59e0b,
              #d97706,
              #fde68a,
              #fcd34d,
              #fbbf24,
              #f59e0b
            );
            background-size: 300% 300%;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            animation: rainbow 5s ease infinite;
          }

          /* Gold color definition */
          .from-gold {
            --tw-gradient-from: #FFD700 var(--tw-gradient-from-position);
            --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(255, 215, 0, 0));
          }

          .via-gold {
            --tw-gradient-stops: var(--tw-gradient-from), #FFD700 var(--tw-gradient-via-position), var(--tw-gradient-to, rgba(255, 215, 0, 0));
          }

          .to-gold {
            --tw-gradient-to: #FFD700 var(--tw-gradient-to-position);
          }

          .text-gold {
            color: #FFD700;
          }

          .border-gold {
            border-color: #FFD700;
          }

          .bg-gold {
            background-color: #FFD700;
          }

          /* Text overflow handling */
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          /* Fallback logo styling */
          .fallback-logo {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          /* Mobile responsiveness */
          @media (max-width: 768px) {
            .floating-button {
              bottom: 1.5rem;
              right: 1.5rem;
            }

            .contact-grid {
              grid-template-columns: 1fr;
              gap: 1.5rem;
            }
          }

          @media (max-width: 640px) {
            .floating-button {
              bottom: 1rem;
              right: 1rem;
              transform: scale(0.9);
            }

            .footer-text {
              font-size: 0.9rem;
            }

            .email-text {
              font-size: 0.75rem;
              line-height: 1.2;
            }
          }
        `}</style>
      </footer>
    </>
  );
}

export default Footer;