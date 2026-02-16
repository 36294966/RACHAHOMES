import React, { useState, useEffect } from "react";
import {
  FaPhone,
  FaMapMarkerAlt,
  FaWhatsapp,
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

  // ✅ Direct WhatsApp connection with correct number
  const handleWhatsAppClick = () => {
    const phoneNumber = "254727484317";
    const whatsappUrl = `https://wa.me/${phoneNumber}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCallClick = () => {
    window.location.href = "tel:+254727484317";
  };

  const handleEmailClick = () => {
    window.location.href =
      "mailto:rachahomes@gmail.com?subject=Booking%20Inquiry&body=Hello%20Racha%20BnBs,%20I%20would%20like%20to%20inquire%20about%20your%20luxury%20accommodation.";
  };

  // Logo fallback function
  const handleLogoError = (e) => {
    e.target.onerror = null;
    e.target.style.display = "none";
    const parent = e.target.parentElement;
    const fallbackLogo = document.createElement("div");
    fallbackLogo.className = "fallback-logo";
    fallbackLogo.innerHTML = `
      <div class="flex flex-col items-center justify-center w-full h-full">
        <span class="text-xl sm:text-2xl font-bold bg-gradient-to-r from-gold to-yellow-300 bg-clip-text text-transparent">RACHA</span>
        <span class="text-base sm:text-lg font-semibold text-white">BNBS</span>
        <div class="flex mt-1">
          <span class="text-yellow-400 text-[10px] sm:text-xs mx-0.5">★</span>
          <span class="text-yellow-400 text-[10px] sm:text-xs mx-0.5">★</span>
          <span class="text-yellow-400 text-[10px] sm:text-xs mx-0.5">★</span>
          <span class="text-yellow-400 text-[10px] sm:text-xs mx-0.5">★</span>
          <span class="text-yellow-400 text-[10px] sm:text-xs mx-0.5">★</span>
        </div>
      </div>
    `;
    parent.appendChild(fallbackLogo);
  };

  return (
    <>
      {/* Scroll to Top Button - Responsive */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 sm:bottom-24 md:bottom-32 right-4 sm:right-6 md:right-8 z-40 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-gold via-yellow-500 to-amber-600 rounded-full flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 group"
          aria-label="Scroll to top"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent"></div>
          <FaChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900 font-bold" />
          <div className="absolute -inset-1 bg-gradient-to-br from-gold to-yellow-500 rounded-full blur-md opacity-20 group-hover:opacity-30 transition-opacity"></div>
        </button>
      )}

      {/* Floating WhatsApp Button - Responsive */}
      <div className="fixed bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 z-50">
        <button
          onClick={handleWhatsAppClick}
          className="relative group"
          aria-label="Chat on WhatsApp"
        >
          {/* Elegant glow effect */}
          <div
            className={`absolute -inset-2 sm:-inset-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur-md opacity-20 group-hover:opacity-30 transition-opacity duration-500 ${
              buttonPulse ? "animate-pulse-slow" : ""
            }`}
          ></div>

          {/* Main button with refined gradient - Responsive sizes */}
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group-active:scale-95 overflow-hidden">
            {/* Inner shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent rounded-full"></div>

            {/* WhatsApp icon - Responsive */}
            <div className="relative z-10">
              <FaWhatsapp className="w-6 h-6 sm:w-7 sm:h-7 md:w-10 md:h-10 text-white drop-shadow-md" />
            </div>

            {/* Subtle message indicator - Responsive */}
            <div className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-r from-gold to-amber-500 rounded-full flex items-center justify-center shadow-lg animate-float border-2 border-white">
              <FaCommentDots className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 text-gray-900" />
            </div>

            {/* Elegant ring animation */}
            <div className="absolute inset-0 border-2 border-white/40 rounded-full animate-ping-slow"></div>
          </div>

          {/* Refined Tooltip - Hidden on small screens */}
          <div className="hidden lg:block absolute right-full top-1/2 transform -translate-y-1/2 mr-4 bg-gradient-to-r from-gray-900/95 to-gray-800/95 backdrop-blur-sm text-white px-4 py-3 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-lg border border-gray-700 min-w-[180px]">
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

      {/* WhatsApp Modal - Responsive */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4 animate-fadeIn">
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-4 sm:p-6 md:p-8 max-w-[95%] sm:max-w-md w-full shadow-2xl border border-gray-700 animate-slideUp">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-4 sm:mb-6 md:mb-8">
              <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
                <div className="relative">
                  <div className="absolute -inset-1 sm:-inset-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur opacity-40"></div>
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                    <FaWhatsapp className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Let's Chat 💬
                  </h3>
                  <p className="text-emerald-300 text-xs sm:text-sm">
                    Direct WhatsApp Connection
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowWhatsAppModal(false)}
                className="text-gray-400 hover:text-white transition-colors hover:bg-gray-700/50 p-1.5 sm:p-2 rounded-full"
                aria-label="Close"
              >
                <FaTimes className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-4 sm:space-y-5 md:space-y-6 mb-4 sm:mb-6 md:mb-8">
              <div className="text-center">
                <p className="text-gray-300 text-sm sm:text-base mb-4 sm:mb-5 md:mb-6">
                  Click below to start a direct conversation on WhatsApp
                </p>

                {/* WhatsApp Number Card */}
                <div className="bg-gradient-to-r from-gray-800/80 to-gray-900/80 rounded-xl p-4 sm:p-5 md:p-6 mb-4 sm:mb-5 md:mb-6 border border-gray-700">
                  <div className="flex flex-col items-center space-y-2 sm:space-y-3 md:space-y-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                      <FaWhatsapp className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs sm:text-sm mb-1 sm:mb-2">
                        Direct WhatsApp Number
                      </p>
                      <div className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                        +254 727 484 317
                      </div>
                    </div>
                    <p className="text-gray-400 text-[10px] sm:text-xs">
                      ✅ Opens WhatsApp directly
                    </p>
                  </div>
                </div>

                {/* Alternative Contact Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div
                    onClick={handleCallClick}
                    className="bg-gradient-to-br from-blue-900/20 to-blue-800/10 rounded-lg p-3 sm:p-4 hover:from-blue-900/30 hover:to-blue-800/20 cursor-pointer transition-all duration-300 transform hover:-translate-y-1 border border-blue-800/20 group"
                  >
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                        <FaPhone className="w-4 h-4 sm:w-[18px] sm:h-[18px] md:w-5 md:h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-blue-300 text-xs sm:text-sm font-semibold">
                          Call
                        </p>
                        <p className="text-white text-xs sm:text-sm">+254 727 484 317</p>
                      </div>
                    </div>
                  </div>

                  <div
                    onClick={handleEmailClick}
                    className="bg-gradient-to-br from-gold/20 to-yellow-600/10 rounded-lg p-3 sm:p-4 hover:from-gold/30 hover:to-yellow-600/20 cursor-pointer transition-all duration-300 transform hover:-translate-y-1 border border-yellow-800/20 group"
                  >
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-gradient-to-r from-gold to-yellow-500 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                        <FaEnvelope className="w-4 h-4 sm:w-[18px] sm:h-[18px] md:w-5 md:h-5 text-gray-900" />
                      </div>
                      <div>
                        <p className="text-yellow-300 text-xs sm:text-sm font-semibold">
                          Email
                        </p>
                        <p className="text-white text-[10px] sm:text-xs break-words max-w-[100px] sm:max-w-[120px]">
                          rachahome@gmail.com
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={handleWhatsAppClick}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 sm:space-x-3 shadow-lg group text-sm sm:text-base"
              >
                <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-bounce" />
                <span>Open WhatsApp</span>
              </button>

              <button
                onClick={() => setShowWhatsAppModal(false)}
                className="flex-1 bg-gradient-to-r from-gray-700 to-gray-800 text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] border border-gray-600 text-sm sm:text-base"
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
          backgroundSize: '60px 60px sm:80px 80px md:100px 100px'
        }}></div>

        {/* Upper section with contact info - Responsive padding */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 w-full relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 md:gap-12">
            {/* Logo Section - Enhanced with luxury styling - Responsive */}
            <div className="w-full lg:w-auto flex justify-center lg:justify-start">
              <div className="relative group transform transition-all duration-700 hover:scale-105">
                {/* Outer glow */}
                <div className="absolute -inset-2 sm:-inset-3 md:-inset-4 bg-gradient-to-r from-gold via-yellow-500 to-amber-500 rounded-full blur-lg md:blur-xl opacity-10 group-hover:opacity-20 transition-opacity duration-700"></div>
                
                {/* Luxury badge border */}
                <div className="absolute -inset-0.5 sm:-inset-1 bg-gradient-to-br from-gold via-yellow-500 to-amber-600 rounded-full animate-spin-slow opacity-80"></div>
                
                {/* Main logo container - Responsive sizing */}
                <div className="relative bg-gradient-to-br from-gold via-yellow-400 to-amber-500 p-[2px] sm:p-[3px] rounded-xl sm:rounded-2xl shadow-2xl">
                  <div className="bg-gray-900 rounded-xl sm:rounded-2xl p-2 sm:p-3 md:p-4 overflow-hidden">
                    {Logo ? (
                      <img
                        src={Logo}
                        alt="Racha BnBs Luxury Logo"
                        className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 xl:w-40 xl:h-40 object-contain cursor-pointer transition-all duration-700 
                                 group-hover:scale-110 group-hover:rotate-3 
                                 rounded-lg sm:rounded-xl shadow-inner"
                        onError={handleLogoError}
                      />
                    ) : (
                      <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 xl:w-40 xl:h-40 flex flex-col items-center justify-center p-2 sm:p-3 md:p-4">
                        <FaHome className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 text-gold mb-1 sm:mb-2" />
                        <span className="text-lg sm:text-xl md:text-2xl lg:text-2xl xl:text-3xl font-bold bg-gradient-to-r from-gold to-yellow-300 bg-clip-text text-transparent">RACHA</span>
                        <span className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl font-semibold text-white">BNBS</span>
                        <div className="flex mt-1 sm:mt-2">
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 text-yellow-400 mx-0.5" />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Decorative elements - Responsive */}
                <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 md:-top-4 md:-right-4 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full flex items-center justify-center shadow-xl animate-float-slow border-2 border-gray-900">
                  <span className="text-[10px] sm:text-xs md:text-sm font-bold text-gray-900">✨</span>
                </div>
                <div className="absolute -bottom-2 -left-2 sm:-bottom-3 sm:-left-3 md:-bottom-4 md:-left-4 w-5 h-5 sm:w-7 sm:h-7 md:w-9 md:h-9 lg:w-10 lg:h-10 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center shadow-xl animate-float-reverse border-2 border-gray-900">
                  <span className="text-[8px] sm:text-[10px] md:text-xs font-bold text-gray-900">🏠</span>
                </div>
              </div>
            </div>

            {/* Contact Info Grid */}
            <div className="w-full lg:w-2/3">
              <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 sm:mb-3 md:mb-4 relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-gold via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                    Experience Luxury Living
                  </span>
                  <div className="absolute -bottom-1 sm:-bottom-2 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 md:w-24 h-0.5 sm:h-1 bg-gradient-to-r from-gold to-amber-500 rounded-full"></div>
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed px-2 sm:px-4">
                  Luxury Racha BnBs crafted to make you feel at home while enjoying refreshing, 
                  welcoming environments. Book with us and experience exceptional hospitality.
                </p>
              </div>

              <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
                {/* Phone Card */}
                <div
                  onClick={handleCallClick}
                  className="relative group transform transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl sm:rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/80 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 border border-gray-700/50 hover:border-blue-500/50 transition-colors cursor-pointer">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-2 sm:mb-3 md:mb-4">
                        <div className="absolute -inset-1.5 sm:-inset-2 md:-inset-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full blur opacity-20"></div>
                        <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center shadow-lg">
                          <FaPhone className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-white group-hover:animate-bounce" />
                        </div>
                      </div>
                      <h3 className="font-bold text-sm sm:text-base md:text-lg lg:text-xl text-white mb-1 sm:mb-2">Direct Call</h3>
                      <p className="text-blue-300 text-xs sm:text-sm md:text-base lg:text-lg font-semibold mb-1 sm:mb-2 md:mb-3">+254 727 484 317</p>
                      <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm">Instant connection</p>
                    </div>
                  </div>
                </div>

                {/* Email Card */}
                <div
                  onClick={handleEmailClick}
                  className="relative group transform transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-gold to-amber-500 rounded-xl sm:rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/80 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 border border-gray-700/50 hover:border-gold/50 transition-colors cursor-pointer">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-2 sm:mb-3 md:mb-4">
                        <div className="absolute -inset-1.5 sm:-inset-2 md:-inset-3 bg-gradient-to-r from-gold to-amber-500 rounded-full blur opacity-20"></div>
                        <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-gold to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                          <FaEnvelope className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-gray-900" />
                        </div>
                      </div>
                      <h3 className="font-bold text-sm sm:text-base md:text-lg lg:text-xl text-white mb-1 sm:mb-2">Email Us</h3>
                      <p className="text-yellow-300 text-[10px] sm:text-xs md:text-sm font-medium break-all mb-1 sm:mb-2 md:mb-3 line-clamp-2 px-1">
                        rachahomes@gmail.com
                      </p>
                      <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm">Detailed responses</p>
                    </div>
                  </div>
                </div>

                {/* Location Card */}
                <div className="relative group transform transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl sm:rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/80 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 border border-gray-700/50 hover:border-purple-500/50 transition-colors">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-2 sm:mb-3 md:mb-4">
                        <div className="absolute -inset-1.5 sm:-inset-2 md:-inset-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur opacity-20"></div>
                        <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                          <FaMapMarkerAlt className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-white group-hover:animate-spin-slow" />
                        </div>
                      </div>
                      <h3 className="font-bold text-sm sm:text-base md:text-lg lg:text-xl text-white mb-1 sm:mb-2">Location</h3>
                      <p className="text-purple-300 text-xs sm:text-sm md:text-base lg:text-lg font-semibold mb-1 sm:mb-2 md:mb-3">Mombasa, Kenya</p>
                      <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm">Bamburi Mwembeni</p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Card */}
                <div
                  onClick={handleWhatsAppClick}
                  className="relative group transform transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-400 rounded-xl sm:rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/80 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 border border-gray-700/50 hover:border-green-500/50 transition-colors cursor-pointer">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-2 sm:mb-3 md:mb-4">
                        <div className="absolute -inset-1.5 sm:-inset-2 md:-inset-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full blur opacity-20"></div>
                        <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full flex items-center justify-center shadow-lg">
                          <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-white group-hover:animate-bounce" />
                        </div>
                      </div>
                      <h3 className="font-bold text-sm sm:text-base md:text-lg lg:text-xl text-white mb-1 sm:mb-2">WhatsApp</h3>
                      <p className="text-green-300 text-xs sm:text-sm md:text-base lg:text-lg font-semibold mb-1 sm:mb-2 md:mb-3">+254 727 484 317</p>
                      <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm">✅ Direct chat</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons - Responsive */}
              <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center items-center">
                <button
                  onClick={handleWhatsAppClick}
                  className="group relative flex items-center justify-center space-x-2 sm:space-x-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-2.5 sm:py-3 md:py-4 px-4 sm:px-6 md:px-8 rounded-full hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-2xl overflow-hidden w-full xs:w-auto text-sm sm:text-base"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent transform -skew-x-12 group-hover:translate-x-48 transition-transform duration-1000"></div>
                  <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 relative z-10 group-hover:animate-wiggle" />
                  <span className="relative z-10">WhatsApp Direct</span>
                </button>

                <button
                  onClick={handleCallClick}
                  className="group relative flex items-center justify-center space-x-2 sm:space-x-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-bold py-2.5 sm:py-3 md:py-4 px-4 sm:px-6 md:px-8 rounded-full hover:from-blue-600 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-2xl overflow-hidden w-full xs:w-auto text-sm sm:text-base"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent transform -skew-x-12 group-hover:translate-x-48 transition-transform duration-1000"></div>
                  <FaPhone className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 relative z-10 group-hover:animate-bounce" />
                  <span className="relative z-10">Call Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Section - Responsive */}
        <div className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-t border-gray-700/30 text-center py-4 sm:py-5 md:py-6 lg:py-8 relative">
          {/* Decorative top border */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 sm:w-32 md:w-40 lg:w-48 h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-gold to-transparent"></div>
          
          <div className="max-w-7xl mx-auto px-3 sm:px-4">
            {/* Animated Copyright Text - Responsive */}
            <div className="rainbow-text text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 md:mb-5 lg:mb-6 tracking-wider">
              RACHA BNBS LUXURY RETREAT
            </div>

            {/* Tagline - Responsive */}
            <div className="text-gray-300 text-xs sm:text-sm md:text-base lg:text-lg mb-4 sm:mb-5 md:mb-6 lg:mb-8 px-2">
              <p>Experience Unmatched Comfort & Elegance in Mombasa</p>
            </div>

            {/* Contact Info - Responsive */}
            <div className="flex flex-col xs:flex-row flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-5 md:mb-6 px-2">
              <div className="flex items-center gap-1 sm:gap-2 text-gold text-xs sm:text-sm md:text-base">
                <FaMapMarkerAlt className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
                <span>Bamburi Mwembeni, Mombasa</span>
              </div>
              <div className="hidden xs:block text-gray-600 text-xs sm:text-sm">•</div>
              <div className="flex items-center gap-1 sm:gap-2 text-gold text-xs sm:text-sm md:text-base">
                <FaEnvelope className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
                <span className="break-all">rachahomes@gmail.com</span>
              </div>
              <div className="hidden xs:block text-gray-600 text-xs sm:text-sm">•</div>
              <div className="flex items-center gap-1 sm:gap-2 text-gold text-xs sm:text-sm md:text-base">
                <FaPhone className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
                <span>+254 727 484 317</span>
              </div>
            </div>

            {/* Copyright - UPDATED with multi-color blinking effect */}
            <div className="text-gray-500 text-[10px] sm:text-xs md:text-sm">
              <p className="mb-1 sm:mb-2">© 2026, RACHA HOMES — <span className="powered-by-text">Powered by Dr Erastus Coding Co-oporation</span></p>
              <p className="text-gray-1200 text-[16px] sm:text-[10px] md:text-xs">Where Swahili Hospitality Meets Royal Treatment</p>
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
              transform: translateY(-5px);
            }
          }

          @keyframes float-slow {
            0%,
            100% {
              transform: translateY(0) rotate(0deg);
            }
            33% {
              transform: translateY(-4px) rotate(3deg);
            }
            66% {
              transform: translateY(3px) rotate(-3deg);
            }
          }

          @keyframes float-reverse {
            0%,
            100% {
              transform: translateY(0) rotate(0deg);
            }
            33% {
              transform: translateY(3px) rotate(-3deg);
            }
            66% {
              transform: translateY(-4px) rotate(3deg);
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
              transform: scale(1.3);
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

          /* Enhanced animation for powered by text - blinking with multiple colors and extended effects */
          @keyframes multiColorBlink {
            0% {
              opacity: 0.7;
              transform: scale(1);
              color: #FFD700;
              text-shadow: 0 0 5px rgba(255, 215, 0, 0.5);
              background: linear-gradient(45deg, #FFD700, #FFA500);
              -webkit-background-clip: text;
              background-clip: text;
            }
            12% {
              opacity: 1;
              transform: scale(1.1);
              color: #FF6B6B;
              text-shadow: 0 0 15px rgba(255, 107, 107, 0.8);
              background: linear-gradient(45deg, #FF6B6B, #FF8E53);
              -webkit-background-clip: text;
              background-clip: text;
            }
            25% {
              opacity: 0.8;
              transform: scale(1.2);
              color: #4ECDC4;
              text-shadow: 0 0 20px rgba(78, 205, 196, 0.9);
              background: linear-gradient(45deg, #4ECDC4, #45B7D1);
              -webkit-background-clip: text;
              background-clip: text;
            }
            37% {
              opacity: 1;
              transform: scale(1.15);
              color: #A8E6CF;
              text-shadow: 0 0 25px rgba(168, 230, 207, 1);
              background: linear-gradient(45deg, #A8E6CF, #D4A5A5);
              -webkit-background-clip: text;
              background-clip: text;
            }
            50% {
              opacity: 0.6;
              transform: scale(1.25);
              color: #FF9AA2;
              text-shadow: 0 0 30px rgba(255, 154, 162, 1);
              background: linear-gradient(45deg, #FF9AA2, #FFB7B2);
              -webkit-background-clip: text;
              background-clip: text;
            }
            62% {
              opacity: 1;
              transform: scale(1.2);
              color: #B5EAD7;
              text-shadow: 0 0 25px rgba(181, 234, 215, 0.9);
              background: linear-gradient(45deg, #B5EAD7, #C7CEEA);
              -webkit-background-clip: text;
              background-clip: text;
            }
            75% {
              opacity: 0.9;
              transform: scale(1.3);
              color: #FFDAC1;
              text-shadow: 0 0 35px rgba(255, 218, 193, 1);
              background: linear-gradient(45deg, #FFDAC1, #E2F0CB);
              -webkit-background-clip: text;
              background-clip: text;
            }
            87% {
              opacity: 1;
              transform: scale(1.15);
              color: #FDCFE8;
              text-shadow: 0 0 20px rgba(253, 207, 232, 0.8);
              background: linear-gradient(45deg, #FDCFE8, #FEC8D8);
              -webkit-background-clip: text;
              background-clip: text;
            }
            100% {
              opacity: 0.7;
              transform: scale(1);
              color: #FFD700;
              text-shadow: 0 0 5px rgba(255, 215, 0, 0.5);
              background: linear-gradient(45deg, #FFD700, #FFA500);
              -webkit-background-clip: text;
              background-clip: text;
            }
          }

          .powered-by-text {
            display: inline-block;
            animation: multiColorBlink 3.5s ease-in-out infinite;
            font-weight: bold;
            letter-spacing: 0.5px;
            background: linear-gradient(45deg, #FFD700, #FFA500);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            position: relative;
            padding: 0 2px;
          }

          .powered-by-text::after {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: inherit;
            filter: blur(8px);
            opacity: 0.3;
            z-index: -1;
            border-radius: 4px;
            animation: glowPulse 3.5s ease-in-out infinite;
          }

          @keyframes glowPulse {
            0%, 100% {
              opacity: 0.2;
              filter: blur(4px);
            }
            50% {
              opacity: 0.6;
              filter: blur(12px);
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

          /* Extra small screen breakpoint */
          @media (min-width: 480px) {
            .xs\\:grid-cols-2 {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
            .xs\\:flex-row {
              flex-direction: row;
            }
            .xs\\:w-auto {
              width: auto;
            }
            .xs\\:block {
              display: block;
            }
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
            
            .powered-by-text {
              animation-duration: 2.5s;
            }
          }
        `}</style>
      </footer>
    </>
  );
}

export default Footer;