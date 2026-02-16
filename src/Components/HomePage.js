import React, { useState, useEffect, useRef } from "react";
import {
  Star,
  MapPin,
  Check,
  Wifi,
  Car,
  Coffee,
  Waves,
  Umbrella,
  Utensils,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  ChefHat,
  Tv,
  Sparkles,
  Crown,
  Gift,
  Wine,
  Users,
  Clock,
  Shield,
  Heart,
  Phone,
  Globe,
  Home,
  Bed,
  Sunset,
  ShoppingBag,
  BanknoteIcon,
} from "lucide-react";

// Import all your assets
import Asset1 from "../Assests/assest1.jpg";
import Asset2 from "../Assests/assest2.jpg";
import Asset3 from "../Assests/assest3.jpg";
import Asset4 from "../Assests/assest4.jpg";
import Asset5 from "../Assests/assest5.jpg";
import Asset6 from "../Assests/assest6.jpg";
import Asset7 from "../Assests/assest7.jpg";
import Asset8 from "../Assests/assest8.jpg";
import Asset9 from "../Assests/assest9.jpg";
import Asset10 from "../Assests/assest10.jpg";
import Asset11 from "../Assests/assest11.jpg";

const HomePage = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState("premium");
  const [favorite, setFavorite] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const slideRef = useRef(null);

  const propertyImages = [
    Asset1,
    Asset2,
    Asset3,
    Asset4,
    Asset5,
    Asset6,
    Asset7,
    Asset8,
    Asset9,
    Asset10,
    Asset11,
  ];

  const amenities = [
    { icon: <Wifi />, text: "High-Speed WiFi" },
    { icon: <Tv />, text: "Netflix Premium" },
    { icon: <ChefHat />, text: "Chef Services" },
    { icon: <Waves />, text: "Private Beach Access" },
    { icon: <Car />, text: "Secure Parking" },
    { icon: <Coffee />, text: "Premium Coffee Station" },
    { icon: <Umbrella />, text: "Beach Equipment" },
    { icon: <Utensils />, text: "Gourmet Kitchen" },
    { icon: <Shield />, text: "24/7 Security" },
    { icon: <Sparkles />, text: "Daily Housekeeping" },
  ];

  const nearbyLocations = [
    {
      name: "Bamburi Beach",
      distance: "5 min walk",
      description: "White sandy beaches with crystal clear waters - Just steps away from your doorstep",
      icon: "🏖️",
      highlight: "Direct Beach Access"
    },
    {
      name: "Happy Town Bamburi",
      distance: "3 min walk",
      description: "Vibrant entertainment hub with dining, shopping, and nightlife",
      icon: "🎉",
      highlight: "Entertainment Hub"
    },
    {
      name: "Naivas Supermarket",
      distance: "2 min walk",
      description: "24/7 shopping for groceries, essentials, and local products",
      icon: "🛒",
      highlight: "24/7 Shopping"
    },
    {
      name: "Equity Bank",
      distance: "2 min walk",
      description: "Full banking services with 24/7 ATM access and currency exchange",
      icon: "🏦",
      highlight: "Banking Services"
    },
    {
      name: "Cooperative Bank",
      distance: "3 min walk",
      description: "Comprehensive banking solutions and financial services",
      icon: "💰",
      highlight: "Financial Services"
    },
    {
      name: "Agha Khan Hospital",
      distance: "8 min drive",
      description: "World-class medical facility with emergency and specialist services",
      icon: "🏥",
      highlight: "Premium Healthcare"
    },
    {
      name: "Family Bank",
      distance: "4 min walk",
      description: "Convenient banking with mobile money and international services",
      icon: "💳",
      highlight: "Mobile Banking"
    },
    {
      name: "Local Markets & Shops",
      distance: "10 min walk",
      description: "Fresh produce, crafts, souvenirs, and authentic Swahili shopping",
      icon: "🛍️",
      highlight: "Local Experience"
    },
  ];

  const premiumServices = [
    {
      title: "Personal Chef Service",
      description: "Hire a professional chef to prepare authentic Swahili cuisine",
      icon: <ChefHat className="w-6 h-6" />,
      highlights: ["Custom menu", "Fresh ingredients", "Dine-in experience"],
    },
    {
      title: "Netflix Premium",
      description: "Full access to Netflix Premium with 4K streaming",
      icon: <Tv className="w-6 h-6" />,
      highlights: ["Unlimited profiles", "4K Ultra HD", "No extra charges"],
    },
    {
      title: "VIP Airport Transfer",
      description: "Luxury vehicle airport pickup and drop-off",
      icon: <Car className="w-6 h-6" />,
      highlights: ["Meet & greet", "Cold towels", "Bottled water"],
    },
    {
      title: "Beach Butler Service",
      description: "Personal attendant for beach setup and refreshments",
      icon: <Umbrella className="w-6 h-6" />,
      highlights: ["Beach setup", "Cooler with drinks", "Umbrella service"],
    },
  ];

  const guestExperienceFeatures = [
    {
      icon: <Crown />,
      title: "Royal Treatment",
      description: "Every guest is treated like royalty with personalized attention",
    },
    {
      icon: <Sparkles />,
      title: "Premium Comfort",
      description: "Luxury bedding, premium toiletries, and spa-quality amenities",
    },
    {
      icon: <Gift />,
      title: "Welcome Package",
      description: "Complimentary welcome basket with local treats and wine",
    },
    {
      icon: <Wine />,
      title: "Evening Sundowners",
      description: "Daily evening cocktails with stunning ocean views",
    },
    {
      icon: <Users />,
      title: "Concierge Service",
      description: "24/7 dedicated concierge for all your needs",
    },
    {
      icon: <Clock />,
      title: "Flexible Check-in",
      description: "Early check-in and late check-out upon availability",
    },
  ];

  // Enhanced auto-play slideshow with smooth transitions
  useEffect(() => {
    if (!autoplay || isFullscreen) return;
    
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % propertyImages.length);
        setIsTransitioning(false);
      }, 500);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [autoplay, isFullscreen, propertyImages.length]);

  const nextImage = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentImage((prev) => (prev + 1) % propertyImages.length);
      setIsTransitioning(false);
    }, 300);
  };

  const prevImage = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentImage((prev) => (prev - 1 + propertyImages.length) % propertyImages.length);
      setIsTransitioning(false);
    }, 300);
  };

  const openFullscreen = () => {
    setIsFullscreen(true);
    setAutoplay(false);
  };

  const closeFullscreen = () => {
    setIsFullscreen(false);
    setAutoplay(true);
  };

  // Fullscreen Modal Component
  const FullscreenGallery = () => (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col animate-fadeIn">
      <div className="flex justify-between items-center p-4 md:p-6 bg-black/95 backdrop-blur-sm">
        <div className="text-white font-semibold text-lg">
          <span className="text-amber-400">{currentImage + 1}</span>
          <span className="mx-3 text-white/50">|</span>
          <span>{propertyImages.length} BEAUTIFUL VIEWS</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setAutoplay(!autoplay)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${autoplay ? "bg-green-600/90 text-white" : "bg-gray-800 text-gray-200"}`}
          >
            {autoplay ? "⏸️ Auto" : "▶️ Auto"}
          </button>
          <button
            onClick={closeFullscreen}
            className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-300 hover:scale-110"
          >
            <X size={24} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 relative flex items-center justify-center">
        <button
          onClick={prevImage}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-black/60 backdrop-blur-md text-white p-4 rounded-full hover:bg-black/80 transition-all duration-300 hover:scale-110 z-10 shadow-2xl"
        >
          <ChevronLeft size={32} />
        </button>
        
        <div className="max-w-7xl max-h-[80vh] w-full h-full flex items-center justify-center p-4">
          <div className="relative w-full h-full flex items-center justify-center">
            {propertyImages.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Property view ${index + 1}`}
                className={`absolute w-full h-full object-contain transition-all duration-500 ease-out transform ${index === currentImage ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
              />
            ))}
          </div>
        </div>
        
        <button
          onClick={nextImage}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-black/60 backdrop-blur-md text-white p-4 rounded-full hover:bg-black/80 transition-all duration-300 hover:scale-110 z-10 shadow-2xl"
        >
          <ChevronRight size={32} />
        </button>
      </div>
      
      <div className="p-4 md:p-6 bg-black/95 backdrop-blur-sm">
        <div className="flex overflow-x-auto space-x-2 md:space-x-3 justify-center scrollbar-thin scrollbar-thumb-amber-600 scrollbar-track-gray-900 pb-2">
          {propertyImages.map((img, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`flex-shrink-0 w-16 md:w-20 h-12 md:h-14 rounded-lg overflow-hidden border-3 transition-all duration-300 transform hover:scale-105 ${currentImage === index ? "border-amber-500 shadow-lg scale-105" : "border-gray-700 opacity-70 hover:opacity-100 hover:border-amber-300"}`}
            >
              <img
                src={img}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-blue-50 relative overflow-hidden">
      {/* Enhanced Background decorative elements with blinking items */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Blinking circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-amber-200/30 to-transparent rounded-full -translate-x-48 -translate-y-48 animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-blue-200/20 to-transparent rounded-full translate-x-60 translate-y-60 animate-pulse-slow delay-1000"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-amber-100/30 to-blue-100/30 rounded-full blur-3xl animate-pulse-slow delay-500"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-gradient-to-l from-blue-100/20 to-amber-100/20 rounded-full blur-3xl animate-pulse-slow delay-1500"></div>
        
        {/* Beach decorative elements */}
        <div className="absolute top-20 right-10 opacity-5 rotate-12 animate-float">
          <Sunset className="w-48 h-48 text-orange-500" />
        </div>
        <div className="absolute bottom-40 left-10 opacity-5 -rotate-12 animate-float delay-1000">
          <Waves className="w-40 h-40 text-blue-500" />
        </div>
        
        {/* Additional decorative circles */}
        <div className="absolute top-32 left-1/4 opacity-10 animate-spin-slow">
          <div className="w-64 h-64 rounded-full border-4 border-amber-300/20"></div>
        </div>

        {/* Blinking decorative elements */}
        <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-gradient-to-r from-amber-300/20 to-transparent rounded-full animate-ping-slow"></div>
        <div className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-gradient-to-r from-blue-300/20 to-transparent rounded-full animate-ping-slow delay-700"></div>
        <div className="absolute top-2/3 left-2/3 w-20 h-20 bg-gradient-to-r from-green-300/15 to-transparent rounded-full animate-ping-slow delay-300"></div>
        <div className="absolute top-10 right-1/3 w-12 h-12 bg-gradient-to-r from-orange-300/15 to-transparent rounded-full animate-ping-slow delay-1200"></div>
      </div>

      {/* Enhanced Floating Action Buttons */}
      <div className="fixed right-6 bottom-6 z-50 flex flex-col gap-3 animate-slideInRight">
        <a 
          href="tel:+254727484317"
          className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 flex items-center justify-center group relative"
        >
          <Phone className="w-7 h-7" />
          <div className="absolute -top-12 right-0 bg-amber-600 text-white px-3 py-2 rounded-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Call Now
          </div>
        </a>
        
        <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 flex items-center justify-center group relative">
          <Globe className="w-7 h-7" />
          <div className="absolute -top-12 right-0 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Visit Website
          </div>
        </button>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 relative z-10">
        {/* Enhanced Property Images Gallery with Smooth Transitions - Fixed Responsive Issues */}
        <div className="mb-8 md:mb-16">
          <div className="relative h-[300px] md:h-[600px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl group border-4 border-white/30">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-blue-400/10 animate-gradient-x"></div>
            
            {/* Main Image Container with Smooth Transition - Fixed image size */}
            <div className="relative w-full h-full overflow-hidden" ref={slideRef}>
              {propertyImages.map((img, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ease-out transform ${index === currentImage ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                >
                  <img
                    src={img}
                    alt={`Property view ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ maxHeight: '100%', objectFit: 'cover' }}
                  />
                  {/* REMOVED: The dark overlay that was hiding images */}
                </div>
              ))}
            </div>
            
            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-lg text-white p-2 md:p-4 rounded-full hover:bg-white/40 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 shadow-2xl border border-white/30"
            >
              <ChevronLeft size={20} className="md:w-8 md:h-8" />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-lg text-white p-2 md:p-4 rounded-full hover:bg-white/40 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 shadow-2xl border border-white/30"
            >
              <ChevronRight size={20} className="md:w-8 md:h-8" />
            </button>
            
            {/* Favorite Button */}
            <button
              onClick={() => setFavorite(!favorite)}
              className="absolute top-4 left-4 md:top-6 md:left-6 bg-white/90 backdrop-blur-md p-2 md:p-3 rounded-xl hover:bg-white transition-all duration-300 flex items-center gap-2 shadow-2xl hover:shadow-3xl hover:scale-105"
            >
              <Heart 
                className={`w-4 h-4 md:w-6 md:h-6 ${favorite ? "fill-red-500 text-red-500 animate-heartBeat" : "text-gray-700 hover:text-red-500"}`} 
              />
            </button>
            
            {/* Fullscreen Button */}
            <button
              onClick={openFullscreen}
              className="absolute top-4 right-4 md:top-6 md:right-6 bg-gradient-to-r from-amber-600 to-amber-700 text-white p-2 md:p-4 rounded-xl hover:from-amber-700 hover:to-amber-800 transition-all duration-300 flex items-center gap-2 shadow-2xl hover:shadow-3xl hover:scale-105 group"
            >
              <Maximize2 size={16} className="md:w-6 md:h-6" />
              <span className="text-xs md:text-sm font-medium hidden sm:inline">Explore</span>
            </button>
            
            {/* Image Counter */}
            <div className="absolute bottom-16 md:bottom-24 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-md text-white px-3 md:px-6 py-1 md:py-3 rounded-full text-xs md:text-lg font-bold border border-white/30 shadow-2xl">
              <span className="text-amber-300 animate-pulse">{currentImage + 1}</span>
              <span className="mx-2 md:mx-3 text-white/50">|</span>
              <span className="text-white/90 text-xs md:text-base">{propertyImages.length} BEAUTIFUL VIEWS</span>
            </div>
            
            {/* Auto-play Toggle */}
            <div className="absolute bottom-4 left-4 md:left-6">
              <button
                onClick={() => setAutoplay(!autoplay)}
                className={`px-2 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-sm font-medium backdrop-blur-md transition-all duration-300 border shadow-lg hover:scale-105 ${autoplay ? "bg-green-600/90 text-white border-green-500" : "bg-gray-800/90 text-gray-200 border-gray-700"}`}
              >
                {autoplay ? "⏸️ ON" : "▶️ OFF"}
              </button>
            </div>
            
            {/* Thumbnail Gallery - Hidden on mobile */}
            <div className="absolute bottom-4 right-4 left-4 hidden md:block">
              <div className="flex overflow-x-auto space-x-3 scrollbar-hide pb-2">
                {propertyImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setIsTransitioning(true);
                      setTimeout(() => {
                        setCurrentImage(index);
                        setIsTransitioning(false);
                      }, 300);
                    }}
                    className={`flex-shrink-0 w-20 lg:w-24 h-12 lg:h-16 rounded-xl overflow-hidden border-4 transition-all duration-300 transform hover:scale-105 relative ${currentImage === index ? "border-amber-500 shadow-xl scale-105 ring-2 ring-amber-300 ring-opacity-50" : "border-white/40 opacity-80 hover:opacity-100 hover:border-amber-300"}`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 ${currentImage === index ? "bg-amber-500/30" : "bg-black/30"} transition-all duration-300`} />
                  </button>
                ))}
              </div>
            </div>
            
            {/* Premium Badge */}
            <div className="absolute top-4 left-16 md:top-6 md:left-20 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-2 md:px-4 py-1 md:py-3 rounded-xl shadow-2xl border border-amber-500/30 backdrop-blur-sm animate-pulse-slow">
              <div className="flex items-center">
                <Crown className="w-3 h-3 md:w-5 md:h-5 mr-1 md:mr-2" />
                <div>
                  <div className="font-bold text-[10px] md:text-sm tracking-wide">RACHA BNBS PREMIUM</div>
                  <div className="text-[8px] md:text-xs opacity-90">Bamburi Mwembeni, Mombasa</div>
                </div>
              </div>
            </div>
            
            {/* REMOVED: The large overlay card that was blocking the images */}
            {/* <div className="absolute top-8 md:top-1/3 left-1/2 -translate-x-1/2 text-center px-2 md:px-4 w-full">
              <div className="bg-gradient-to-r from-black/70 to-black/50 backdrop-blur-xl px-4 md:px-8 py-3 md:py-6 rounded-2xl md:rounded-3xl inline-block w-[95%] md:max-w-[90%] border border-white/20 shadow-2xl animate-fadeInUp">
                <h1 className="text-lg md:text-5xl lg:text-6xl font-bold text-white mb-2 md:mb-3 leading-tight bg-gradient-to-r from-amber-300 to-white bg-clip-text text-transparent">
                  Racha BnBs Luxury Retreat
                </h1>
                <p className="text-white/90 text-xs md:text-xl font-light mb-2 md:mb-4">Where Swahili Hospitality Meets Royal Treatment</p>
                <div className="flex items-center justify-center gap-1 md:gap-3 text-amber-300">
                  <Bed className="w-3 h-3 md:w-5 md:h-5 animate-bounce-slow" />
                  <span className="text-[10px] md:text-sm">Premium Accommodation • Beachfront • All-Inclusive</span>
                </div>
              </div>
            </div> */}
          </div>
        </div>

        {/* Enhanced Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2 space-y-8 md:space-y-12">
            {/* Enhanced Property Description */}
            <section className="bg-white/90 backdrop-blur-lg rounded-3xl p-4 md:p-8 shadow-2xl border border-amber-100/50 hover:border-amber-200 transition-all duration-500 animate-fadeIn">
              <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 md:mb-8">
                <div className="mb-4 md:mb-0">
                  <div className="flex items-center mb-4">
                    <div className="p-2 md:p-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl mr-3 md:mr-4 shadow-lg">
                      <Home className="w-5 h-5 md:w-7 md:h-7" />
                    </div>
                    <div>
                      <h1 className="text-xl md:text-4xl font-bold text-gray-900">
                        Racha BnBs - Your Beachfront Sanctuary
                      </h1>
                      <div className="flex items-center text-gray-600 mt-2 md:mt-3">
                        <MapPin className="w-4 h-4 md:w-6 md:h-6 mr-1 md:mr-2 text-amber-600 animate-pulse" />
                        <span className="text-sm md:text-xl font-medium">Bamburi Mwembeni, Mombasa • Steps from the Ocean</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center bg-gradient-to-r from-amber-600 to-amber-700 text-white px-3 md:px-5 py-2 md:py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <Star className="w-4 h-4 md:w-6 md:h-6 fill-white mr-1 md:mr-2" />
                  <span className="font-bold text-lg md:text-xl">4.9</span>
                  <span className="ml-2 md:ml-3 text-xs md:text-sm hidden sm:inline">(128 verified reviews)</span>
                </div>
              </div>
              
              <p className="text-gray-700 text-sm md:text-xl leading-relaxed mb-6 md:mb-8 bg-gradient-to-r from-amber-50/60 to-blue-50/60 p-4 md:p-6 rounded-2xl border border-amber-100/50">
                Welcome to Racha BnBs, where Swahili charm meets modern luxury. As a family-owned premium accommodation, 
                we believe in treating every guest like royalty. Our beachfront sanctuary offers the perfect blend of 
                authentic Kenyan hospitality and world-class amenities. From the moment you arrive, you'll experience 
                personalized attention that makes your stay truly unforgettable.
              </p>
              
              {/* Enhanced Amenities Grid */}
              <div className="mb-8 md:mb-10">
                <div className="flex items-center mb-6 md:mb-8">
                  <div className="w-8 h-1 md:w-10 md:h-2 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full mr-3 md:mr-4 animate-pulse"></div>
                  <h3 className="text-lg md:text-2xl font-bold text-gray-800">Included Premium Amenities</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
                  {amenities.map((item, index) => (
                    <div 
                      key={index} 
                      className="bg-white border border-amber-100 rounded-xl md:rounded-2xl p-3 md:p-5 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-500 hover:border-amber-300 hover:scale-105 group animate-fadeInUp"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="text-amber-600 mb-2 md:mb-3 group-hover:scale-110 transition-transform duration-300 group-hover:animate-bounce">
                        {React.cloneElement(item.icon, { className: "w-4 h-4 md:w-6 md:h-6" })}
                      </div>
                      <span className="text-xs md:text-sm font-semibold text-gray-800">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 bg-gradient-to-br from-amber-50/80 to-blue-50/80 rounded-3xl p-4 md:p-8 border border-amber-200/50 shadow-inner">
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-center">
                    <div className="p-2 md:p-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl mr-3 md:mr-4 shadow-lg">
                      <Crown className="w-4 h-4 md:w-6 md:h-6" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg md:text-xl">👑 The Racha Experience</h3>
                  </div>
                  <p className="text-gray-600 text-sm md:text-lg pl-10 md:pl-14">
                    Personalized service, premium amenities, and authentic Swahili hospitality that makes you feel at home
                  </p>
                </div>
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-center">
                    <div className="p-2 md:p-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl mr-3 md:mr-4 shadow-lg">
                      <Waves className="w-4 h-4 md:w-6 md:h-6" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg md:text-xl">🌊 Oceanfront Perfection</h3>
                  </div>
                  <p className="text-gray-600 text-sm md:text-lg pl-10 md:pl-14">
                    Wake up to ocean views and enjoy private beach access just steps from your doorstep
                  </p>
                </div>
              </div>
            </section>

            {/* Enhanced Premium Services Section */}
            <section className="bg-white/90 backdrop-blur-lg rounded-3xl p-4 md:p-8 shadow-2xl border border-blue-100/50 hover:border-blue-200 transition-all duration-500 animate-fadeIn">
              <div className="flex items-center mb-6 md:mb-10">
                <div className="p-2 md:p-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl mr-3 md:mr-5 shadow-lg">
                  <Sparkles className="w-5 h-5 md:w-7 md:h-7" />
                </div>
                <div>
                  <h2 className="text-lg md:text-3xl font-bold text-gray-900">
                    Exclusive Racha Services
                  </h2>
                  <p className="text-gray-600 text-sm md:text-base">Tailored experiences for your perfect stay</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {premiumServices.map((service, index) => (
                  <div
                    key={index}
                    className="group bg-gradient-to-br from-white to-gray-50/80 rounded-3xl p-4 md:p-7 border border-gray-200 hover:border-amber-400 hover:shadow-2xl transition-all duration-500 relative overflow-hidden animate-fadeInUp"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="absolute top-0 right-0 w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-amber-500/10 to-blue-500/10 rounded-full -translate-y-8 translate-x-8 md:-translate-y-12 md:translate-x-12 group-hover:scale-125 transition-transform duration-700"></div>
                    <div className="relative z-10">
                      <div className="flex items-start mb-4 md:mb-5">
                        <div className="p-2 md:p-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl md:rounded-2xl mr-3 md:mr-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                          {React.cloneElement(service.icon, { className: "w-4 h-4 md:w-6 md:h-6" })}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 text-base md:text-xl">{service.title}</h3>
                          <div className="text-amber-600 font-semibold mt-1 md:mt-2 text-sm md:text-base flex items-center">
                            <Check className="w-3 h-3 md:w-5 md:h-5 mr-1 md:mr-2" />
                            Available on Request
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm md:text-lg mb-4 md:mb-5">{service.description}</p>
                      <div className="flex flex-wrap gap-2 md:gap-3">
                        {service.highlights.map((highlight, idx) => (
                          <span key={idx} className="px-2 md:px-4 py-1 md:py-2 bg-gradient-to-r from-amber-100 to-amber-50 text-amber-800 text-xs md:text-sm rounded-full font-medium border border-amber-200">
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 md:mt-10 p-4 md:p-7 bg-gradient-to-r from-blue-50/80 to-amber-50/80 rounded-3xl border border-blue-200/50 shadow-inner">
                <div className="flex items-center">
                  <div className="p-2 md:p-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl md:rounded-2xl mr-3 md:mr-5 shadow-lg">
                    <Tv className="w-5 h-5 md:w-8 md:h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base md:text-xl">Netflix Premium - Complimentary</h3>
                    <p className="text-gray-600 text-sm md:text-lg">
                      All Racha guests enjoy unlimited Netflix Premium streaming on our Smart TVs. 
                      No login needed - entertainment at your fingertips!
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Enhanced Guest Experience Features */}
            <section className="bg-white/90 backdrop-blur-lg rounded-3xl p-4 md:p-8 shadow-2xl border border-amber-100/50 hover:border-amber-200 transition-all duration-500 animate-fadeIn">
              <div className="text-center mb-8 md:mb-12">
                <div className="inline-flex p-3 md:p-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-3xl mb-6 md:mb-8 shadow-2xl animate-bounce-slow">
                  <Crown className="w-6 h-6 md:w-10 md:h-10" />
                </div>
                <h2 className="text-xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
                  The Racha Promise: Royal Treatment Guaranteed
                </h2>
                <p className="text-gray-600 text-sm md:text-xl max-w-2xl mx-auto">
                  We don't just host guests - we welcome family. Experience hospitality that goes beyond expectations.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {guestExperienceFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="group text-center p-4 md:p-7 bg-gradient-to-b from-white to-amber-50/80 rounded-3xl border border-amber-100 hover:border-amber-300 hover:shadow-2xl transition-all duration-500 relative overflow-hidden animate-fadeInUp"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-blue-500/0 group-hover:from-amber-500/5 group-hover:to-blue-500/5 transition-all duration-700"></div>
                    <div className="relative z-10">
                      <div className="inline-flex p-3 md:p-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-3xl mb-3 md:mb-5 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                        {React.cloneElement(feature.icon, { className: "w-5 h-5 md:w-6 md:h-6" })}
                      </div>
                      <h3 className="font-bold text-gray-900 text-base md:text-xl mb-2 md:mb-4">{feature.title}</h3>
                      <p className="text-gray-600 text-xs md:text-base">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Enhanced Nearby Locations Section */}
            <section className="bg-white/90 backdrop-blur-lg rounded-3xl p-4 md:p-8 shadow-2xl border border-blue-100/50 hover:border-blue-200 transition-all duration-500 animate-fadeIn">
              <div className="flex items-center mb-6 md:mb-10">
                <div className="p-2 md:p-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl mr-3 md:mr-5 shadow-lg">
                  <MapPin className="w-5 h-5 md:w-7 md:h-7" />
                </div>
                <div>
                  <h2 className="text-lg md:text-3xl font-bold text-gray-900">
                    Prime Location: Everything Within Walking Distance
                  </h2>
                  <p className="text-gray-600 text-sm md:text-base">
                    Discover convenience at its best with banks, supermarkets, hospitals, and the beach just steps away
                  </p>
                </div>
              </div>

              {/* Location Highlights */}
              <div className="mb-6 md:mb-8 bg-gradient-to-r from-amber-50/80 to-blue-50/80 rounded-3xl p-4 md:p-8 border border-amber-200/50 shadow-inner">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-center">
                  <div className="space-y-2 md:space-y-3 p-3 md:p-4 bg-white rounded-2xl border border-amber-100 hover:border-amber-300 transition-all duration-300 hover:scale-105">
                    <div className="inline-flex p-2 md:p-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-full">
                      <ShoppingBag className="w-4 h-4 md:w-6 md:h-6" />
                    </div>
                    <h4 className="font-bold text-gray-800 text-base md:text-lg">Supermarkets</h4>
                    <p className="text-gray-600 text-xs md:text-sm">Naivas and local shops within 2-3 minutes walk</p>
                  </div>
                  <div className="space-y-2 md:space-y-3 p-3 md:p-4 bg-white rounded-2xl border border-blue-100 hover:border-blue-300 transition-all duration-300 hover:scale-105">
                    <div className="inline-flex p-2 md:p-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full">
                      <BanknoteIcon className="w-4 h-4 md:w-6 md:h-6" />
                    </div>
                    <h4 className="font-bold text-gray-800 text-base md:text-lg">Banks & ATMs</h4>
                    <p className="text-gray-600 text-xs md:text-sm">Equity, Cooperative & Family Bank within 2-4 minutes</p>
                  </div>
                  <div className="space-y-2 md:space-y-3 p-3 md:p-4 bg-white rounded-2xl border border-green-100 hover:border-green-300 transition-all duration-300 hover:scale-105">
                    <div className="inline-flex p-2 md:p-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-full">
                      <Waves className="w-4 h-4 md:w-6 md:h-6" />
                    </div>
                    <h4 className="font-bold text-gray-800 text-base md:text-lg">Beach Access</h4>
                    <p className="text-gray-600 text-xs md:text-sm">Bamburi Beach just 5 minutes walk from your door</p>
                  </div>
                </div>
              </div>

              {/* Enhanced Nearby Locations Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {nearbyLocations.map((location, index) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-3xl border border-gray-200 p-4 md:p-7 hover:shadow-2xl transition-all duration-500 hover:border-amber-400 bg-gradient-to-br from-white to-gray-50/80 animate-fadeInUp"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-amber-600 to-amber-700 group-hover:w-3 md:group-hover:w-4 transition-all duration-500"></div>
                    <div className="ml-4 md:ml-5">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 md:mb-5">
                        <div className="flex items-center mb-3 md:mb-0">
                          <span className="text-2xl md:text-4xl mr-2 md:mr-4 group-hover:scale-110 transition-transform duration-300 animate-bounce-slow">{location.icon}</span>
                          <div>
                            <h3 className="font-bold text-gray-900 text-base md:text-xl">
                              {location.name}
                            </h3>
                            <div className="mt-1">
                              <span className="px-1 md:px-2 py-0.5 md:py-1 bg-gradient-to-r from-amber-100 to-amber-50 text-amber-800 text-xs font-semibold rounded-full border border-amber-200">
                                {location.highlight}
                              </span>
                            </div>
                          </div>
                        </div>
                        <span className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 text-xs md:text-sm font-semibold px-2 md:px-4 py-1 md:py-2 rounded-full self-start md:self-auto shadow-lg mt-2 md:mt-0">
                          {location.distance}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                        {location.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Location Summary */}
              <div className="mt-6 md:mt-8 p-4 md:p-7 bg-gradient-to-r from-blue-50/80 to-amber-50/80 rounded-3xl border border-blue-200/50 shadow-inner">
                <div className="flex items-center">
                  <div className="p-2 md:p-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl md:rounded-2xl mr-3 md:mr-5 shadow-lg">
                    <Check className="w-5 h-5 md:w-8 md:h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base md:text-xl">📍 Ultimate Convenience Guaranteed</h3>
                    <p className="text-gray-600 text-sm md:text-lg mt-1 md:mt-2">
                      At Racha BnBs, you're perfectly positioned. Walk to Naivas for groceries, Equity & Cooperative Banks for banking, 
                      and Bamburi Beach for relaxation - all within 5 minutes. Experience true convenience in Mombasa's most accessible location.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column - Booking & Packages */}
          <div className="space-y-8 md:space-y-12">
            {/* Enhanced Packages Selection */}
            <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800 text-white rounded-3xl p-4 md:p-8 shadow-2xl relative overflow-hidden animate-fadeInRight">
              <div className="absolute top-0 right-0 w-32 h-32 md:w-48 md:h-48 bg-gradient-to-br from-white/10 to-transparent rounded-full -translate-y-16 translate-x-16 md:-translate-y-24 md:translate-x-24"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6 md:mb-8">
                  <div className="p-2 md:p-3 bg-white/20 backdrop-blur-sm rounded-xl mr-3 md:mr-5 shadow-lg">
                    <Bed className="w-5 h-5 md:w-7 md:h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-3xl font-bold">Racha Experience Packages</h3>
                    <p className="text-white/80 text-sm md:text-base">Choose your perfect stay</p>
                  </div>
                </div>
                
                <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
                  {[
                    { 
                      id: "standard", 
                      name: "Standard Experience", 
                      features: ["Comfortable accommodation", "Basic amenities", "High-speed WiFi", "Beach access"],
                      icon: "⭐"
                    },
                    { 
                      id: "premium", 
                      name: "Premium Experience", 
                      features: ["All standard features", "Netflix Premium", "Welcome basket", "Daily housekeeping", "Beach equipment"],
                      icon: "✨"
                    },
                    { 
                      id: "royal", 
                      name: "Royal Treatment", 
                      features: ["All premium features", "Personal chef service", "VIP airport transfer", "Beach butler", "24/7 concierge"],
                      icon: "👑"
                    },
                  ].map((pkg) => (
                    <button
                      key={pkg.id}
                      onClick={() => setSelectedPackage(pkg.id)}
                      className={`w-full text-left p-3 md:p-6 rounded-3xl transition-all duration-500 border group animate-fadeInRight ${selectedPackage === pkg.id ? "bg-white text-amber-700 shadow-2xl border-white transform scale-105" : "bg-white/15 hover:bg-white/25 border-white/20 hover:scale-105"}`}
                    >
                      <div className="flex items-center mb-2 md:mb-4">
                        <span className="text-xl md:text-2xl mr-2 md:mr-4 group-hover:scale-110 transition-transform duration-300">{pkg.icon}</span>
                        <div className="font-bold text-base md:text-xl">{pkg.name}</div>
                      </div>
                      <div className="text-xs md:text-base opacity-90 pl-6 md:pl-10 space-y-1 md:space-y-2">
                        {pkg.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start">
                            <div className="w-1 h-1 md:w-2 md:h-2 rounded-full bg-white/70 mt-1 md:mt-2 mr-2 md:mr-3"></div>
                            <span className={selectedPackage === pkg.id ? "text-amber-800" : "text-white/90"}>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
                
                <div className="pt-6 md:pt-8 border-t border-white/20">
                  <div className="mb-6 md:mb-8">
                    <div className="text-lg md:text-2xl font-bold mb-3 md:mb-4 flex items-center">
                      <Phone className="w-4 h-4 md:w-6 md:h-6 mr-2 md:mr-3" />
                      Contact for Custom Quote
                    </div>
                    <div className="text-white/80 text-sm md:text-base bg-white/10 p-3 md:p-4 rounded-2xl backdrop-blur-sm">
                      <div className="font-semibold mb-1 md:mb-2">Call us directly:</div>
                      <div className="text-lg md:text-2xl font-bold tracking-wider bg-white/20 p-2 md:p-3 rounded-xl text-center animate-pulse">
                        +254 727 484 317
                      </div>
                      <div className="text-xs md:text-sm mt-2 md:mt-3 text-center">Tailored pricing based on your needs</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 md:space-y-4">
                    <a 
                      href="tel:+254727484317"
                      className="w-full bg-white text-amber-700 py-3 md:py-4 rounded-2xl font-bold text-base md:text-xl hover:bg-amber-50 transition-all duration-300 shadow-2xl hover:shadow-3xl flex items-center justify-center gap-2 md:gap-3 hover:scale-105"
                    >
                      <Phone className="w-4 h-4 md:w-6 md:h-6" />
                      Call to Book Now
                    </a>
                  </div>
                  
                  <div className="mt-6 md:mt-8 space-y-3 md:space-y-4">
                    <div className="flex items-center justify-center text-green-300 bg-white/10 p-2 md:p-3 rounded-xl">
                      <Check className="w-3 h-3 md:w-5 md:h-5 mr-2 md:mr-3" />
                      <span className="text-sm md:text-base">Personalized Service</span>
                    </div>
                    <div className="flex items-center justify-center text-green-300 bg-white/10 p-2 md:p-3 rounded-xl">
                      <Check className="w-3 h-3 md:w-5 md:h-5 mr-2 md:mr-3" />
                      <span className="text-sm md:text-base">Flexible Check-in/Check-out</span>
                    </div>
                    <div className="flex items-center justify-center text-green-300 bg-white/10 p-2 md:p-3 rounded-xl">
                      <Check className="w-3 h-3 md:w-5 md:h-5 mr-2 md:mr-3" />
                      <span className="text-sm md:text-base">Family-Friendly Options</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Chef Service Details */}
            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white rounded-3xl p-4 md:p-8 shadow-2xl relative overflow-hidden animate-fadeInRight">
              <div className="absolute top-0 right-0 w-24 h-24 md:w-40 md:h-40 bg-gradient-to-br from-white/10 to-transparent rounded-full -translate-y-12 translate-x-12 md:-translate-y-20 md:translate-x-20"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6 md:mb-8">
                  <div className="p-2 md:p-3 bg-white/20 backdrop-blur-sm rounded-xl mr-3 md:mr-5 shadow-lg">
                    <ChefHat className="w-5 h-5 md:w-8 md:h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-3xl font-bold">Personal Chef Assistance</h3>
                    <div className="text-white/80 text-sm md:text-base">Custom culinary experiences</div>
                  </div>
                </div>
                
                <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
                  {[
                    { title: "Swahili Cuisine Experience", desc: "Authentic local flavors", status: "Available" },
                    { title: "International Menu Selection", desc: "Global culinary delights", status: "Available" },
                    { title: "Romantic Dinner Setup", desc: "Special occasion dining", status: "Available" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-white/15 p-3 md:p-5 rounded-2xl hover:bg-white/20 transition-all duration-300 hover:scale-105">
                      <div>
                        <div className="font-semibold text-base md:text-lg">{item.title}</div>
                        <div className="text-white/70 text-sm md:text-base">{item.desc}</div>
                      </div>
                      <div className="px-2 md:px-4 py-1 md:py-2 bg-white/20 rounded-full text-xs md:text-sm font-bold">{item.status}</div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-white/20">
                  <h4 className="font-bold mb-4 md:mb-6 text-base md:text-lg flex items-center">
                    <Check className="w-3 h-3 md:w-5 md:h-5 mr-2 md:mr-3 text-green-300" />
                    What's Included:
                  </h4>
                  <div className="space-y-3 md:space-y-4">
                    {["Custom menu consultation", "Fresh ingredients shopping", "Professional cooking", "Elegant serving", "Complete cleanup"].map((item, idx) => (
                      <div key={idx} className="flex items-center text-sm md:text-base bg-white/10 p-2 md:p-4 rounded-xl hover:bg-white/15 transition-all duration-300">
                        <Check className="w-3 h-3 md:w-5 md:h-5 mr-2 md:mr-4 text-green-300" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <a 
                  href="tel:+254727484317"
                  className="w-full mt-6 md:mt-8 bg-white text-blue-700 py-3 md:py-4 rounded-2xl font-bold text-base md:text-xl hover:bg-blue-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center"
                >
                  Schedule Chef Consultation
                </a>
              </div>
            </div>

            {/* Enhanced Special Offer */}
            <div className="bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 rounded-3xl p-4 md:p-8 shadow-2xl relative overflow-hidden animate-fadeInRight">
              <div className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 bg-gradient-to-br from-white/15 to-transparent rounded-full -translate-x-16 -translate-y-16 md:-translate-x-24 md:-translate-y-24"></div>
              <div className="relative z-10 text-center">
                <div className="inline-flex p-2 md:p-4 bg-white/20 rounded-3xl mb-4 md:mb-6 shadow-2xl animate-pulse">
                  <Gift className="w-6 h-6 md:w-10 md:h-10 text-white" />
                </div>
                <h3 className="text-lg md:text-3xl font-bold text-white mb-4 md:mb-6">
                  Racha Exclusive Benefits
                </h3>
                <p className="text-white/90 text-sm md:text-lg mb-6 md:mb-8 bg-white/10 p-3 md:p-5 rounded-2xl backdrop-blur-sm">
                  Book directly with Racha BnBs for special offers, complimentary upgrades, 
                  and personalized welcome packages!
                </p>
                
                <div className="space-y-3 md:space-y-4">
                  <a 
                    href="tel:+254727484317"
                    className="w-full bg-white text-emerald-700 py-3 md:py-4 rounded-2xl font-bold text-base md:text-xl hover:bg-emerald-50 transition-all duration-300 shadow-2xl hover:shadow-3xl flex items-center justify-center gap-2 md:gap-3 hover:scale-105"
                  >
                    <Phone className="w-4 h-4 md:w-6 md:h-6" />
                    Call for Special Offers
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Testimonials */}
        <section className="mt-12 md:mt-24">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex p-3 md:p-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-3xl mb-6 md:mb-8 shadow-2xl animate-bounce-slow">
              <Users className="w-6 h-6 md:w-10 md:h-10" />
            </div>
            <h2 className="text-xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
              Our Guests Love Racha BnBs
            </h2>
            <p className="text-gray-600 text-sm md:text-xl max-w-2xl mx-auto">
              Experience the difference of authentic Swahili hospitality. Here's what our guests say about their stay.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                name: "Sarah & Family",
                review: "Racha BnBs felt like a home away from home! The personal chef prepared amazing Swahili dishes that our kids loved. Netflix kept everyone entertained during downtime. Truly exceptional hospitality!",
                rating: 5,
                stay: "Family Vacation",
                highlight: "Family-Friendly",
                duration: "7 nights"
              },
              {
                name: "James M.",
                review: "As someone who travels frequently for work, Racha BnBs stands out. The attention to detail, premium amenities, and genuine care from the hosts made my extended stay absolutely perfect.",
                rating: 5,
                stay: "Business Traveler",
                highlight: "Perfect for Work",
                duration: "14 nights"
              },
              {
                name: "Amina & David",
                review: "Our anniversary at Racha BnBs was magical! From the romantic beach setup to the exquisite chef-prepared dinner, every moment felt special. The royal treatment package exceeded all expectations.",
                rating: 5,
                stay: "Anniversary Celebration",
                highlight: "Romantic Getaway",
                duration: "4 nights"
              },
            ].map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white/90 backdrop-blur-lg rounded-3xl p-4 md:p-8 shadow-2xl border border-amber-100/50 hover:shadow-3xl transition-all duration-500 hover:border-amber-300 group animate-fadeInUp"
                style={{ animationDelay: `${index * 300}ms` }}
              >
                <div className="absolute top-0 right-0 w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-amber-500/10 to-blue-500/10 rounded-full -translate-y-8 translate-x-8 md:-translate-y-12 md:translate-x-12 group-hover:scale-125 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4 md:mb-6">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 md:w-6 md:h-6 text-amber-400 fill-amber-400"
                        />
                      ))}
                    </div>
                    <span className="px-2 md:px-4 py-1 md:py-2 bg-gradient-to-r from-amber-100 to-amber-50 text-amber-800 text-xs md:text-sm font-semibold rounded-full border border-amber-200 shadow-lg">
                      {testimonial.highlight}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm md:text-lg italic mb-6 md:mb-8 leading-relaxed bg-gradient-to-r from-amber-50/50 to-blue-50/50 p-3 md:p-5 rounded-2xl">
                    "{testimonial.review}"
                  </p>
                  <div className="flex items-center justify-between pt-4 md:pt-6 border-t border-amber-100">
                    <div className="flex items-center">
                      <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full flex items-center justify-center text-white font-bold text-base md:text-xl mr-3 md:mr-5 shadow-2xl">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-base md:text-xl">{testimonial.name}</p>
                        <div className="flex items-center text-gray-500 text-xs md:text-base">
                          <Clock className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                          <span>{testimonial.stay} • {testimonial.duration}</span>
                        </div>
                      </div>
                    </div>
                    <Crown className="w-4 h-4 md:w-7 md:h-7 text-amber-500 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Enhanced Final CTA */}
        <div className="mt-12 md:mt-24 text-center">
          <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden animate-fadeIn">
            {/* Background pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-0 right-0 w-48 h-48 md:w-96 md:h-96 border-4 border-white/30 rounded-full -translate-y-24 translate-x-24 md:-translate-y-48 md:translate-x-48 animate-spin-slow"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 md:w-80 md:h-80 border-4 border-white/30 rounded-full translate-y-20 -translate-x-20 md:translate-y-40 md:-translate-x-40 animate-spin-slow delay-1000"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-60 md:h-60 border-4 border-white/20 rounded-full animate-spin-slow delay-500"></div>
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex p-3 md:p-5 bg-white/20 backdrop-blur-sm rounded-3xl mb-6 md:mb-8 shadow-2xl">
                <Home className="w-8 h-8 md:w-12 md:h-12 text-white" />
              </div>
              <h2 className="text-xl md:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight bg-gradient-to-r from-amber-300 to-white bg-clip-text text-transparent">
                Experience Racha Hospitality Today
              </h2>
              <p className="text-white/90 text-sm md:text-2xl mb-8 md:mb-10 max-w-3xl mx-auto px-2 md:px-4 bg-white/10 p-4 md:p-8 rounded-3xl backdrop-blur-sm">
                Join our family of satisfied guests and discover why Racha BnBs is Mombasa's 
                premier choice for authentic, luxurious beachfront accommodation.
              </p>
              
              <div className="mb-8 md:mb-10 bg-white/10 p-4 md:p-6 rounded-3xl backdrop-blur-sm max-w-lg mx-auto animate-pulse">
                <div className="text-white font-bold text-base md:text-xl mb-3 md:mb-4">📞 Contact Us Now</div>
                <a 
                  href="tel:+254727484317"
                  className="text-xl md:text-4xl font-bold tracking-wider text-amber-300 hover:text-amber-200 transition-colors block hover:scale-105 transform"
                >
                  +254 727 484 317
                </a>
                <div className="text-white/80 text-xs md:text-base mt-2 md:mt-3">Available 24/7 for inquiries and bookings</div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
                <a 
                  href="tel:+254727484317"
                  className="bg-white text-amber-700 px-6 md:px-10 py-3 md:py-5 rounded-2xl font-bold text-base md:text-xl hover:bg-amber-50 transition-all duration-300 shadow-2xl hover:shadow-3xl flex items-center justify-center gap-2 md:gap-3 hover:scale-105"
                >
                  <Phone className="w-4 h-4 md:w-6 md:h-6" />
                  Call to Book Now
                </a>
              </div>
              
              <div className="mt-8 md:mt-10 text-white/80 text-sm md:text-base">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-6 flex-wrap">
                  <div className="flex items-center gap-2 md:gap-3">
                    <Check className="w-3 h-3 md:w-5 md:h-5 text-green-300" />
                    <span>Premium Beachfront Location</span>
                  </div>
                  <div className="hidden sm:block text-white/50">•</div>
                  <div className="flex items-center gap-2 md:gap-3">
                    <Check className="w-3 h-3 md:w-5 md:h-5 text-green-300" />
                    <span>Walking Distance to Everything</span>
                  </div>
                  <div className="hidden sm:block text-white/50">•</div>
                  <div className="flex items-center gap-2 md:gap-3">
                    <Check className="w-3 h-3 md:w-5 md:h-5 text-green-300" />
                    <span>All-Inclusive Amenities</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Fullscreen Gallery Modal */}
      {isFullscreen && <FullscreenGallery />}

      {/* Add custom animations to global styles */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes gradientX {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes heartBeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.2); }
          50% { transform: scale(0.95); }
          75% { transform: scale(1.1); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-20px) rotate(12deg); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes ping-slow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.4;
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .animate-fadeInRight {
          animation: fadeInRight 0.6s ease-out;
        }
        
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradientX 3s ease infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        
        .animate-heartBeat {
          animation: heartBeat 0.8s ease-in-out;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.5s ease-out;
        }

        .animate-ping-slow {
          animation: ping-slow 3s ease-in-out infinite;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .scrollbar-thin {
          scrollbar-width: thin;
        }
        
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        
        .scrollbar-thumb-amber-600::-webkit-scrollbar-thumb {
          background-color: rgba(217, 119, 6, 0.5);
          border-radius: 3px;
        }
        
        .scrollbar-track-gray-900::-webkit-scrollbar-track {
          background-color: rgba(17, 24, 39, 0.5);
        }
      `}</style>
    </div>
  );
};

export default HomePage;