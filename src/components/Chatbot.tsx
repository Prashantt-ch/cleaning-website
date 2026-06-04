"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, User, Bot, Sparkles, Calendar, ClipboardCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface Message {
  sender: "bot" | "user";
  text: string;
  options?: string[];
  type?: "question" | "estimate" | "booking" | "completed";
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputVal, setInputVal] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Chatbot Flow States
  const [bookingStep, setBookingStep] = useState<number>(0);
  const [bookingData, setBookingData] = useState({
    name: "",
    phone: "",
    propertyType: "",
    size: "",
    date: "",
  });

  const [estimateStep, setEstimateStep] = useState<number>(0);
  const [estimateData, setEstimateData] = useState({
    type: "",
    size: "",
    frequency: "",
  });

  // Scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  // Welcome message when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          sender: "bot",
          text: "Hi there! I'm Sparky, your AI Cleaning Assistant. How can I help you today?",
          options: [
            "Get Instant Estimate 💰",
            "Book an Appointment 📅",
            "Are you insured? 🛡️",
            "List Services 🧹",
          ],
        },
      ]);
      setShowTooltip(false);
    }
  }, [isOpen, messages]);

  const handleOptionClick = (option: string) => {
    // Add user response to messages
    setMessages((prev) => [...prev, { sender: "user", text: option }]);

    // Trigger specific flows based on option
    if (option.includes("Get Instant Estimate")) {
      startEstimateFlow();
    } else if (option.includes("Book an Appointment")) {
      startBookingFlow();
    } else if (option.includes("Are you insured?")) {
      sendBotMessage("Absolutely! SparkClean Pro is fully licensed, bonded, and insured. We carry a comprehensive $2,000,000 general liability policy and workers' compensation coverage for your peace of mind.");
    } else if (option.includes("List Services")) {
      sendBotMessage("We offer: \n• Residential Care\n• Corporate Offices\n• Move-In/Out Sanitization\n• Intensive Deep Clean\n• Airbnb Turnover\n• Post-Construction Cleaning.\n\nAll services are executed by background-investigated technicians.");
    }
    
    // Estimate Flow Options
    else if (estimateStep === 1) {
      const type = option.replace(/[^a-zA-Z]/g, "").trim();
      setEstimateData((prev) => ({ ...prev, type }));
      setEstimateStep(2);
      sendBotMessage("What is the approximate size of the property?", [
        "Under 1,000 sq ft",
        "1,000 - 2,500 sq ft",
        "2,500 - 5,000 sq ft",
        "5,000+ sq ft",
      ]);
    } else if (estimateStep === 2) {
      setEstimateData((prev) => ({ ...prev, size: option }));
      setEstimateStep(3);
      sendBotMessage("How often do you require services?", [
        "Weekly (20% Off)",
        "Bi-Weekly (10% Off)",
        "Monthly (5% Off)",
        "One-Time Clean",
      ]);
    } else if (estimateStep === 3) {
      calculateEstimate(option);
    }
    
    // Booking Flow Options
    else if (bookingStep === 1) {
      setBookingData((prev) => ({ ...prev, propertyType: option }));
      setBookingStep(2);
      sendBotMessage("Great! What size category best describes the space?", [
        "Small (< 1,500 sq ft)",
        "Medium (1,500 - 3,000 sq ft)",
        "Large (3,000+ sq ft)",
      ]);
    } else if (bookingStep === 2) {
      setBookingData((prev) => ({ ...prev, size: option }));
      setBookingStep(3);
      sendBotMessage("Got it. Please select your preferred clean date (YYYY-MM-DD):", [], "booking");
    }
  };

  const sendBotMessage = (text: string, options?: string[], type?: "question" | "estimate" | "booking" | "completed") => {
    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: "bot", text, options, type }]);
    }, 600);
  };

  // Estimate Flow Start
  const startEstimateFlow = () => {
    setEstimateStep(1);
    setBookingStep(0);
    sendBotMessage("Excellent choice. Let's get an estimate. What type of facility is it?", [
      "Residential Care 🏠",
      "Corporate Office 🏢",
      "Airbnb / Vacation 🛌",
    ]);
  };

  const calculateEstimate = (freqOption: string) => {
    let rate = 0.08;
    if (estimateData.type.includes("Office")) rate = 0.14;
    else if (estimateData.type.includes("Airbnb")) rate = 0.10;

    let sqFt = 1500;
    if (estimateData.size.includes("Under")) sqFt = 800;
    else if (estimateData.size.includes("2,500")) sqFt = 1800;
    else if (estimateData.size.includes("5,000")) sqFt = 3500;
    else if (estimateData.size.includes("5,000+")) sqFt = 6000;

    let raw = sqFt * rate;
    let discount = 1.0;
    if (freqOption.includes("Weekly")) discount = 0.8;
    else if (freqOption.includes("Bi")) discount = 0.9;
    else if (freqOption.includes("Monthly")) discount = 0.95;

    const finalPrice = Math.round(raw * discount);
    
    setEstimateStep(0);
    sendBotMessage(
      `Based on your specifications, your estimated rate is approximately $${finalPrice} per clean.\n\nWould you like to pre-book an appointment slot with this estimate?`,
      ["Yes, book now! 📅", "No, back to main menu ↩️"]
    );
  };

  // Booking Flow Start
  const startBookingFlow = () => {
    setBookingStep(1);
    setEstimateStep(0);
    sendBotMessage("Let's schedule your appointment. What type of property are we cleaning?", [
      "Residential Home",
      "Commercial Facility",
      "Post-Construction Site",
    ]);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingStep === 3) {
      if (!bookingData.date) return;
      setBookingStep(4);
      sendBotMessage("Almost done! What is your full name?", []);
    } else if (bookingStep === 4) {
      if (!inputVal.trim()) return;
      setBookingData((prev) => ({ ...prev, name: inputVal }));
      setInputVal("");
      setBookingStep(5);
      sendBotMessage("And your best contact phone number?", []);
    } else if (bookingStep === 5) {
      if (!inputVal.trim()) return;
      const phoneNum = inputVal;
      setInputVal("");
      
      const completeData = {
        ...bookingData,
        phone: phoneNum,
        name: bookingData.name,
      };

      // Save Booking Lead to LocalStorage
      const currentBookings = JSON.parse(localStorage.getItem("sparkclean_bookings") || "[]");
      localStorage.setItem("sparkclean_bookings", JSON.stringify([...currentBookings, { ...completeData, id: Date.now() }]));

      setBookingStep(0);
      setIsSuccessState(completeData.name, completeData.date);
    }
  };

  const setIsSuccessState = (name: string, date: string) => {
    sendBotMessage(
      `Success! Thank you ${name}. Your appointment slot for ${date} has been staged in our calendar.\n\nAn operations manager will call your number shortly to confirm.`,
      ["Main Menu ↩️", "Secure Another Quote 💰"],
      "completed"
    );
    
    // Confetti!
    confetti({
      particleCount: 80,
      spread: 50,
      origin: { x: 0.85, y: 0.85 },
      colors: ["#3B82F6", "#06B6D4"],
    });
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal;
    
    if (bookingStep >= 4) {
      // In text input booking state
      setMessages((prev) => [...prev, { sender: "user", text: userText }]);
      handleBookingSubmit(e);
      return;
    }

    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInputVal("");

    // General Chat AI responses (simulated)
    const normalizedText = userText.toLowerCase();
    if (normalizedText.includes("hello") || normalizedText.includes("hi")) {
      sendBotMessage("Hello! How can I help you today?", [
        "Get Instant Estimate 💰",
        "Book an Appointment 📅",
      ]);
    } else if (normalizedText.includes("price") || normalizedText.includes("cost") || normalizedText.includes("estimate")) {
      startEstimateFlow();
    } else if (normalizedText.includes("book") || normalizedText.includes("schedule") || normalizedText.includes("appointment")) {
      startBookingFlow();
    } else {
      sendBotMessage("I'm Sparky, an AI. I work best when answering questions about our licensing, scheduling estimates, and bookings. Try one of our quick reply buttons below!", [
        "Get Instant Estimate 💰",
        "Book an Appointment 📅",
        "Are you insured? 🛡️",
        "List Services 🧹",
      ]);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              className="bg-brand-primary text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-default mb-3 shadow-lg border border-white/10 backdrop-blur-md relative cursor-pointer"
              onClick={() => setIsOpen(true)}
            >
              Hi, need a quick estimate? 💬
              <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-brand-primary rotate-45 border-r border-b border-white/10"></div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-brand-secondary hover:bg-secondary-container text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 relative cursor-pointer border-2 border-white"
        >
          {isOpen ? (
            <X className="w-6 h-6 animate-pulse-slow" />
          ) : (
            <>
              <MessageSquare className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-brand-accent rounded-full border border-white animate-ping"></span>
              <span className="absolute top-0 right-0 w-3 h-3 bg-brand-accent rounded-full border border-white"></span>
            </>
          )}
        </button>
      </div>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 50 }}
            className="fixed bottom-24 right-6 w-[360px] h-[500px] bg-white border border-outline-variant rounded-lg shadow-2xl z-50 flex flex-col overflow-hidden text-brand-primary"
          >
            {/* Header */}
            <div className="bg-brand-primary text-white p-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-secondary flex items-center justify-center">
                  <Bot className="w-4 h-4 text-brand-accent animate-pulse-slow" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm uppercase tracking-wider">
                    Sparky Assistant
                  </h4>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping"></span>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                      Online & Insured
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Conversation Log */}
            <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-4 bg-slate-50">
              {messages.map((msg, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <div className={`flex items-start gap-2.5 max-w-[85%] ${
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : ""
                  }`}>
                    {/* Avatar */}
                    <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[10px] ${
                      msg.sender === "user"
                        ? "bg-slate-200 text-brand-primary"
                        : "bg-brand-primary text-white"
                    }`}>
                      {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>

                    {/* Chat Bubble */}
                    <div className={`p-3 text-xs leading-relaxed font-semibold ${
                      msg.sender === "user"
                        ? "bg-brand-secondary text-white rounded-l-lg rounded-br-lg rounded-tr-none shadow-sm"
                        : "bg-white border border-outline-variant text-brand-primary rounded-r-lg rounded-bl-lg rounded-tl-none shadow-sm"
                    }`}>
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>
                  </div>

                  {/* Inline Date Selector Component */}
                  {msg.type === "booking" && bookingStep === 3 && (
                    <form onSubmit={handleBookingSubmit} className="flex gap-2 ml-8 mt-1">
                      <input
                        type="date"
                        required
                        value={bookingData.date}
                        onChange={(e) => setBookingData((prev) => ({ ...prev, date: e.target.value }))}
                        className="bg-white border border-outline-variant rounded-default text-[10px] font-bold p-2 focus:ring-1 focus:ring-brand-secondary outline-none text-brand-primary"
                      />
                      <button
                        type="submit"
                        className="bg-brand-secondary text-white p-2 rounded-default flex items-center justify-center hover:bg-secondary-container transition-colors cursor-pointer"
                      >
                        <Calendar className="w-4 h-4" />
                      </button>
                    </form>
                  )}

                  {/* Inline Option Chips */}
                  {msg.options && msg.options.length > 0 && (
                    <div className="flex flex-wrap gap-2 ml-8 mt-1">
                      {msg.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => {
                            if (opt.includes("Yes, book now!")) {
                              startBookingFlow();
                            } else if (opt.includes("Main Menu") || opt.includes("back to main menu")) {
                              setMessages((prev) => [
                                ...prev,
                                { sender: "user", text: opt },
                                {
                                  sender: "bot",
                                  text: "Returned to main menu. How can I help you?",
                                  options: [
                                    "Get Instant Estimate 💰",
                                    "Book an Appointment 📅",
                                    "Are you insured? 🛡️",
                                    "List Services 🧹",
                                  ],
                                },
                              ]);
                            } else if (opt.includes("Secure Another Quote")) {
                              startEstimateFlow();
                            } else {
                              handleOptionClick(opt);
                            }
                          }}
                          className="bg-white hover:bg-brand-secondary hover:text-white border border-outline-variant hover:border-transparent text-brand-primary text-[10px] font-bold py-1.5 px-3 rounded-full cursor-pointer transition-colors shadow-sm"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={bookingStep >= 4 ? handleBookingSubmit : handleSendText}
              className="p-3 border-t border-outline-variant bg-white flex items-center gap-2"
            >
              <input
                type={bookingStep === 5 ? "tel" : "text"}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={
                  bookingStep === 4
                    ? "Type your name..."
                    : bookingStep === 5
                    ? "Type your phone..."
                    : "Ask a question..."
                }
                className="flex-grow bg-soft-gray border border-outline-variant rounded-default px-3 py-2 text-xs font-semibold focus:ring-1 focus:ring-brand-secondary focus:border-transparent outline-none text-brand-primary"
              />
              <button
                type="submit"
                className="w-8 h-8 bg-brand-primary hover:bg-brand-secondary text-white rounded-default flex items-center justify-center hover:scale-105 transition-all cursor-pointer"
              >
                <Send className="w-4.5 h-4.5 text-brand-accent" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
