import { useState, useEffect, useRef } from "react";
import {
  HomeIcon,
  MenuIcon,
  XIcon,
  CalendarIcon,
  UserIcon,
  LogoutIcon,
  EyeIcon,
  EyeOffIcon,
  PhoneIcon,
  SparklesIcon,
  ChevronUpIcon,
  KeyIcon,
} from "@heroicons/react/solid";
import { useNavigate } from "react-router-dom";
import Logo from "../Assests/logo.jpg";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("signup");
  const [showPassword, setShowPassword] = useState(false);
  const [userData, setUserData] = useState(null);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    phone: "",
  });
  const [users, setUsers] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isHoveringLogo, setIsHoveringLogo] = useState(false);
  const [logoRotation, setLogoRotation] = useState(0);
  const [currentColor, setCurrentColor] = useState(0);
  const [outwardPulse, setOutwardPulse] = useState(0);
  const [twinkleParticles, setTwinkleParticles] = useState([]);
  const logoRef = useRef(null);
  const navigate = useNavigate();

  // Logo colors for twinkling effect
  const logoColors = [
<<<<<<< HEAD
    { name: "green", value: "rgba(34, 197, 94, 0.5)" },
    { name: "blue", value: "rgba(59, 130, 246, 0.5)" },
    { name: "amber", value: "rgba(251, 191, 36, 0.5)" },
    { name: "emerald", value: "rgba(16, 185, 129, 0.5)" },
    { name: "orange", value: "rgba(249, 115, 22, 0.5)" },
=======
    { name: "blue", value: "rgba(59, 130, 246, 0.5)" },
    { name: "purple", value: "rgba(168, 85, 247, 0.5)" },
    { name: "pink", value: "rgba(236, 72, 153, 0.5)" },
    { name: "cyan", value: "rgba(34, 211, 238, 0.5)" },
    { name: "orange", value: "rgba(251, 146, 60, 0.5)" },
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a
  ];

  // Initialize twinkle particles
  useEffect(() => {
    const particles = Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.4 + 0.2,
      opacity: Math.random() * 0.3 + 0.1,
      delay: Math.random() * 4,
      colorIndex: Math.floor(Math.random() * logoColors.length),
      direction: Math.random() * 360,
      distance: Math.random() * 40 + 20,
    }));
    setTwinkleParticles(particles);
<<<<<<< HEAD
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
=======
  }, []);
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a

  // Handle scroll effect for navbar and scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Check if user is logged in on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem("userData");
    const savedUsers = localStorage.getItem("registeredUsers");

    if (savedUser) {
      const user = JSON.parse(savedUser);
      setUserData(user);
      setIsLoggedIn(true);
    }

    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
  }, []);

  // Logo animation effect and outward blinking
  useEffect(() => {
    let animationFrameId;
    let lastTime = 0;
    let colorChangeTime = 0;
    let pulseTime = 0;

    const animateLogo = (timestamp) => {
      if (!lastTime) lastTime = timestamp;
      if (!colorChangeTime) colorChangeTime = timestamp;
      if (!pulseTime) pulseTime = timestamp;

      const deltaTime = timestamp - lastTime;
      lastTime = timestamp;

      // Smooth rotation on hover
      if (isHoveringLogo) {
        setLogoRotation((prev) => (prev + deltaTime * 0.05) % 360);
      } else {
        setLogoRotation((prev) => {
          if (prev > 0 && prev < 360) {
            return prev * 0.95;
          }
          return 0;
        });
      }

      // Outward pulse effect every 2 seconds
      if (timestamp - pulseTime > 2000) {
        setOutwardPulse(1);
        setTimeout(() => setOutwardPulse(0), 800);
        pulseTime = timestamp;
      }

      // Change color every 2.5 seconds
      if (timestamp - colorChangeTime > 2500) {
        setCurrentColor((prev) => (prev + 1) % logoColors.length);
        colorChangeTime = timestamp;
      }

      // Animate twinkle particles with outward movement
      const time = timestamp * 0.001;
      setTwinkleParticles((prev) =>
        prev.map((particle) => ({
          ...particle,
          opacity:
            0.15 + Math.sin(time * particle.speed + particle.delay) * 0.2,
          colorIndex:
            Math.floor(time * particle.speed * 0.4) % logoColors.length,
          x:
            50 +
            Math.cos((particle.direction * Math.PI) / 180) *
              (particle.distance + Math.sin(time * particle.speed) * 10),
          y:
            50 +
            Math.sin((particle.direction * Math.PI) / 180) *
              (particle.distance + Math.sin(time * particle.speed) * 10),
        }))
      );

      animationFrameId = requestAnimationFrame(animateLogo);
    };

    animationFrameId = requestAnimationFrame(animateLogo);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
<<<<<<< HEAD
  }, [isHoveringLogo, logoColors.length]);
=======
  }, [isHoveringLogo]);
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a

  // Function to scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Enhanced navigation handler
  const handleNavigation = (path) => {
    setIsMenuOpen(false);
    scrollToTop();
    navigate(path);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleAuthModal = (mode = "signup") => {
    setAuthMode(mode);
    setShowAuthModal(true);
    setIsMenuOpen(false);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      phone: "",
    });
    setShowPassword(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const checkUserExists = (email) => {
    return users.some((user) => user.email === email);
  };

  const validatePassword = () => {
    if (
      authMode === "signup" &&
      formData.password !== formData.confirmPassword
    ) {
      alert("Passwords do not match!");
      return false;
    }

    if (authMode === "signup" && formData.password.length < 6) {
      alert("Password must be at least 6 characters long!");
      return false;
    }

    return true;
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();

    if (authMode === "signin") {
      const userExists = checkUserExists(formData.email);
      if (!userExists) {
        alert("No account found with this email. Please sign up first.");
        setAuthMode("signup");
        return;
      }

      const user = users.find((u) => u.email === formData.email);
      if (user && user.password === formData.password) {
        setUserData(user);
        setIsLoggedIn(true);
        localStorage.setItem("userData", JSON.stringify(user));
        closeAuthModal();
        alert(`Welcome back, ${user.firstName}!`);
      } else {
        alert("Invalid email or password. Please try again.");
      }
    } else if (authMode === "signup") {
      if (!validatePassword()) {
        return;
      }

      if (checkUserExists(formData.email)) {
        alert("An account with this email already exists. Please sign in.");
        setAuthMode("signin");
        return;
      }

      const newUser = {
        id: Date.now(),
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        fullName: `${formData.firstName} ${formData.lastName}`,
        createdAt: new Date().toISOString(),
        type: "guest", // guest/host
      };

      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      localStorage.setItem("registeredUsers", JSON.stringify(updatedUsers));

      setUserData(newUser);
      setIsLoggedIn(true);
      localStorage.setItem("userData", JSON.stringify(newUser));
      closeAuthModal();
      alert(
        `Welcome, ${newUser.firstName}! Your BNB Homes account has been created successfully.`
      );
    } else if (authMode === "forgot") {
      const userExists = checkUserExists(formData.email);
      if (!userExists) {
        alert("No account found with this email. Please sign up first.");
        setAuthMode("signup");
        return;
      }
      alert("Password reset instructions have been sent to your email!");
      setAuthMode("signin");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData(null);
    localStorage.removeItem("userData");
    setIsMenuOpen(false);
    alert("You have been logged out successfully.");
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const getUserGreeting = () => {
    if (!userData) return "Welcome!";

    if (userData.firstName) {
      return `Hi, ${userData.firstName}`;
    } else if (userData.fullName) {
      return `Hi, ${userData.fullName.split(" ")[0]}`;
    } else {
      return "Welcome!";
    }
  };

  const getShortName = () => {
    if (!userData) return "Welcome!";

    if (userData.firstName) {
      return userData.firstName.length > 6
        ? `${userData.firstName.substring(0, 6)}..`
        : userData.firstName;
    }
    return "Welcome!";
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 bg-gradient-to-r from-emerald-900 via-emerald-800 to-green-900 p-3 flex items-center justify-between z-50 transition-all duration-300 ${
          scrolled
            ? "shadow-2xl border-b-2 border-amber-300/30 py-2"
            : "shadow-xl border-b-2 border-amber-400/50 py-3"
        }`}
      >
        {/* Enhanced Circular Logo */}
        <div className="flex-shrink-0">
          <div
            className="relative group cursor-pointer"
            onClick={() => handleNavigation("/")}
            onMouseEnter={() => setIsHoveringLogo(true)}
            onMouseLeave={() => setIsHoveringLogo(false)}
            ref={logoRef}
          >
            {/* Outward blinking wave effect */}
            <div
              className="absolute -inset-8 rounded-full transition-all duration-1000"
              style={{
                background: `radial-gradient(circle at center, 
                  ${logoColors[currentColor].value} 0%,
                  ${
                    logoColors[(currentColor + 1) % logoColors.length].value
                  } 30%,
                  ${
                    logoColors[(currentColor + 2) % logoColors.length].value
                  } 60%,
                  transparent 100%)`,
                filter: "blur(25px)",
                opacity: outwardPulse * 0.6,
                transform: `scale(${1 + outwardPulse * 0.5})`,
              }}
            ></div>

            {/* Continuous outward spreading rings */}
            <div
              className="absolute -inset-6 rounded-full border-4"
              style={{
                borderColor: logoColors[currentColor].value,
                opacity: 0.3,
                animation:
                  "ripple-out 3s cubic-bezier(0, 0.2, 0.8, 1) infinite",
              }}
            ></div>

            <div
              className="absolute -inset-8 rounded-full border-4"
              style={{
                borderColor:
                  logoColors[(currentColor + 2) % logoColors.length].value,
                opacity: 0.2,
                animation:
                  "ripple-out 3s cubic-bezier(0, 0.2, 0.8, 1) infinite 0.5s",
              }}
            ></div>

            <div
              className="absolute -inset-10 rounded-full border-4"
              style={{
                borderColor:
                  logoColors[(currentColor + 4) % logoColors.length].value,
                opacity: 0.1,
                animation:
                  "ripple-out 3s cubic-bezier(0, 0.2, 0.8, 1) infinite 1s",
              }}
            ></div>

            {/* Logo container - Circular with enhanced visibility */}
            <div
<<<<<<< HEAD
              className={`relative bg-gradient-to-br from-emerald-600 via-green-600 to-amber-500 p-1.5 rounded-full transition-all duration-500 ${
=======
              className={`relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-1.5 rounded-full transition-all duration-500 ${
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a
                isHoveringLogo ? "scale-110" : "scale-100"
              }`}
            >
              {/* Inner rotating gradient with enhanced brightness */}
              <div
                className="absolute inset-0 rounded-full transition-all duration-3000"
                style={{
                  background: `conic-gradient(from ${logoRotation}deg, 
<<<<<<< HEAD
                    rgba(16, 185, 129, 0.7) 0deg,
                    rgba(34, 197, 94, 0.7) 90deg,
                    rgba(251, 191, 36, 0.7) 180deg,
                    rgba(249, 115, 22, 0.7) 270deg,
                    rgba(16, 185, 129, 0.7) 360deg)`,
=======
                    rgba(59, 130, 246, 0.7) 0deg,
                    rgba(168, 85, 247, 0.7) 90deg,
                    rgba(236, 72, 153, 0.7) 180deg,
                    rgba(34, 211, 238, 0.7) 270deg,
                    rgba(59, 130, 246, 0.7) 360deg)`,
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a
                }}
              ></div>

              {/* Logo image container - Circular with enhanced visibility */}
              <div className="relative bg-gradient-to-b from-white to-gray-100 rounded-full overflow-hidden w-40 h-40 flex items-center justify-center p-1">
                {/* Enhanced background with color cycle for better text visibility */}
                <div
                  className="absolute inset-0 rounded-full transition-all duration-2000"
                  style={{
                    background: `radial-gradient(circle at center, 
                      ${logoColors[currentColor].value} 0%,
                      ${
                        logoColors[(currentColor + 1) % logoColors.length].value
                      } 50%,
                      transparent 80%)`,
                    opacity: 0.4,
                  }}
                ></div>

                {/* Logo image - Full size with enhanced visibility */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={Logo}
<<<<<<< HEAD
                    alt="BNB Homes Logo"
=======
                    alt="ErastusFX Logo"
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a
                    className={`w-full h-full object-contain transition-all duration-700 ${
                      isHoveringLogo ? "scale-110" : "scale-100"
                    }`}
                    style={{
                      filter:
                        "brightness(1.2) contrast(1.3) saturate(1.4) drop-shadow(0 0 12px rgba(255,255,255,0.4))",
                      transformOrigin: "center center",
                    }}
                  />

                  {/* Inner glow overlay for text enhancement */}
                  <div
                    className="absolute inset-0 rounded-full transition-all duration-1000"
                    style={{
                      background: `radial-gradient(circle at center, 
                        rgba(255, 255, 255, 0.3) 0%,
                        rgba(255, 255, 255, 0.15) 40%,
                        transparent 70%)`,
                      mixBlendMode: "overlay",
                    }}
                  ></div>
                </div>

                {/* Enhanced shimmer effect */}
                <div
                  className="absolute inset-0 rounded-full transition-all duration-4000"
                  style={{
                    background: `linear-gradient(90deg, 
                      transparent 20%, 
                      rgba(255,255,255,0.4) 50%, 
                      transparent 80%)`,
                    transform: `translateX(-100%) rotate(${logoRotation}deg)`,
                    animation: isHoveringLogo
                      ? "shimmer 2.5s infinite"
                      : "none",
                    opacity: 0.4,
                  }}
                ></div>
              </div>
            </div>

<<<<<<< HEAD
            {/* Enhanced BNB badge - Larger and more attractive */}
=======
            {/* Enhanced FX badge - Larger and more attractive */}
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a
            <div
              className={`absolute -top-3 -right-3 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl border-3 border-white/90 transition-all duration-300 ${
                isHoveringLogo ? "scale-115 rotate-15 shadow-3xl" : "scale-100"
              }`}
              style={{
                background: `linear-gradient(135deg, 
                  ${logoColors[currentColor].value}, 
                  ${logoColors[(currentColor + 1) % logoColors.length].value})`,
                boxShadow: `0 0 25px ${logoColors[currentColor].value}`,
              }}
            >
              {/* Text container with enhanced styling */}
              <div className="flex items-center justify-center w-full h-full p-2.5">
                <span className="text-base font-black text-white leading-none tracking-tighter drop-shadow-[0_3px_3px_rgba(0,0,0,0.6)]">
<<<<<<< HEAD
                  BNB
=======
                  FX
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a
                </span>
              </div>
              {/* Enhanced badge glow */}
              <div
                className="absolute inset-0 rounded-full blur-lg transition-opacity duration-1000"
                style={{
                  background: `radial-gradient(circle at center, 
                    ${logoColors[currentColor].value} 0%,
                    ${
                      logoColors[(currentColor + 1) % logoColors.length].value
                    } 50%,
                    transparent 80%)`,
                  opacity: 0.6,
                  animation: "pulse-strong 2s ease-in-out infinite",
                }}
              ></div>

              {/* Badge border glow */}
              <div
                className="absolute -inset-1 rounded-full blur-sm"
                style={{
                  background: `conic-gradient(from 0deg, 
                    ${logoColors[currentColor].value},
                    ${logoColors[(currentColor + 2) % logoColors.length].value},
                    ${logoColors[(currentColor + 4) % logoColors.length].value},
                    ${logoColors[currentColor].value})`,
                  opacity: 0.5,
                  animation: "spin 4s linear infinite",
                }}
              ></div>
            </div>

            {/* Multiple twinkling particles moving outward */}
            {twinkleParticles.map((particle) => (
              <div
                key={particle.id}
                className="absolute rounded-full"
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                  backgroundColor: logoColors[particle.colorIndex].value,
                  filter: "blur(1.5px)",
                  transform: `translate(-50%, -50%)`,
                  opacity: particle.opacity,
                  animation: `twinkle-out ${
                    1.5 + particle.speed
                  }s ease-in-out infinite ${particle.delay}s`,
                  boxShadow: `0 0 ${particle.size * 2}px ${
                    logoColors[particle.colorIndex].value
                  }`,
                }}
              />
            ))}

            {/* Enhanced orbiting elements with outward spread */}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  left: "50%",
                  top: "50%",
                  width: "3px",
                  height: "3px",
                  backgroundColor: logoColors[i % logoColors.length].value,
                  opacity: 0.6,
                  transform: `
                    translate(-50%, -50%) 
                    rotate(${i * 36 + logoRotation * 0.2}deg) 
                    translateX(${isHoveringLogo ? "90px" : "85px"}) 
                    rotate(${-(i * 36 + logoRotation * 0.2)}deg)
                  `,
                  transition: "all 0.6s ease",
                  animation: `orbit-out ${4 + i * 0.4}s linear infinite`,
                  boxShadow: `0 0 8px ${
                    logoColors[i % logoColors.length].value
                  }`,
                }}
              />
            ))}

            {/* Central sparkle effect */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                animation: outwardPulse ? "sparkle 0.8s ease-out" : "none",
              }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: logoColors[currentColor].value,
                  boxShadow: `0 0 20px 10px ${logoColors[currentColor].value}`,
                  opacity: outwardPulse * 0.7,
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden z-50">
          <button
            onClick={toggleMenu}
            className="text-white focus:outline-none p-3 hover:bg-amber-500/30 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-amber-400/30 backdrop-blur-sm"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <XIcon className="w-6 h-6 text-white" />
            ) : (
              <MenuIcon className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:space-x-2 lg:space-x-3">
          {/* Home - Amber Theme */}
          <button
            onClick={() => handleNavigation("/")}
            className="flex items-center space-x-2 px-4 py-3 cursor-pointer bg-gradient-to-r from-amber-500/90 to-amber-600/90 hover:from-amber-600 hover:to-amber-700 rounded-2xl transition-all duration-300 group border-2 border-amber-400/70 shadow-lg hover:shadow-xl backdrop-blur-sm"
          >
            <HomeIcon className="w-5 h-5 text-white group-hover:text-yellow-200 transition-colors" />
            <span className="text-white text-sm lg:text-base font-bold group-hover:text-yellow-200 transition-colors">
              Home
            </span>
          </button>

          {/* Book Us - Green Theme */}
          <button
            onClick={() => handleNavigation("/book-us")}
            className="flex items-center space-x-2 px-4 py-3 cursor-pointer bg-gradient-to-r from-emerald-500/90 to-emerald-600/90 hover:from-emerald-600 hover:to-emerald-700 rounded-2xl transition-all duration-300 group border-2 border-emerald-400/70 shadow-lg hover:shadow-xl backdrop-blur-sm"
          >
            <CalendarIcon className="w-5 h-5 text-white group-hover:text-emerald-200 transition-colors" />
            <span className="text-white text-sm lg:text-base font-bold group-hover:text-emerald-200 transition-colors">
              Book Us
            </span>
          </button>

          {/* Contact Us - Blue Theme */}
          <button
            onClick={() => handleNavigation("/contact-us")}
            className="flex items-center space-x-2 px-4 py-3 cursor-pointer bg-gradient-to-r from-blue-500/90 to-blue-600/90 hover:from-blue-600 hover:to-blue-700 rounded-2xl transition-all duration-300 group border-2 border-blue-400/70 shadow-lg hover:shadow-xl backdrop-blur-sm"
          >
            <PhoneIcon className="w-5 h-5 text-white group-hover:text-cyan-200 transition-colors" />
            <span className="text-white text-sm lg:text-base font-bold group-hover:text-cyan-200 transition-colors">
              Contact Us
            </span>
          </button>

          {/* Authentication Section - Desktop */}
          <div className="flex items-center space-x-2 lg:space-x-3 ml-2 lg:ml-4 pl-3 lg:pl-4 border-l-2 border-amber-400/30">
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                {/* User Greeting */}
                <div className="flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-emerald-600/80 to-green-700/80 rounded-2xl border-2 border-emerald-300/50 shadow-xl backdrop-blur-sm">
                  <UserIcon className="w-5 h-5 text-yellow-300" />
                  <span className="text-yellow-300 text-sm lg:text-base font-bold">
                    {getUserGreeting()}
                  </span>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-3 cursor-pointer bg-gradient-to-r from-red-500/90 to-red-600/90 hover:from-red-600 hover:to-red-700 rounded-2xl transition-all duration-300 group border-2 border-red-400/70 shadow-lg hover:shadow-xl backdrop-blur-sm"
                >
                  <LogoutIcon className="w-5 h-5 text-white group-hover:text-yellow-200 transition-colors" />
                  <span className="text-white text-sm lg:text-base font-bold group-hover:text-yellow-200 transition-colors">
                    Logout
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                {/* Sign In Button - Green Theme */}
                <button
                  onClick={() => handleAuthModal("signin")}
                  className="flex items-center space-x-2 px-4 py-3 cursor-pointer bg-gradient-to-r from-emerald-500/90 to-green-600/90 hover:from-emerald-600 hover:to-green-700 rounded-2xl transition-all duration-300 group border-2 border-emerald-400/70 shadow-lg hover:shadow-xl backdrop-blur-sm"
                  title="Sign in to your account"
                >
                  <KeyIcon className="w-5 h-5 text-white group-hover:text-yellow-200 transition-colors" />
                  <span className="text-white text-sm lg:text-base font-bold group-hover:text-yellow-200 transition-colors">
                    Sign In
                  </span>
                </button>

                {/* Sign Up Button - Orange Theme */}
                <button
                  onClick={() => handleAuthModal("signup")}
                  className="bg-gradient-to-r from-orange-500 via-amber-600 to-red-500 hover:from-orange-600 hover:via-red-500 hover:to-amber-600 text-white px-5 lg:px-7 py-3 rounded-2xl transition-all duration-300 font-bold text-sm lg:text-base shadow-2xl hover:shadow-3xl border-2 border-amber-400 transform hover:scale-105 hover:rotate-1"
                >
                  Sign Up Free
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed top-0 left-0 right-0 h-[calc(100vh-80px)] mt-20 bg-gradient-to-br from-emerald-900 via-green-900 to-amber-900 z-40 flex flex-col rounded-b-3xl shadow-4xl border-b-2 border-amber-400/50 overflow-hidden">
            {/* Welcome Header */}
            <div className="px-6 py-5 text-center border-b-2 border-amber-400/30 bg-gradient-to-r from-emerald-900/80 to-green-900/80 backdrop-blur-sm">
              <div className="flex items-center justify-center space-x-3 mb-3">
                {/* Enhanced Mobile Logo */}
                <div
                  className="relative group"
                  onClick={() => handleNavigation("/")}
                  onMouseEnter={() => setIsHoveringLogo(true)}
                  onMouseLeave={() => setIsHoveringLogo(false)}
                >
                  <div
                    className="absolute -inset-6 rounded-full transition-all duration-500"
                    style={{
                      background: `radial-gradient(circle at center, 
                        ${logoColors[currentColor].value} 0%,
                        ${
                          logoColors[(currentColor + 1) % logoColors.length]
                            .value
                        } 20%,
                        transparent 70%)`,
                      filter: "blur(20px)",
                      opacity: 0.4,
                    }}
                  ></div>
                  <div
<<<<<<< HEAD
                    className={`relative bg-gradient-to-br from-emerald-600 via-green-600 to-amber-500 p-1.5 rounded-full transition-all duration-500 ${
=======
                    className={`relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-1.5 rounded-full transition-all duration-500 ${
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a
                      isHoveringLogo ? "scale-105" : ""
                    }`}
                  >
                    <div className="relative bg-gradient-to-b from-white to-gray-100 rounded-full overflow-hidden w-40 h-40 flex items-center justify-center p-1">
                      <div
                        className="absolute inset-0 rounded-full transition-all duration-2000"
                        style={{
                          background: `radial-gradient(circle at center, 
                            ${logoColors[currentColor].value} 0%,
                            ${
                              logoColors[(currentColor + 1) % logoColors.length]
                                .value
                            } 50%,
                            transparent 80%)`,
                          opacity: 0.4,
                        }}
                      ></div>

                      <div className="relative w-full h-full flex items-center justify-center">
                        <img
                          src={Logo}
<<<<<<< HEAD
                          alt="BNB Homes Logo"
=======
                          alt="ErastusFX Logo"
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a
                          className={`w-full h-full object-contain cursor-pointer transition-all duration-500 
                                   group-hover:scale-110 group-hover:rotate-3`}
                          style={{
                            filter:
                              "brightness(1.2) contrast(1.3) saturate(1.4) drop-shadow(0 0 12px rgba(255,255,255,0.4))",
                            transformOrigin: "center center",
                          }}
                          onClick={() => handleNavigation("/")}
                        />

                        <div
                          className="absolute inset-0 rounded-full transition-all duration-1000"
                          style={{
                            background: `radial-gradient(circle at center, 
                              rgba(255, 255, 255, 0.3) 0%,
                              rgba(255, 255, 255, 0.15) 40%,
                              transparent 70%)`,
                            mixBlendMode: "overlay",
                          }}
                        ></div>
                      </div>

                      <div
                        className="absolute inset-0 rounded-full transition-all duration-4000"
                        style={{
                          background: `linear-gradient(90deg, 
                            transparent 20%, 
                            rgba(255,255,255,0.4) 50%, 
                            transparent 80%)`,
                          transform: `translateX(-100%) rotate(${logoRotation}deg)`,
                          animation: isHoveringLogo
                            ? "shimmer 2.5s infinite"
                            : "none",
                          opacity: 0.4,
                        }}
                      ></div>
                    </div>
                  </div>
<<<<<<< HEAD
                  {/* Mobile BNB badge */}
=======
                  {/* Mobile FX badge */}
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a
                  <div
                    className={`absolute -top-3 -right-3 w-16 h-16 rounded-full flex items-center justify-center shadow-xl border-3 border-white transition-all duration-300 ${
                      isHoveringLogo ? "scale-115 rotate-15" : ""
                    }`}
                    style={{
                      background: `linear-gradient(135deg, 
                        ${logoColors[currentColor].value}, 
                        ${
                          logoColors[(currentColor + 1) % logoColors.length]
                            .value
                        })`,
                      boxShadow: `0 0 20px ${logoColors[currentColor].value}`,
                    }}
                  >
                    <div className="flex items-center justify-center w-full h-full p-2.5">
                      <span className="text-base font-black text-white leading-none tracking-tighter drop-shadow-[0_3px_3px_rgba(0,0,0,0.6)]">
<<<<<<< HEAD
                        BNB
=======
                        FX
>>>>>>> 59a26f5f47eb2b383695d1d4575cb73818faf32a
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-amber-300">
                    BNB Homes
                  </h2>
                  <p className="text-emerald-200 text-lg mt-2">
                    Experience. Comfort. Home.
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 flex flex-col p-5 space-y-4 overflow-y-auto">
              {/* Home - Amber Theme */}
              <button
                onClick={() => handleNavigation("/")}
                className="flex items-center space-x-4 p-4 w-full bg-gradient-to-r from-amber-600/90 to-amber-700/90 hover:from-amber-700 hover:to-amber-800 rounded-xl transition-all duration-300 group border-2 border-amber-500/50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] backdrop-blur-sm"
              >
                <div className="p-3 bg-white rounded-xl group-hover:bg-yellow-100 transition-all duration-300 flex-shrink-0 shadow-md">
                  <HomeIcon className="w-6 h-6 text-amber-600" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <span className="text-xl font-bold text-white group-hover:text-yellow-200 transition-colors block">
                    Home
                  </span>
                  <p className="text-amber-200 text-sm mt-1">
                    Discover perfect homes
                  </p>
                </div>
                <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
              </button>

              {/* Book Us - Green Theme */}
              <button
                onClick={() => handleNavigation("/book-us")}
                className="flex items-center space-x-4 p-4 w-full bg-gradient-to-r from-emerald-600/90 to-emerald-700/90 hover:from-emerald-700 hover:to-emerald-800 rounded-xl transition-all duration-300 group border-2 border-emerald-500/50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] backdrop-blur-sm"
              >
                <div className="p-3 bg-white rounded-xl group-hover:bg-emerald-100 transition-all duration-300 flex-shrink-0 shadow-md">
                  <CalendarIcon className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <span className="text-xl font-bold text-white group-hover:text-emerald-200 transition-colors block">
                    Book Us
                  </span>
                  <p className="text-emerald-200 text-sm mt-1">
                    Reserve your stay
                  </p>
                </div>
                <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse"></div>
              </button>

              {/* Contact Us - Blue Theme */}
              <button
                onClick={() => handleNavigation("/contact-us")}
                className="flex items-center space-x-4 p-4 w-full bg-gradient-to-r from-blue-600/90 to-blue-700/90 hover:from-blue-700 hover:to-blue-800 rounded-xl transition-all duration-300 group border-2 border-blue-500/50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] backdrop-blur-sm"
              >
                <div className="p-3 bg-white rounded-xl group-hover:bg-cyan-100 transition-all duration-300 flex-shrink-0 shadow-md">
                  <PhoneIcon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <span className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors block">
                    Contact Us
                  </span>
                  <p className="text-blue-200 text-sm mt-1">
                    Get in touch with us
                  </p>
                </div>
                <div className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse"></div>
              </button>

              {/* Authentication Section - Mobile */}
              <div className="mt-6 space-y-4 pt-6 border-t-2 border-amber-400/30">
                {isLoggedIn ? (
                  <div className="space-y-4">
                    {/* User Greeting */}
                    <div className="flex items-center space-x-4 p-4 w-full bg-gradient-to-r from-emerald-800/50 to-green-800/50 rounded-xl border-2 border-emerald-400/30 shadow-lg backdrop-blur-sm">
                      <div className="p-3 bg-gradient-to-r from-emerald-400 to-green-400 rounded-xl flex-shrink-0 shadow-md">
                        <UserIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xl font-bold text-amber-300 block truncate">
                          {getUserGreeting()}
                        </span>
                        <span className="text-sm text-emerald-200 block truncate">
                          {userData?.email}
                        </span>
                      </div>
                    </div>

                    {/* Logout Button */}
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-4 p-4 w-full bg-gradient-to-r from-red-600/90 to-red-700/90 hover:from-red-700 hover:to-red-800 rounded-xl transition-all duration-300 group border-2 border-red-500/50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] backdrop-blur-sm"
                    >
                      <div className="p-3 bg-white rounded-xl group-hover:bg-red-100 transition-colors flex-shrink-0 shadow-md">
                        <LogoutIcon className="w-6 h-6 text-red-600" />
                      </div>
                      <span className="text-xl font-bold text-white group-hover:text-yellow-200 transition-colors">
                        Logout
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-4">
                    <button
                      onClick={() => handleAuthModal("signin")}
                      className="flex items-center space-x-4 p-4 w-full bg-gradient-to-r from-emerald-600/90 to-green-700/90 hover:from-emerald-700 hover:to-green-800 rounded-xl transition-all duration-300 group border-2 border-emerald-500/50 shadow-lg hover:shadow-xl transform hover:scale-[1.02] backdrop-blur-sm"
                    >
                      <div className="p-3 bg-white rounded-xl group-hover:bg-emerald-100 transition-colors flex-shrink-0 shadow-md">
                        <KeyIcon className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <span className="text-xl font-bold text-white group-hover:text-yellow-200 transition-colors block">
                          Sign In
                        </span>
                        <p className="text-emerald-200 text-sm mt-1">
                          Access your account
                        </p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleAuthModal("signup")}
                      className="flex items-center space-x-4 p-4 w-full bg-gradient-to-r from-amber-600 via-orange-700 to-red-600 hover:from-amber-700 hover:via-red-600 hover:to-orange-700 text-white rounded-xl transition-all duration-300 font-bold border-2 border-amber-400/70 shadow-lg hover:shadow-xl transform hover:scale-[1.02] group backdrop-blur-sm"
                    >
                      <div className="p-3 bg-white rounded-xl group-hover:bg-amber-100 transition-colors flex-shrink-0 shadow-md">
                        <SparklesIcon className="w-6 h-6 text-amber-600" />
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <span className="text-xl font-bold block">
                          Join Free Today
                        </span>
                        <p className="text-amber-200 text-sm mt-1">
                          Unlock premium features
                        </p>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              {/* Features Section */}
              <div className="mt-6 p-5 bg-gradient-to-r from-emerald-900/50 to-green-900/50 rounded-xl border-2 border-emerald-400/30 backdrop-blur-sm">
                <p className="text-amber-300 text-xl font-bold text-center mb-3">
                  ✨ Premium Features
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-2 bg-white/10 rounded-lg">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <span className="text-white text-base">
                      Luxurious Accommodations
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 bg-white/10 rounded-lg">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                    <span className="text-white text-base">
                      24/7 Customer Support
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 bg-white/10 rounded-lg">
                    <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                    <span className="text-white text-base">
                      Flexible Booking Options
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 text-center bg-gradient-to-r from-emerald-900 to-green-900 border-t-2 border-amber-400/30 backdrop-blur-sm">
              <p className="text-amber-300 text-xl font-bold mb-2">
                BNB HOMES
              </p>
              <p className="text-emerald-200 text-base">
                Your Home Away From Home © 2026
              </p>
            </div>
          </div>
        )}

        {/* Mobile Auth Buttons (when menu is closed) */}
        {!isMenuOpen && (
          <div className="md:hidden flex items-center space-x-3">
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                {/* User Greeting - Small */}
                <div className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-emerald-600/80 to-green-700/80 rounded-xl border-2 border-emerald-300/50 shadow-lg backdrop-blur-sm">
                  <UserIcon className="w-4 h-4 text-amber-300" />
                  <span className="text-amber-300 text-sm font-bold">
                    {getShortName()}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 p-2 cursor-pointer hover:bg-red-500/30 rounded-xl transition-all duration-300 border-2 border-red-400/50 shadow-lg backdrop-blur-sm"
                  aria-label="Logout"
                >
                  <LogoutIcon className="w-5 h-5 text-white" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleAuthModal("signin")}
                  className="flex items-center space-x-1 p-2 cursor-pointer hover:bg-emerald-500/30 rounded-xl transition-all duration-300 border-2 border-emerald-400/50 shadow-lg backdrop-blur-sm"
                  aria-label="Sign In"
                  title="Sign In"
                >
                  <KeyIcon className="w-5 h-5 text-white" />
                </button>
                <button
                  onClick={() => handleAuthModal("signup")}
                  className="bg-gradient-to-r from-amber-500 to-red-500 hover:from-amber-600 hover:to-red-600 text-white px-3 py-2 rounded-xl transition-all duration-300 font-bold text-sm border-2 border-amber-400 shadow-lg transform hover:scale-105"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Spacer to prevent content from going under fixed navbar */}
      <div className="h-40 md:h-44"></div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-amber-500 to-red-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-3xl z-40 transition-all duration-300 hover:scale-110 border-2 border-amber-300/50 backdrop-blur-sm"
          aria-label="Scroll to top"
        >
          <ChevronUpIcon className="w-6 h-6" />
        </button>
      )}

      {/* Authentication Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-md">
          <div className="bg-gradient-to-br from-white to-amber-50 rounded-3xl shadow-4xl w-full max-w-sm mx-auto transform transition-all duration-300 scale-95 hover:scale-100 max-h-[90vh] overflow-y-auto border-2 border-amber-300/30">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-amber-600 via-orange-700 to-red-600 p-6 rounded-t-3xl">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {authMode === "signin" && "Welcome Back!"}
                    {authMode === "signup" && "Join BNB Homes"}
                    {authMode === "forgot" && "Reset Password"}
                  </h2>
                  <p className="text-amber-200 text-sm mt-1">
                    {authMode === "signin" && "Continue your journey with us"}
                    {authMode === "signup" && "Start your perfect stay today"}
                    {authMode === "forgot" && "Recover your account access"}
                  </p>
                </div>
                <button
                  onClick={closeAuthModal}
                  className="text-white hover:text-yellow-300 transition-colors transform hover:scale-110 p-2"
                >
                  <XIcon className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <form onSubmit={handleAuthSubmit} className="space-y-5">
                {authMode === "signup" && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 text-sm border-2 border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-400 bg-white/80"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 text-sm border-2 border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-400 bg-white/80"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 text-sm border-2 border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-400 bg-white/80"
                        placeholder="+1 (123) 456-7890"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 text-sm border-2 border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-400 bg-white/80"
                    placeholder="guest@example.com"
                  />
                </div>

                {(authMode === "signin" || authMode === "signup") && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 text-sm border-2 border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-400 bg-white/80 pr-12"
                        placeholder="••••••••"
                        minLength={6}
                      />
                      <button
                        type="button"
                        onClick={togglePasswordVisibility}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-amber-600 transition-colors p-1"
                      >
                        {showPassword ? (
                          <EyeOffIcon className="w-5 h-5" />
                        ) : (
                          <EyeIcon className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    {authMode === "signup" && (
                      <p className="text-xs text-gray-600 mt-2 flex items-center">
                        <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
                        Password must be at least 6 characters
                      </p>
                    )}
                  </div>
                )}

                {authMode === "signup" && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Confirm Password *
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 text-sm border-2 border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all hover:border-amber-400 bg-white/80"
                      placeholder="••••••••"
                      minLength={6}
                    />
                  </div>
                )}

                {authMode === "signin" && (
                  <div className="flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setAuthMode("forgot")}
                      className="text-sm text-amber-600 hover:text-amber-800 font-semibold transition-colors hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-600 to-red-600 hover:from-amber-700 hover:to-red-700 text-white py-4 px-4 rounded-xl transition-all duration-300 font-bold text-base shadow-xl hover:shadow-2xl transform hover:scale-105 border-2 border-amber-500/30 mt-2"
                >
                  {authMode === "signin" && "Sign In"}
                  {authMode === "signup" && "Create Account"}
                  {authMode === "forgot" && "Reset Password"}
                </button>
              </form>

              {/* Auth Mode Toggle */}
              <div className="mt-6 text-center">
                {authMode === "signin" && (
                  <p className="text-gray-700 text-sm">
                    New to BNB Homes?{" "}
                    <button
                      type="button"
                      onClick={() => setAuthMode("signup")}
                      className="text-amber-600 hover:text-amber-800 font-bold transition-colors hover:underline"
                    >
                      Sign Up Now
                    </button>
                  </p>
                )}
                {authMode === "signup" && (
                  <p className="text-gray-700 text-sm">
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => setAuthMode("signin")}
                      className="text-amber-600 hover:text-amber-800 font-bold transition-colors hover:underline"
                    >
                      Sign In
                    </button>
                  </p>
                )}
                {authMode === "forgot" && (
                  <p className="text-gray-700 text-sm">
                    Remember your password?{" "}
                    <button
                      type="button"
                      onClick={() => setAuthMode("signin")}
                      className="text-amber-600 hover:text-amber-800 font-bold transition-colors hover:underline"
                    >
                      Back to Sign In
                    </button>
                  </p>
                )}
              </div>

              {/* Benefits Section */}
              <div className="mt-8 p-5 bg-gradient-to-r from-amber-50 to-red-50 rounded-xl border-2 border-amber-200">
                <h3 className="text-sm font-bold text-gray-800 mb-3 text-center">
                  🎯 Why Join BNB Homes?
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 p-2 hover:bg-white/50 rounded-lg transition-colors">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">
                      Luxurious Accommodations
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 hover:bg-white/50 rounded-lg transition-colors">
                    <div className="w-2 h-2 bg-amber-400 rounded-full flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">
                      Flexible Booking Options
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 hover:bg-white/50 rounded-lg transition-colors">
                    <div className="w-2 h-2 bg-red-400 rounded-full flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">
                      24/7 Customer Support
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 hover:bg-white/50 rounded-lg transition-colors">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">
                      Best Price Guarantee
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;