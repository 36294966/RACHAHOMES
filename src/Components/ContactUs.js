import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

function ContactUs() {
  // Format phone number for WhatsApp (remove leading 0, add country code)
  const phoneNumber = "254727484317"; // 0727484317 without the leading 0
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated circles with visible movement */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-30 animate-bounce-slow"></div>
        <div className="absolute top-10 right-20 w-56 h-56 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full opacity-40 animate-bounce-slow animation-delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-gradient-to-r from-green-400 to-teal-400 rounded-full opacity-25 animate-bounce-slow animation-delay-2000"></div>

        {/* Floating dots animation */}
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-yellow-400 rounded-full animate-float-1"></div>
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-blue-400 rounded-full animate-float-2"></div>
        <div className="absolute bottom-1/4 left-1/3 w-5 h-5 bg-purple-400 rounded-full animate-float-3"></div>
        <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-pink-400 rounded-full animate-float-4"></div>

        {/* Pulsing rings */}
        <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-48 h-48 border-4 border-blue-300 border-opacity-30 rounded-full animate-ping-slow"></div>
        </div>

        {/* Moving lines */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-move-line"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-move-line animation-delay-1500"></div>
      </div>

      {/* Main contact card with floating animation */}
      <div className="w-full max-w-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 text-white rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 mx-auto transition-all duration-500 transform hover:scale-105 hover:shadow-3xl border-4 border-white relative z-10 animate-float-card">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-yellow-300 drop-shadow-lg animate-pulse-text">
          Contact Information
        </h2>

        {/* Contact Details List */}
        <div className="space-y-6">
          {/* Phone Number - Clickable */}
          <a
            href={`tel:+${phoneNumber}`}
            className="flex items-center space-x-4 p-4 bg-blue-500/80 rounded-xl hover:bg-blue-400 transition-all duration-300 cursor-pointer border-2 border-blue-400 hover:border-blue-300 shadow-lg hover:shadow-xl hover:transform hover:-translate-y-1 animate-slide-in-left"
          >
            <div className="bg-blue-600 p-3 rounded-lg animate-pulse-icon">
              <FaPhone className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div>
              <p className="text-lg sm:text-xl font-bold">Phone Number</p>
              <p className="text-sm sm:text-lg text-blue-100">
                +254 727 484 317
              </p>
            </div>
          </a>

          {/* Email - Clickable */}
          <a
            href="mailto:erastusngamau90@gmail.com"
            className="flex items-center space-x-4 p-4 bg-blue-500/80 rounded-xl hover:bg-blue-400 transition-all duration-300 cursor-pointer border-2 border-blue-400 hover:border-blue-300 shadow-lg hover:shadow-xl hover:transform hover:-translate-y-1 animate-slide-in-right"
          >
            <div className="bg-blue-600 p-3 rounded-lg animate-pulse-icon animation-delay-200">
              <FaEnvelope className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div>
              <p className="text-lg sm:text-xl font-bold">Email Address</p>
              <p className="text-sm sm:text-lg text-blue-100">
                erastusngamau90@gmail.com
              </p>
            </div>
          </a>

          {/* Location */}
          <div className="flex items-center space-x-4 p-4 bg-blue-500/80 rounded-xl hover:bg-blue-400 transition-all duration-300 cursor-pointer border-2 border-blue-400 hover:border-blue-300 shadow-lg hover:shadow-xl hover:transform hover:-translate-y-1 animate-slide-in-left">
            <div className="bg-blue-600 p-3 rounded-lg animate-pulse-icon animation-delay-400">
              <FaMapMarkerAlt className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div>
              <p className="text-lg sm:text-xl font-bold">Location</p>
              <p className="text-sm sm:text-lg text-blue-100">Nairobi, Kenya</p>
            </div>
          </div>

          {/* WhatsApp - Clickable */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-4 p-4 bg-green-500/80 rounded-xl hover:bg-green-400 transition-all duration-300 cursor-pointer border-2 border-green-400 hover:border-green-300 shadow-lg hover:shadow-xl hover:transform hover:-translate-y-1 animate-slide-in-right group animate-wiggle"
          >
            <div className="bg-green-600 p-3 rounded-lg group-hover:scale-110 transition-transform duration-300 animate-pulse-icon animation-delay-600">
              <FaWhatsapp className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div>
              <p className="text-lg sm:text-xl font-bold">WhatsApp</p>
              <p className="text-sm sm:text-lg text-green-100">
                +254 727 484 317
              </p>
              <p className="text-xs text-green-200 mt-1 animate-blink">
                Click to chat directly →
              </p>
            </div>
          </a>
        </div>

        {/* Additional Contact Info */}
        <div className="mt-8 p-4 bg-blue-500/50 rounded-xl border-2 border-blue-400 animate-fade-in">
          <p className="text-center text-yellow-300 font-semibold text-lg animate-pulse-slow">
            📞 We're available 24/7 for your inquiries!
          </p>
          <p className="text-center text-blue-100 mt-2">
            Call or WhatsApp us for immediate assistance
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <a
            href={`tel:+${phoneNumber}`}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg text-center transition-all duration-300 hover:scale-105 animate-bounce-slow-button"
          >
            📞 Call Now
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg text-center transition-all duration-300 hover:scale-105 animate-bounce-slow-button animation-delay-300"
          >
            💬 WhatsApp Now
          </a>
        </div>
      </div>

      {/* WhatsApp floating button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-4 md:bottom-10 md:right-6 bg-gradient-to-r from-green-500 to-green-600 text-white p-4 md:p-6 rounded-full shadow-2xl hover:bg-green-400 transition-all transform hover:scale-110 z-50 animate-float-whatsapp"
        aria-label="Chat with us on WhatsApp"
      >
        <FaWhatsapp className="text-2xl md:text-4xl" />
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-ping-fast">
          !
        </span>
      </a>

      {/* Custom styles */}
      <style jsx>{`
        /* Float animation for the main card */
        @keyframes float-card {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        /* Float animation for dots */
        @keyframes float-1 {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-40px) translateX(20px);
          }
        }

        @keyframes float-2 {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-60px) translateX(-30px);
          }
        }

        @keyframes float-3 {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-50px) translateX(40px);
          }
        }

        @keyframes float-4 {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-70px) translateX(-20px);
          }
        }

        /* Bounce animation */
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-30px);
          }
        }

        /* Slide in animations */
        @keyframes slide-in-left {
          0% {
            transform: translateX(-50px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes slide-in-right {
          0% {
            transform: translateX(50px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }

        /* Pulse animations */
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }

        @keyframes pulse-icon {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        @keyframes pulse-text {
          0%,
          100% {
            text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
          }
          50% {
            text-shadow:
              0 0 20px rgba(255, 255, 0, 0.8),
              0 0 30px rgba(255, 255, 0, 0.4);
          }
        }

        /* Ping animations */
        @keyframes ping-fast {
          0% {
            transform: scale(0.8);
            opacity: 1;
          }
          80%,
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        @keyframes ping-slow {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          70%,
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        /* Blink animation */
        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
        }

        /* Move line animation */
        @keyframes move-line {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        /* Fade in animation */
        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Wiggle animation */
        @keyframes wiggle {
          0%,
          100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(1deg);
          }
          75% {
            transform: rotate(-1deg);
          }
        }

        /* Bounce button animation */
        @keyframes bounce-slow-button {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        /* WhatsApp float animation */
        @keyframes float-whatsapp {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          25% {
            transform: translateY(-15px) scale(1.05);
          }
          75% {
            transform: translateY(5px) scale(1.02);
          }
        }

        /* Apply animations */
        .animate-float-card {
          animation: float-card 6s ease-in-out infinite;
        }

        .animate-float-1 {
          animation: float-1 8s ease-in-out infinite;
        }

        .animate-float-2 {
          animation: float-2 10s ease-in-out infinite;
        }

        .animate-float-3 {
          animation: float-3 12s ease-in-out infinite;
        }

        .animate-float-4 {
          animation: float-4 9s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out forwards;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s infinite;
        }

        .animate-pulse-icon {
          animation: pulse-icon 2s infinite;
        }

        .animate-pulse-text {
          animation: pulse-text 3s infinite;
        }

        .animate-ping-fast {
          animation: ping-fast 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-blink {
          animation: blink 1.5s infinite;
        }

        .animate-move-line {
          animation: move-line 10s linear infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
          opacity: 0;
          animation-delay: 0.5s;
        }

        .animate-wiggle {
          animation: wiggle 0.5s ease-in-out;
          animation-delay: 1s;
        }

        .animate-bounce-slow-button {
          animation: bounce-slow-button 3s ease-in-out infinite;
        }

        .animate-float-whatsapp {
          animation: float-whatsapp 4s ease-in-out infinite;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-1500 {
          animation-delay: 1.5s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}

export default ContactUs;
