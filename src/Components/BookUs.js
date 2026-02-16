import React, { useState, useRef } from "react";
import {
  CalendarIcon,
  UsersIcon,
  PhoneIcon,
  MailIcon,
  UserIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
  SparklesIcon,
} from "@heroicons/react/solid";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";

function BookUs() {
  const navigate = useNavigate();
  const formRef = useRef();

  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    specialRequests: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [submitError, setSubmitError] = useState("");

  const propertyDetails = {
    name: "Racha Luxury Homes",
    address: "Mwebeni, Bamburi, Kenya",
    rating: 5.0,
    reviews: 128,
  };

  // Updated EmailJS configuration
  const EMAILJS_CONFIG = {
    SERVICE_ID: "service_fti4668",
    TEMPLATE_ID: "template_hn8szja",
    PUBLIC_KEY: "pPDqeWMoS8KDF1lh7",
    TARGET_EMAIL: "rachahomes@gmail.com",
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData({
      ...bookingData,
      [name]: value,
    });
    // Clear any previous errors when user types
    if (submitError) setSubmitError("");
  };

  const handleGuestsChange = (change) => {
    const newGuests = parseInt(bookingData.guests) + change;
    if (newGuests >= 1) {
      setBookingData({ ...bookingData, guests: newGuests });
    }
  };

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]+$/;

    // Check required fields
    if (!bookingData.fullName.trim()) {
      setSubmitError("Full name is required");
      return false;
    }
    if (!bookingData.email.trim()) {
      setSubmitError("Email address is required");
      return false;
    }
    if (!emailRegex.test(bookingData.email)) {
      setSubmitError("Please enter a valid email address");
      return false;
    }
    if (!bookingData.phone.trim()) {
      setSubmitError("Phone number is required");
      return false;
    }
    if (!phoneRegex.test(bookingData.phone.replace(/\s/g, ""))) {
      setSubmitError("Please enter a valid phone number");
      return false;
    }
    if (!bookingData.checkIn) {
      setSubmitError("Check-in date is required");
      return false;
    }
    if (!bookingData.checkOut) {
      setSubmitError("Check-out date is required");
      return false;
    }
    if (bookingData.guests <= 0) {
      setSubmitError("Number of guests must be at least 1");
      return false;
    }

    // Check if check-out is after check-in
    const checkInDate = new Date(bookingData.checkIn);
    const checkOutDate = new Date(bookingData.checkOut);
    if (checkOutDate <= checkInDate) {
      setSubmitError("Check-out date must be after check-in date");
      return false;
    }

    return true;
  };

  const generateBookingId = () => {
    const now = new Date();
    
    // Format: RACHADDMMHHMM (RACHA + Day + Month + Hour + Minute)
    const day = now.getDate().toString().padStart(2, '0');
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    
    return `RACHA${day}${month}${hours}${minutes}`;
  };

  const calculateNights = () => {
    if (bookingData.checkIn && bookingData.checkOut) {
      const checkInDate = new Date(bookingData.checkIn);
      const checkOutDate = new Date(bookingData.checkOut);
      const diffTime = Math.abs(checkOutDate - checkInDate);
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    return 0;
  };

  const getDayOfWeek = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { weekday: "long" });
  };

  const createHTMLEmailTemplate = (bookingId) => {
    const formattedCheckIn = new Date(bookingData.checkIn).toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      },
    );

    const formattedCheckOut = new Date(
      bookingData.checkOut,
    ).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const checkInDay = getDayOfWeek(bookingData.checkIn);
    const checkOutDay = getDayOfWeek(bookingData.checkOut);

    const nights = calculateNights();
    const inquiryDate = new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Booking Inquiry - ${bookingId}</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
          }
          
          .email-container {
            max-width: 700px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          }
          
          .header {
            background: linear-gradient(135deg, #0f766e 0%, #0891b2 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
            position: relative;
            overflow: hidden;
          }
          
          .header::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(255,255,255,0.1) 1%, transparent 1%);
            background-size: 30px 30px;
            animation: stars 20s linear infinite;
          }
          
          @keyframes stars {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          .booking-id {
            font-size: 36px;
            font-weight: bold;
            letter-spacing: 2px;
            margin: 20px 0;
            color: #fef3c7;
            text-shadow: 0 2px 4px rgba(0,0,0,0.3);
          }
          
          .property-name {
            font-size: 28px;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
          }
          
          .property-name::before {
            content: '🏠';
          }
          
          .section {
            padding: 30px;
            border-bottom: 1px solid #e5e7eb;
          }
          
          .section-title {
            color: #0f766e;
            font-size: 20px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 600;
          }
          
          .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 20px;
          }
          
          .info-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            background: #f8fafc;
            border-radius: 12px;
            border-left: 4px solid #0d9488;
          }
          
          .icon {
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, #0d9488, #0891b2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 18px;
          }
          
          .info-content h4 {
            color: #64748b;
            font-size: 14px;
            margin-bottom: 5px;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          
          .info-content p {
            color: #1e293b;
            font-size: 16px;
            font-weight: 500;
          }
          
          .highlight-box {
            background: linear-gradient(135deg, #fef3c7, #fde68a);
            border: 2px solid #fbbf24;
            border-radius: 15px;
            padding: 25px;
            margin: 20px 0;
            text-align: center;
          }
          
          .highlight-title {
            color: #92400e;
            font-size: 18px;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
          }
          
          .highlight-content {
            font-size: 28px;
            font-weight: bold;
            color: #0f766e;
          }
          
          .special-requests {
            background: #e0f2fe;
            border-radius: 12px;
            padding: 20px;
            margin-top: 20px;
            border-left: 4px solid #0284c7;
          }
          
          .special-requests h4 {
            color: #0369a1;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          
          .footer {
            background: linear-gradient(135deg, #1e293b, #334155);
            color: white;
            padding: 30px;
            text-align: center;
          }
          
          .footer-icons {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin: 20px 0;
          }
          
          .footer-icon {
            width: 40px;
            height: 40px;
            background: rgba(255,255,255,0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
          }
          
          .status-badge {
            display: inline-block;
            padding: 8px 20px;
            background: linear-gradient(135deg, #10b981, #34d399);
            color: white;
            border-radius: 20px;
            font-weight: bold;
            margin: 10px 0;
          }
          
          .timestamp {
            color: #94a3b8;
            font-size: 14px;
            margin-top: 20px;
          }
          
          .emoji {
            font-size: 24px;
          }
          
          @media (max-width: 600px) {
            .info-grid {
              grid-template-columns: 1fr;
            }
            
            .booking-id {
              font-size: 28px;
            }
            
            .section {
              padding: 20px;
            }
          }
        </style>
      </head>
      <body>
        <div class="email-container">
          <!-- Header -->
          <div class="header">
            <h1 class="property-name">${propertyDetails.name}</h1>
            <p style="color: #d1fae5; margin-bottom: 20px;">${propertyDetails.address}</p>
            <div class="status-badge">⭐ ${propertyDetails.rating} (${propertyDetails.reviews} reviews)</div>
            
            <div style="margin: 30px 0;">
              <div style="color: #d1fae5; font-size: 14px; margin-bottom: 5px;">NEW BOOKING INQUIRY</div>
              <div class="booking-id">${bookingId}</div>
              <div style="color: #d1fae5; font-size: 14px;">${inquiryDate}</div>
            </div>
          </div>
          
          <!-- Guest Information -->
          <div class="section">
            <h2 class="section-title">👤 Guest Information</h2>
            <div class="info-grid">
              <div class="info-item">
                <div class="icon">👤</div>
                <div class="info-content">
                  <h4>Full Name</h4>
                  <p>${bookingData.fullName}</p>
                </div>
              </div>
              
              <div class="info-item">
                <div class="icon">📧</div>
                <div class="info-content">
                  <h4>Email Address</h4>
                  <p>${bookingData.email}</p>
                </div>
              </div>
              
              <div class="info-item">
                <div class="icon">📱</div>
                <div class="info-content">
                  <h4>Phone Number</h4>
                  <p>${bookingData.phone}</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Booking Details -->
          <div class="section">
            <h2 class="section-title">📅 Booking Details</h2>
            <div class="info-grid">
              <div class="info-item">
                <div class="icon">🏨</div>
                <div class="info-content">
                  <h4>Check-in Date</h4>
                  <p>${formattedCheckIn} (${checkInDay})</p>
                </div>
              </div>
              
              <div class="info-item">
                <div class="icon">🚪</div>
                <div class="info-content">
                  <h4>Check-out Date</h4>
                  <p>${formattedCheckOut} (${checkOutDay})</p>
                </div>
              </div>
              
              <div class="info-item">
                <div class="icon">🌙</div>
                <div class="info-content">
                  <h4>Duration</h4>
                  <p>${nights} ${nights === 1 ? "Night" : "Nights"}</p>
                </div>
              </div>
              
              <div class="info-item">
                <div class="icon">👥</div>
                <div class="info-content">
                  <h4>Number of Guests</h4>
                  <p>${bookingData.guests} ${bookingData.guests === 1 ? "Guest" : "Guests"}</p>
                </div>
              </div>
            </div>
            
            <div class="highlight-box">
              <div class="highlight-title">✨ Selected Stay Duration</div>
              <div class="highlight-content">${nights} ${nights === 1 ? "Night" : "Nights"} at ${propertyDetails.name}</div>
            </div>
          </div>
          
          <!-- Special Requests -->
          ${bookingData.specialRequests ? `
          <div class="section">
            <h2 class="section-title">💬 Special Requests</h2>
            <div class="special-requests">
              <h4>🎯 Guest Preferences & Notes</h4>
              <p>${bookingData.specialRequests}</p>
            </div>
          </div>
          ` : ''}
          
          <!-- Property Summary -->
          <div class="section" style="background: linear-gradient(135deg, #f0f9ff, #e0f2fe);">
            <h2 class="section-title">🏠 Property Summary</h2>
            <div style="text-align: center;">
              <div style="font-size: 48px; margin-bottom: 15px;">${propertyDetails.name}</div>
              <div style="color: #64748b; margin-bottom: 25px; font-size: 18px;">
                <span style="color: #0f766e; font-weight: bold;">📍</span> ${propertyDetails.address}
              </div>
              
              <div style="display: flex; justify-content: center; gap: 30px; margin: 30px 0; flex-wrap: wrap;">
                <div style="text-align: center;">
                  <div style="font-size: 32px;">⭐</div>
                  <div style="font-weight: bold; color: #0f766e;">${propertyDetails.rating}/5.0</div>
                  <div style="color: #64748b; font-size: 14px;">Rating</div>
                </div>
                
                <div style="text-align: center;">
                  <div style="font-size: 32px;">📊</div>
                  <div style="font-weight: bold; color: #0f766e;">${propertyDetails.reviews}</div>
                  <div style="color: #64748b; font-size: 14px;">Reviews</div>
                </div>
                
                <div style="text-align: center;">
                  <div style="font-size: 32px;">🏆</div>
                  <div style="font-weight: bold; color: #0f766e;">Premium</div>
                  <div style="color: #64748b; font-size: 14px;">Category</div>
                </div>
              </div>
              
              <div style="background: white; padding: 20px; border-radius: 12px; margin-top: 20px; border: 1px solid #e2e8f0;">
                <div style="color: #0f766e; font-weight: bold; margin-bottom: 10px;">✨ Property Features:</div>
                <div style="display: flex; flex-wrap: wrap; gap: 15px; justify-content: center;">
                  <span style="background: #dcfce7; padding: 8px 15px; border-radius: 20px; color: #166534;">🏊 Pool</span>
                  <span style="background: #fef3c7; padding: 8px 15px; border-radius: 20px; color: #92400e;">🍽️ Kitchen</span>
                  <span style="background: #dbeafe; padding: 8px 15px; border-radius: 20px; color: #1e40af;">🚗 Parking</span>
                  <span style="background: #f3e8ff; padding: 8px 15px; border-radius: 20px; color: #6b21a8;">🏖️ Beach Access</span>
                  <span style="background: #fce7f3; padding: 8px 15px; border-radius: 20px; color: #9d174d;">🛏️ Luxury Rooms</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Footer -->
          <div class="footer">
            <div style="font-size: 24px; margin-bottom: 15px;">${propertyDetails.name}</div>
            <div style="color: #cbd5e1; margin-bottom: 20px;">${propertyDetails.address}</div>
            
            <div class="footer-icons">
              <div class="footer-icon">📱</div>
              <div class="footer-icon">📧</div>
              <div class="footer-icon">📍</div>
              <div class="footer-icon">⭐</div>
            </div>
            
            <div style="margin: 20px 0;">
              <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                <div style="color: #fef3c7; font-size: 16px; margin-bottom: 5px;">📞 Contact Information</div>
                <div style="color: white; font-weight: bold;">+254 727 484 317 | ${EMAILJS_CONFIG.TARGET_EMAIL}</div>
              </div>
              
              <div style="background: rgba(16, 185, 129, 0.2); padding: 12px; border-radius: 10px; margin-bottom: 15px;">
                <div style="color: #a7f3d0; font-size: 14px;">⏰ Response Time: Within 24 Hours</div>
              </div>
            </div>
            
            <div class="timestamp">
              Inquiry generated: ${new Date().toLocaleString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                timeZoneName: 'short'
              })}
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  };

  const sendEmail = async (bookingId) => {
    try {
      // Format dates for email
      const formattedCheckIn = new Date(bookingData.checkIn).toLocaleDateString(
        "en-US",
        {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        },
      );

      const formattedCheckOut = new Date(
        bookingData.checkOut,
      ).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      const checkInDay = getDayOfWeek(bookingData.checkIn);
      const checkOutDay = getDayOfWeek(bookingData.checkOut);

      const nights = calculateNights();
      const inquiryDate = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const inquiryTime = new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });

      // Prepare template parameters for EmailJS
      const templateParams = {
        to_email: EMAILJS_CONFIG.TARGET_EMAIL,
        from_name: "Racha Homes Booking System",
        reply_to: bookingData.email,
        booking_id: bookingId,
        guest_name: bookingData.fullName,
        guest_email: bookingData.email,
        guest_phone: bookingData.phone,
        check_in_date: formattedCheckIn,
        check_out_date: formattedCheckOut,
        formatted_check_in: formattedCheckIn,
        formatted_check_out: formattedCheckOut,
        check_in_day: checkInDay,
        check_out_day: checkOutDay,
        check_in_raw: bookingData.checkIn,
        check_out_raw: bookingData.checkOut,
        number_of_nights: nights,
        number_of_guests: bookingData.guests,
        special_requests:
          bookingData.specialRequests || "No special requests provided",
        property_name: propertyDetails.name,
        property_address: propertyDetails.address,
        property_rating: propertyDetails.rating,
        property_reviews: propertyDetails.reviews,
        inquiry_date: inquiryDate,
        inquiry_time: inquiryTime,
        total_nights:
          nights > 0
            ? `${nights} ${nights === 1 ? "Night" : "Nights"}`
            : "Not specified",
        guest_count: `${bookingData.guests} ${bookingData.guests === 1 ? "Guest" : "Guests"}`,
        subject: `🎉 New Booking Inquiry - ${bookingId} - ${bookingData.fullName}`,
        message_title: `NEW BOOKING INQUIRY RECEIVED - ${bookingId}`,
        html_content: createHTMLEmailTemplate(bookingId),

        // All booking details in structured format with emojis
        booking_details: `
          🎉 NEW BOOKING INQUIRY - ${bookingId} 🎉
          =============================================
          
          📅 INQUIRY DATE: ${inquiryDate} ${inquiryTime}
          
          👤 GUEST INFORMATION:
          ────────────────────
          👤 Full Name: ${bookingData.fullName}
          📧 Email: ${bookingData.email}
          📱 Phone: ${bookingData.phone}
          
          📅 BOOKING DATES:
          ────────────────────
          🏨 Check-in: ${formattedCheckIn} (${checkInDay})
          🚪 Check-out: ${formattedCheckOut} (${checkOutDay})
          🌙 Duration: ${nights} ${nights === 1 ? "Night" : "Nights"}
          
          👥 GUEST DETAILS:
          ────────────────────
          👥 Number of Guests: ${bookingData.guests} ${bookingData.guests === 1 ? "Guest" : "Guests"}
          
          💬 SPECIAL REQUESTS:
          ────────────────────
          💭 ${bookingData.specialRequests || "No special requests provided"}
          
          🏠 PROPERTY DETAILS:
          ────────────────────
          🏠 Property: ${propertyDetails.name}
          📍 Location: ${propertyDetails.address}
          ⭐ Rating: ${propertyDetails.rating}/5.0 (${propertyDetails.reviews} reviews)
          
          =============================================
          📞 CONTACT GUEST: ${bookingData.phone} | ${bookingData.email}
          =============================================
        `,

        // Simple formatted version with icons
        simple_format: `
          🎉 New Booking Inquiry Received! 🎉
          
          📋 Inquiry ID: ${bookingId}
          ⏰ Inquiry Time: ${inquiryDate} ${inquiryTime}
          
          👤 Guest: ${bookingData.fullName}
          📧 Email: ${bookingData.email}
          📱 Phone: ${bookingData.phone}
          
          📅 Dates: ${formattedCheckIn} (${checkInDay}) to ${formattedCheckOut} (${checkOutDay})
          🌙 Duration: ${nights} ${nights === 1 ? "Night" : "Nights"}
          👥 Guests: ${bookingData.guests} ${bookingData.guests === 1 ? "Guest" : "Guests"}
          
          💭 Special Requests: ${bookingData.specialRequests || "None"}
          
          🏠 Property: ${propertyDetails.name}
          📍 ${propertyDetails.address}
          ⭐ ${propertyDetails.rating}/5.0 (${propertyDetails.reviews} reviews)
          
          📞 Please contact the guest within 24 hours
        `,
      };

      console.log("Sending email with params:", templateParams);

      // Send email using EmailJS
      const response = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY,
      );

      console.log("Email sent successfully:", response);
      return { success: true, message: "Email sent successfully" };
    } catch (error) {
      console.error("Email sending failed:", error);
      return {
        success: false,
        message: error.text || "Failed to send email notification",
      };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    // Generate booking ID
    const newBookingId = generateBookingId();
    setBookingId(newBookingId);

    try {
      // Send email notification
      const emailResult = await sendEmail(newBookingId);

      if (!emailResult.success) {
        console.warn("Email sending failed:", emailResult.message);
        // Still continue with booking but show warning
      }

      // Simulate additional processing delay
      setTimeout(() => {
        setIsSubmitting(false);
        setBookingComplete(true);

        // Reset form after 8 seconds and redirect
        setTimeout(() => {
          navigate("/");
        }, 8000);
      }, 1500);
    } catch (error) {
      console.error("Booking submission error:", error);
      setIsSubmitting(false);
      setSubmitError(
        "An error occurred while submitting your booking. Please try again.",
      );
    }
  };

  const nights = calculateNights();

  // Generate twinkling stars for background
  const renderStars = () => {
    const stars = [];
    for (let i = 0; i < 120; i++) {
      const size = Math.random() * 5 + 1;
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const delay = Math.random() * 5;
      const duration = Math.random() * 2 + 1;
      const moveX = Math.random() * 20 - 10;
      const moveY = Math.random() * 20 - 10;

      stars.push(
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            left: `${left}%`,
            top: `${top}%`,
            background: `radial-gradient(circle at 30% 30%, 
              rgba(255, 255, 255, ${0.3 + Math.random() * 0.7}), 
              rgba(180, 180, 255, ${0.1 + Math.random() * 0.3}), 
              transparent 70%)`,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
            filter: "blur(0.5px)",
          }}
        />,
      );
    }
    return stars;
  };

  // Generate moving particles
  const renderMovingParticles = () => {
    const particles = [];
    const colors = [
      "rgba(0, 200, 255, 0.6)",
      "rgba(255, 100, 255, 0.6)",
      "rgba(255, 255, 100, 0.6)",
      "rgba(100, 255, 200, 0.6)",
      "rgba(255, 200, 100, 0.6)",
    ];

    for (let i = 0; i < 30; i++) {
      const size = Math.random() * 6 + 2;
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const duration = Math.random() * 15 + 10;
      const delay = Math.random() * 5;
      const color = colors[Math.floor(Math.random() * colors.length)];

      particles.push(
        <div
          key={`particle-${i}`}
          className="absolute rounded-full"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            left: `${left}%`,
            top: `${top}%`,
            background: color,
            boxShadow: `0 0 ${size * 2}px ${size}px ${color.replace("0.6", "0.2")}`,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
            filter: "blur(1px)",
          }}
        />,
      );
    }
    return particles;
  };

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-950/90 via-slate-900 to-purple-950/90 py-8 sm:py-12 px-3 sm:px-6 relative overflow-hidden">
        {/* Cosmic Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Twinkling Stars */}
          <div className="absolute inset-0">{renderStars()}</div>

          {/* Moving Particles */}
          <div className="absolute inset-0">{renderMovingParticles()}</div>

          {/* Nebula Effects */}
          <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

          {/* Shooting Stars */}
          <div className="absolute w-1 h-1 bg-white rounded-full shadow-lg animate-shooting-star"></div>
          <div
            className="absolute w-1 h-1 bg-cyan-300 rounded-full shadow-lg animate-shooting-star animation-delay-1500"
            style={{ top: "20%", left: "5%" }}
          ></div>
          <div
            className="absolute w-1 h-1 bg-purple-300 rounded-full shadow-lg animate-shooting-star animation-delay-3000"
            style={{ top: "60%", left: "15%" }}
          ></div>
          <div
            className="absolute w-1 h-1 bg-emerald-300 rounded-full shadow-lg animate-shooting-star animation-delay-4500"
            style={{ top: "80%", left: "80%" }}
          ></div>
        </div>

        <div className="max-w-2xl mx-auto relative z-10 px-2">
          <div className="bg-gradient-to-br from-white/10 to-emerald-500/10 backdrop-blur-xl p-6 sm:p-10 rounded-3xl shadow-2xl border border-white/20 text-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8 animate-pulse">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center shadow-lg">
                <CheckCircleIcon className="w-6 h-6 sm:w-10 sm:h-10 text-white" />
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl font-serif text-white mb-3 sm:mb-4 animate-fadeIn bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Booking Inquiry Sent! 🎉
            </h1>

            <p className="text-emerald-200/80 mb-6 sm:mb-8 text-sm sm:text-lg animate-fadeIn animation-delay-200 px-2">
              Our team at Racha Homes has received your inquiry and will contact
              you within 24 hours.
            </p>

            <div className="bg-white/10 backdrop-blur-lg p-4 sm:p-6 rounded-2xl shadow-lg border border-white/20 mb-6 sm:mb-8 animate-fadeIn animation-delay-400">
              <div className="text-2xl sm:text-4xl font-bold text-white mb-1 sm:mb-2">
                {bookingId}
              </div>
              <div className="text-emerald-300/80 text-sm">
                Your Inquiry Reference
              </div>
              <div className="text-emerald-200/60 text-xs mt-2">
                Complete booking details have been emailed to{" "}
                {EMAILJS_CONFIG.TARGET_EMAIL}
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 animate-fadeIn animation-delay-600">
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <UserIcon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300" />
                <span className="text-white font-medium text-sm sm:text-base">
                  {bookingData.fullName}
                </span>
              </div>

              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <CalendarIcon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300" />
                <span className="text-white text-sm sm:text-base">
                  {new Date(bookingData.checkIn).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })} ({getDayOfWeek(bookingData.checkIn)}) -{" "}
                  {new Date(bookingData.checkOut).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })} ({getDayOfWeek(bookingData.checkOut)})
                  {nights > 0 &&
                    ` (${nights} ${nights === 1 ? "Night" : "Nights"})`}
                </span>
              </div>

              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <UsersIcon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300" />
                <span className="text-white text-sm sm:text-base">
                  {bookingData.guests}{" "}
                  {bookingData.guests === 1 ? "Guest" : "Guests"}
                </span>
              </div>

              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <PhoneIcon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300" />
                <span className="text-white text-sm sm:text-base">
                  {bookingData.phone}
                </span>
              </div>

              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <MailIcon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-300" />
                <span className="text-white text-sm sm:text-base">
                  {bookingData.email}
                </span>
              </div>

              {bookingData.specialRequests && (
                <div className="bg-emerald-500/10 backdrop-blur-sm p-4 rounded-xl border border-emerald-400/20 mt-4">
                  <div className="text-emerald-300 font-medium mb-2">
                    Special Requests:
                  </div>
                  <div className="text-emerald-200/80 text-sm">
                    {bookingData.specialRequests}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 backdrop-blur-lg p-4 sm:p-6 rounded-2xl border border-white/20 mb-6 sm:mb-8 animate-fadeIn animation-delay-800">
              <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">
                What to Expect Next:
              </h3>
              <div className="space-y-2 sm:space-y-3 text-left">
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1 animate-pulse">
                    <span className="text-white font-bold text-xs sm:text-sm">
                      ✓
                    </span>
                  </div>
                  <span className="text-emerald-200 text-sm sm:text-base">
                    Full booking details emailed to our team
                  </span>
                </div>
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1 animate-pulse animation-delay-400">
                    <span className="text-white font-bold text-xs sm:text-sm">
                      ✓
                    </span>
                  </div>
                  <span className="text-emerald-200 text-sm sm:text-base">
                    We'll contact you via phone within 24 hours
                  </span>
                </div>
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1 animate-pulse animation-delay-800">
                    <span className="text-white font-bold text-xs sm:text-sm">
                      ✓
                    </span>
                  </div>
                  <span className="text-emerald-200 text-sm sm:text-base">
                    Discuss pricing & availability for your dates
                  </span>
                </div>
              </div>
            </div>

            <div className="text-emerald-300/60 text-xs sm:text-sm animate-fadeIn animation-delay-1000">
              Redirecting to homepage in 8 seconds...
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-950/50 to-blue-950 py-8 sm:py-12 px-3 sm:px-6 relative overflow-hidden">
      {/* Cosmic Background with Stars */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0">{renderStars()}</div>

        <div className="absolute inset-0">{renderMovingParticles()}</div>

        {/* Nebula Background Effects */}
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-[400px] h-[400px] sm:w-[800px] sm:h-[800px] bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-[400px] h-[400px] sm:w-[800px] sm:h-[800px] bg-blue-500/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-cyan-300 hover:text-white mb-6 sm:mb-8 group relative z-20 animate-fadeIn text-sm sm:text-base"
        >
          <ArrowLeftIcon className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Home</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Left Column - Booking Form */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-white/10 to-blue-500/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-lg px-4 sm:px-6 lg:px-8 py-4 sm:py-6 border-b border-white/20">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <SparklesIcon className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-300 animate-pulse" />
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif text-white animate-fadeIn">
                    Book Racha Homes - Mwebeni, Bamburi
                  </h1>
                </div>
                <p className="text-cyan-100/80 text-sm sm:text-base animate-fadeIn animation-delay-200">
                  Complete this form and all details will be sent directly to
                  our management team.
                </p>
              </div>

              {/* Form Content */}
              <div className="p-4 sm:p-6 lg:p-8">
                <form ref={formRef} onSubmit={handleSubmit}>
                  <div className="space-y-6 sm:space-y-8">
                    {/* Error Message Display */}
                    {submitError && (
                      <div className="bg-red-500/20 border border-red-400/50 rounded-xl p-4 animate-fadeIn">
                        <div className="flex items-center gap-2 text-red-300">
                          <svg
                            className="w-5 h-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="font-medium">{submitError}</span>
                        </div>
                      </div>
                    )}

                    {/* Personal Information */}
                    <div className="animate-fadeIn">
                      <h2 className="text-lg sm:text-xl font-serif text-white mb-4 sm:mb-6 border-b border-white/20 pb-2 sm:pb-3 flex items-center gap-2">
                        <UserIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300" />
                        <span className="text-sm sm:text-base lg:text-lg">
                          Guest Information
                        </span>
                      </h2>

                      <div className="mb-4 sm:mb-6">
                        <label className="block text-cyan-200 font-medium mb-2 sm:mb-3 text-sm sm:text-base">
                          Full Name *
                        </label>
                        <div className="relative">
                          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-cyan-300">
                            👤
                          </div>
                          <input
                            type="text"
                            name="fullName"
                            value={bookingData.fullName}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg sm:rounded-xl focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all text-white placeholder:text-white/50 hover:bg-white/15 text-sm sm:text-base"
                            placeholder="John Doe"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                        <div>
                          <label className="block text-cyan-200 font-medium mb-2 sm:mb-3 text-sm sm:text-base">
                            Email Address *
                          </label>
                          <div className="relative">
                            <MailIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-cyan-300" />
                            <input
                              type="email"
                              name="email"
                              value={bookingData.email}
                              onChange={handleInputChange}
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg sm:rounded-xl focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all text-white placeholder:text-white/50 hover:bg-white/15 text-sm sm:text-base"
                              placeholder="john@example.com"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-cyan-200 font-medium mb-2 sm:mb-3 text-sm sm:text-base">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-cyan-300" />
                            <input
                              type="tel"
                              name="phone"
                              value={bookingData.phone}
                              onChange={handleInputChange}
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg sm:rounded-xl focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all text-white placeholder:text-white/50 hover:bg-white/15 text-sm sm:text-base"
                              placeholder="+254 727 484 317"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="animate-fadeIn animation-delay-200">
                      <h2 className="text-lg sm:text-xl font-serif text-white mb-4 sm:mb-6 border-b border-white/20 pb-2 sm:pb-3 flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300" />
                        <span className="text-sm sm:text-base lg:text-lg">
                          Booking Details
                        </span>
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                        <div>
                          <label className="block text-cyan-200 font-medium mb-2 sm:mb-3 text-sm sm:text-base">
                            Check-in Date *
                          </label>
                          <div className="relative">
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-cyan-300">
                              📅
                            </div>
                            <input
                              type="date"
                              name="checkIn"
                              value={bookingData.checkIn}
                              onChange={handleInputChange}
                              min={new Date().toISOString().split("T")[0]}
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg sm:rounded-xl focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all text-white hover:bg-white/15 text-sm sm:text-base"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-cyan-200 font-medium mb-2 sm:mb-3 text-sm sm:text-base">
                            Check-out Date *
                          </label>
                          <div className="relative">
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-cyan-300">
                              📅
                            </div>
                            <input
                              type="date"
                              name="checkOut"
                              value={bookingData.checkOut}
                              onChange={handleInputChange}
                              min={
                                bookingData.checkIn ||
                                new Date().toISOString().split("T")[0]
                              }
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg sm:rounded-xl focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all text-white hover:bg-white/15 text-sm sm:text-base"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      {bookingData.checkIn &&
                        bookingData.checkOut &&
                        nights > 0 && (
                          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl animate-fadeIn border border-white/20">
                            <div className="text-cyan-200 font-medium flex items-center gap-2 text-sm sm:text-base">
                              <span className="text-xl">✨</span>
                              {nights} {nights === 1 ? "Night" : "Nights"}{" "}
                              selected at Racha Homes, Mwebeni
                              <span className="text-xs text-cyan-300/70 ml-2">
                                ({getDayOfWeek(bookingData.checkIn)} - {getDayOfWeek(bookingData.checkOut)})
                              </span>
                            </div>
                          </div>
                        )}

                      <div className="mb-6 sm:mb-8 animate-fadeIn animation-delay-400">
                        <label className="block text-cyan-200 font-medium mb-2 sm:mb-3 text-sm sm:text-base">
                          Number of Guests *
                        </label>
                        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 sm:p-6 hover:bg-white/15 transition-all group">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-0">
                            <div className="mb-2 sm:mb-0">
                              <div className="text-white font-medium flex items-center gap-2 text-sm sm:text-base">
                                <UsersIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300" />
                                Guests
                              </div>
                              <div className="text-cyan-200/70 text-xs sm:text-sm">
                                Please specify total number of guests
                              </div>
                            </div>

                            <div className="flex items-center justify-center sm:justify-end gap-3 sm:gap-4">
                              <button
                                type="button"
                                onClick={() => handleGuestsChange(-1)}
                                disabled={bookingData.guests <= 1}
                                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all ${
                                  bookingData.guests <= 1
                                    ? "bg-white/10 text-cyan-300/50 cursor-not-allowed"
                                    : "bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-cyan-300 hover:from-cyan-500/30 hover:to-blue-500/30 hover:scale-110 hover:shadow-lg"
                                }`}
                              >
                                <span className="text-lg sm:text-xl">−</span>
                              </button>

                              <div className="text-2xl sm:text-3xl font-bold text-white w-12 sm:w-16 text-center animate-pulse bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                                {bookingData.guests}
                              </div>

                              <button
                                type="button"
                                onClick={() => handleGuestsChange(1)}
                                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-cyan-300 hover:from-cyan-500/30 hover:to-blue-500/30 hover:scale-110 hover:shadow-lg transition-all"
                              >
                                <span className="text-lg sm:text-xl">+</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div className="animate-fadeIn animation-delay-600">
                      <label className="block text-cyan-200 font-medium mb-2 sm:mb-3 text-sm sm:text-base">
                        Special Requests & Additional Information
                      </label>
                      <textarea
                        name="specialRequests"
                        value={bookingData.specialRequests}
                        onChange={handleInputChange}
                        rows="4"
                        className="w-full px-4 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg sm:rounded-xl focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all resize-none text-white placeholder:text-white/50 hover:bg-white/15 text-sm sm:text-base"
                        placeholder="Please provide any special requirements, preferences, or additional information that will help us serve you better..."
                      />
                      <div className="text-cyan-200/60 text-xs mt-2">
                        This information will be included in the email sent to
                        our team
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-6 sm:pt-8 border-t border-white/20 animate-fadeIn animation-delay-800">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium rounded-lg sm:rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all transform hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-base sm:text-lg relative overflow-hidden group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-lg sm:rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                        {isSubmitting ? (
                          <div className="flex items-center justify-center gap-2 sm:gap-3 relative z-10 text-sm sm:text-base">
                            <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Sending Complete Booking Details...
                          </div>
                        ) : (
                          <span className="relative z-10 flex items-center justify-center gap-2 text-sm sm:text-base">
                            <MailIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                            Submit Booking Inquiry & Send Email
                          </span>
                        )}
                      </button>
                      <p className="text-cyan-200/60 text-xs sm:text-sm text-center mt-3 sm:mt-4">
                        By submitting, you authorize Racha Homes to contact you
                        regarding this inquiry
                      </p>
                      <p className="text-cyan-300/40 text-xs text-center mt-2">
                        All booking details will be emailed to:{" "}
                        {EMAILJS_CONFIG.TARGET_EMAIL}
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Right Column - Property Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 sm:top-8 space-y-4 sm:space-y-6">
              {/* Property Card */}
              <div className="bg-gradient-to-br from-white/10 to-purple-500/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20 overflow-hidden animate-fadeIn">
                <div className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4">
                    <h3 className="text-lg sm:text-xl font-serif text-white mb-2 sm:mb-0">
                      {propertyDetails.name}
                    </h3>
                    <div className="flex items-center gap-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full self-start sm:self-auto">
                      <div className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-300 animate-pulse">
                        ⭐
                      </div>
                      <span className="text-white font-medium text-sm sm:text-base">
                        {propertyDetails.rating}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-cyan-200/80 mb-4 sm:mb-6">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300">
                      📍
                    </div>
                    <span className="text-xs sm:text-sm">
                      {propertyDetails.address}
                    </span>
                  </div>

                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <CheckCircleIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 animate-pulse" />
                      <span className="text-white/90 text-xs sm:text-sm">
                        Premium location in Mwebeni
                      </span>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                      <CheckCircleIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 animate-pulse animation-delay-200" />
                      <span className="text-white/90 text-xs sm:text-sm">
                        Luxury amenities & services
                      </span>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                      <CheckCircleIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 animate-pulse animation-delay-400" />
                      <span className="text-white/90 text-xs sm:text-sm">
                        24/7 dedicated support
                      </span>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                      <CheckCircleIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 animate-pulse animation-delay-600" />
                      <span className="text-white/90 text-xs sm:text-sm">
                        Flexible booking options
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Notification Info */}
              <div className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20 p-4 sm:p-6 animate-fadeIn animation-delay-200">
                <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2">
                  <MailIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300" />
                  Instant Email Notification
                </h3>

                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-1 animate-pulse">
                      <span className="text-white font-bold text-xs sm:text-sm">
                        📧
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-white text-sm sm:text-base">
                        Complete Details Emailed
                      </div>
                      <div className="text-cyan-200/80 text-xs sm:text-sm">
                        All booking information will be sent to our team
                        immediately
                      </div>
                    </div>
                  </div>

                  <div className="text-cyan-200/60 text-xs sm:text-sm mt-4">
                    <div className="font-medium mb-1">Email includes:</div>
                    <ul className="space-y-1">
                      <li>• Complete guest information</li>
                      <li>• Booking dates & duration</li>
                      <li>• Check-in day: {bookingData.checkIn && getDayOfWeek(bookingData.checkIn)}</li>
                      <li>• Check-out day: {bookingData.checkOut && getDayOfWeek(bookingData.checkOut)}</li>
                      <li>• Number of guests</li>
                      <li>• Special requests</li>
                      <li>• Unique reference number</li>
                      <li>• Inquiry timestamp</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="p-4 sm:p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-white/20 animate-fadeIn animation-delay-400">
                <h4 className="font-semibold text-white mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                  <span className="text-cyan-300">💫</span>
                  Contact Information
                </h4>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <PhoneIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 animate-pulse" />
                    <span className="text-white text-xs sm:text-sm">
                      +254 727 484 317
                    </span>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <MailIcon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 animate-pulse animation-delay-200" />
                    <span className="text-white text-xs sm:text-sm">
                      {EMAILJS_CONFIG.TARGET_EMAIL}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-cyan-300">📍</span>
                    <span className="text-white text-xs sm:text-sm">
                      Mwebeni, Bamburi, Kenya
                    </span>
                  </div>

                  <div className="text-cyan-200/60 text-xs sm:text-sm mt-2 sm:mt-4">
                    Our team responds to all inquiries within 24 hours
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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

        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(1) translate(0, 0);
          }
          50% {
            opacity: 1;
            transform: scale(1.2)
              translate(var(--moveX, 0px), var(--moveY, 0px));
          }
        }

        @keyframes shooting-star {
          0% {
            transform: translateX(0) translateY(0) rotate(45deg);
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: translateX(100vw) translateY(100vh) rotate(45deg);
            opacity: 0;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }

        .animate-twinkle {
          animation: twinkle var(--duration, 2s) infinite var(--delay, 0s);
        }

        .animate-shooting-star {
          animation: shooting-star 4s linear infinite;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .animation-delay-600 {
          animation-delay: 600ms;
        }

        .animation-delay-800 {
          animation-delay: 800ms;
        }

        .animation-delay-1000 {
          animation-delay: 1000ms;
        }

        .animation-delay-1500 {
          animation-delay: 1500ms;
        }

        .animation-delay-2000 {
          animation-delay: 2000ms;
        }

        .animation-delay-3000 {
          animation-delay: 3000ms;
        }

        .animation-delay-4500 {
          animation-delay: 4500ms;
        }

        @media (max-width: 640px) {
          input,
          textarea,
          button {
            font-size: 16px !important;
          }

          button {
            min-height: 44px;
          }

          input,
          textarea {
            padding-top: 12px;
            padding-bottom: 12px;
          }
        }

        @media (max-width: 768px) {
          .lg\\:col-span-1 {
            display: none;
          }

          .lg\\:col-span-2 {
            width: 100%;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .lg\\:col-span-1 {
            grid-column: span 3;
            margin-top: 1rem;
          }

          .lg\\:col-span-2 {
            grid-column: span 3;
          }
        }
      `}</style>
    </div>
  );
}

export default BookUs;