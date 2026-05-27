"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronDown,
  faMagnifyingGlass,
  faVideo,
  faKeyboard,
  faUsers,
  faCommentDots,
  faRobot,
  faArrowLeft,
  faArrowRight,
  faArrowRightLong,
  faWandMagicSparkles,
  faBars,
  faCircle
} from "@fortawesome/free-solid-svg-icons";
import { faLinkedin, faXTwitter, faYoutube, faFacebook } from "@fortawesome/free-brands-svg-icons";

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(2); // Default to 'Meetings'

  const sliderCards = [
    {
      id: 0,
      title: "BrightHire",
      icon: faWandMagicSparkles,
      iconColor: "text-purple-500",
      tag: "AI-POWERED INSIGHTS",
      metric: "67%",
      desc: "Candidate Talk Ratio",
      footer: "December Activity Insights",
      theme: "light"
    },
    {
      id: 1,
      title: "Virtual Agent",
      icon: faRobot,
      iconColor: "text-blue-400",
      tag: "AUTOMATED CHAT",
      metric: "Instant",
      desc: "Resolution Window",
      footer: "How can I assist you?",
      theme: "dark"
    },
    {
      id: 2,
      title: "Meetings",
      icon: faVideo,
      iconColor: "text-blue-500",
      tag: "SMART DYNAMIC VIEWS",
      metric: "HD Live",
      desc: "Collaborating live anywhere",
      footer: "Active Room Syncing",
      theme: "blue"
    },
    {
      id: 3,
      title: "Contact Center",
      icon: faUsers,
      iconColor: "text-orange-500",
      tag: "AI QUEUE SYSTEMS",
      metric: "8.5x",
      desc: "Faster Queue Routing",
      footer: "Customer Support Active",
      theme: "slate-blue"
    },
    {
      id: 4,
      title: "Phone",
      icon: faKeyboard,
      iconColor: "text-cyan-500",
      tag: "ENTERPRISE CLOUD",
      metric: "99.9%",
      desc: "Uptime Cloud Connectivity",
      footer: "Enterprise routing optimized",
      theme: "azure"
    }
  ];

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % sliderCards.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + sliderCards.length) % sliderCards.length);
  };

  return (
    <div className="min-h-screen bg-white text-[#040413] font-sans antialiased selection:bg-blue-500 selection:text-white overflow-x-hidden">

      {/* ==================== STICKY NAVBAR ==================== */}
      <header className="sticky top-0 z-50 bg-[#040413] text-white border-b border-slate-800 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between text-sm font-medium">
          <div className="flex items-center gap-8">
            <div className="text-2xl font-black tracking-tighter text-white cursor-pointer select-none">
              zoom
            </div>
            <nav className="hidden lg:flex items-center gap-6 text-slate-300">
              <span className="hover:text-white cursor-pointer flex items-center gap-1.5 transition">Products <FontAwesomeIcon icon={faChevronDown} className="text-[10px]" /></span>
              <span className="hover:text-white cursor-pointer flex items-center gap-1.5 transition"><span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">AI</span> Solutions <FontAwesomeIcon icon={faChevronDown} className="text-[10px]" /></span>
              <span className="hover:text-white cursor-pointer flex items-center gap-1.5 transition">Pricing</span>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className="text-slate-300 hover:text-white p-2">
              <FontAwesomeIcon icon={faMagnifyingGlass} className="text-base" />
            </button>
            <span className="hidden md:inline-block text-slate-300 hover:text-white cursor-pointer flex items-center gap-1.5 transition">Host <FontAwesomeIcon icon={faChevronDown} className="text-[10px]" /></span>
            <span className="text-slate-300 hover:text-white cursor-pointer transition text-xs sm:text-sm">Sign In</span>
            <button className="hidden sm:inline-block border border-slate-500 hover:border-white px-4 py-2 rounded-full transition text-xs font-semibold">
              Contact Sales
            </button>
            <button className="bg-[#0b5cff] hover:bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-full transition text-xs font-semibold">
              Sign Up Free
            </button>
            <button className="lg:hidden text-white p-2 ml-1">
              <FontAwesomeIcon icon={faBars} className="text-lg" />
            </button>
          </div>
        </div>
      </header>

      {/* Floating Action Bubble */}
      <div className="fixed bottom-6 right-6 z-50 bg-[#0b5cff] text-white w-12 h-12 rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 transition">
        <FontAwesomeIcon icon={faCommentDots} className="text-xl" />
      </div>

      {/* ==================== 1. HERO SECTION W/ RADIAL GRADIENT ==================== */}
      <section className="bg-[#040413] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-700 via-[#0b5cff] to-[#040413] text-white pt-20 pb-32 lg:pb-44 text-center px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            Find out what's possible <br /> when work connects
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-blue-100 mb-10 max-w-2xl mx-auto font-light">
            Bridge the gap between talking and doing with the AI-first work platform built for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-[#040413] text-white hover:bg-slate-900 px-6 py-3.5 rounded-full font-semibold transition border border-slate-800 text-sm">
              Explore products
            </button>
            <button className="bg-white text-[#0b5cff] hover:bg-blue-50 px-6 py-3.5 rounded-full font-semibold transition text-sm">
              Find your plan
            </button>
          </div>
        </div>

        {/* --- CAROUSEL STRUCTURE --- */}
        <div className="max-w-7xl mx-auto mt-16 relative z-20 px-4 sm:px-12">

          {/* Controls */}
          <button onClick={prevSlide} className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 bg-white text-slate-700 w-10 h-10 rounded-full flex items-center justify-center shadow-md border border-slate-100 hover:bg-slate-50 active:scale-95 transition z-30">
            <FontAwesomeIcon icon={faArrowLeft} />
          </button>
          <button onClick={nextSlide} className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 bg-white text-slate-700 w-10 h-10 rounded-full flex items-center justify-center shadow-md border border-slate-100 hover:bg-slate-50 active:scale-95 transition z-30">
            <FontAwesomeIcon icon={faArrowRight} />
          </button>

          {/* Cards Display Frame */}
          <div className="overflow-hidden py-4">
            <div
              className="flex gap-4 transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeSlide * 20}%)` }}
            >
              {sliderCards.map((card) => {
                const isActive = card.id === activeSlide;

                let themeClasses = "bg-white text-slate-900 border-slate-100";
                if (card.theme === "dark") themeClasses = "bg-[#0c0c24] text-white border-slate-800";
                if (card.theme === "blue") themeClasses = "bg-blue-700 text-white border-blue-500";
                if (card.theme === "slate-blue") themeClasses = "bg-slate-800 text-white border-slate-700";
                if (card.theme === "azure") themeClasses = "bg-blue-900 text-white border-blue-800";

                return (
                  <div
                    key={card.id}
                    className={`w-full max-w-full md:max-w-[calc(33.333%-11px)] shrink-0 rounded-3xl p-6 text-left shadow-xl border flex flex-col justify-between h-80 transition-all duration-300 relative overflow-hidden group select-none ${themeClasses} ${isActive ? 'scale-100 md:scale-105 z-10 shadow-2xl opacity-100' : 'opacity-90 md:opacity-40'}`}
                  >
                    {/* SVG Vector Background Blueprint Grid Lines Pattern */}
                    <div className="absolute inset-0 z-0 opacity-5 transition duration-500 pointer-events-none">
                      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="1" />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                      </svg>
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-center justify-between font-bold text-sm mb-4">
                        <span className="flex items-center gap-2">
                          <FontAwesomeIcon icon={card.icon} className={card.iconColor} />
                          {card.title}
                        </span>
                        {isActive && <FontAwesomeIcon icon={faWandMagicSparkles} className="text-yellow-400 text-xs animate-pulse" />}
                      </div>
                      <div className={`text-[10px] font-black tracking-widest uppercase mb-1 ${card.theme === 'light' ? 'text-blue-600' : 'text-blue-200'}`}>
                        {card.tag}
                      </div>
                      <div className="text-4xl font-black tracking-tight mb-1">{card.metric}</div>
                      <div className="text-xs opacity-80">{card.desc}</div>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-black/5 dark:border-white/5">
                      {card.theme === 'dark' && card.id === 1 ? (
                        <div className="bg-blue-600/20 text-blue-300 rounded-xl p-2.5 text-[11px] flex items-center gap-2 border border-blue-500/20 max-w-max">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                          {card.footer}
                        </div>
                      ) : (
                        <div className="text-xs opacity-60 font-medium tracking-wide">{card.footer}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Indicator Tracks */}
          <div className="flex justify-center items-center gap-1.5 mt-6">
            {sliderCards.map((card) => (
              <button
                key={card.id}
                onClick={() => setActiveSlide(card.id)}
                className={`transition-all duration-300 focus:outline-none ${card.id === activeSlide ? 'text-white scale-120' : 'text-white/40 hover:text-white/60'}`}
              >
                <FontAwesomeIcon icon={faCircle} className={card.id === activeSlide ? 'text-[10px]' : 'text-[7px]'} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 2. AI NOTE TAKER (MY NOTES W/ HIGH-FIDELITY COVER IMAGE) ==================== */}
      <section className="pt-24 pb-20 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="mb-4 text-[#0b5cff] font-extrabold text-xs sm:text-sm tracking-widest uppercase flex justify-center items-center gap-2">
          <FontAwesomeIcon icon={faWandMagicSparkles} className="text-blue-500 text-xs" /> My Notes
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 text-left max-w-5xl mx-auto">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#040413] tracking-tight">
              Your new AI note taker
            </h2>
          </div>
          <button className="bg-[#0b5cff] hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-full text-sm transition shrink-0 shadow-lg shadow-blue-500/20">
            Explore My Notes
          </button>
        </div>

        {/* PLAYBACK CANVAS INTEGRATING DYNAMIC IMAGE/VIDEO CONTAINER */}
        <div className="w-full max-w-5xl mx-auto overflow-hidden bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/80 relative aspect-[16/9]">
          <img
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
            src="https://news.zoom.com/wp-content/uploads/2025/09/hero-image-for-ZT-AIC-Workplace.png"
            alt="AI Companion Note Taking interface preview"
          />
        </div>
      </section>

      {/* ==================== 3. REPORT ACCREDITATION ==================== */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {[
            { tag: "Gartner", text: "A Leader in the Gartner® Magic Quadrant™ for UCaaS, Worldwide", action: "Read the report", bg: "from-blue-50/40" },
            { tag: "Voice of Customer", text: "Zoom recognized in the 2026 Gartner Voice of the Customer for CCaaS", action: "Explore the report", bg: "from-purple-50/40" },
            { tag: "The Forrester Wave", text: "Ranked a Leader in Unified Communications-As-A-Service Platforms", action: "Read Forrester report", bg: "from-cyan-50/40" }
          ].map((item, idx) => (
            <div key={idx} className={`border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between items-start bg-gradient-to-b ${item.bg} to-white shadow-sm`}>
              <div>
                <div className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mb-4 flex items-center gap-1.5">
                  <FontAwesomeIcon icon={faWandMagicSparkles} className="text-blue-500 text-[9px]" /> {item.tag}
                </div>
                <h4 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-snug">{item.text}</h4>
              </div>
              <button className="mt-8 border border-slate-300 hover:border-slate-800 text-slate-800 font-bold text-xs px-5 py-2.5 rounded-full transition bg-white">
                {item.action}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== 4. INTERACTIVE HUB CONSOLE W/ WORKPLACE IMMERSIVE IMAGE ==================== */}
      <section className="py-20 bg-white max-w-6xl mx-auto px-4 sm:px-6 border-t border-slate-100">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#040413] tracking-tight mb-4">
            One platform. <br /> Endless ways to work together.
          </h2>
          <div className="flex flex-wrap justify-center gap-1.5 mt-8 text-[11px] font-bold uppercase tracking-wider">
            {['Collaboration', 'Customer support', 'Marketing', 'Sales', 'Employee engagement'].map((tab, idx) => (
              <button key={idx} className={`px-4 py-2.5 rounded-full transition border ${idx === 4 ? 'bg-blue-50 text-[#0b5cff] border-blue-200' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}>
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-12 sm:mt-16">
          <div className="lg:col-span-5 space-y-6">
            <ul className="space-y-6">
              <li className="border-l-4 border-blue-600 pl-4">
                <h4 className="font-bold text-base sm:text-lg text-slate-900 mb-1">Support hybrid and remote work</h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">Keep global teams engaged with reliable video, chat, documents, and more.</p>
              </li>
              <li className="border-l-4 border-transparent hover:border-slate-200 pl-4 transition">
                <h4 className="font-bold text-base sm:text-lg text-slate-700 mb-1">Seamless communication</h4>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">Save time and cut costs with Meetings, Phone, Chat, and more, in one UCaaS platform.</p>
              </li>
              <li className="border-l-4 border-transparent hover:border-slate-200 pl-4 transition">
                <h4 className="font-bold text-base sm:text-lg text-slate-700 mb-1">Keep workflows moving</h4>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">From brainstorms to documents, Zoom helps teams cut friction and avoid stalls.</p>
              </li>
            </ul>
            <button className="bg-[#0b5cff] hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition w-full sm:w-auto">
              Explore products
            </button>
          </div>

          {/* REPLACED BLUEPRINT BOX WITH LIVELY TEAM ENGAGEMENT IMAGE ASSET */}
          <div className="lg:col-span-7 bg-slate-900 rounded-3xl overflow-hidden aspect-[4/3] border border-slate-200 shadow-xl relative group">
            <img
              className="w-full h-full object-cover transform duration-500 group-hover:scale-105"
              src="https://st1.zoom.us/homepage/20260522-1234/primary/dist/assets/zoommedia/employee-engagement.jpg"
              alt="Interactive team dashboard demonstrating employee engagement workflow tools"
            />
          </div>
        </div>
      </section>

      {/* ==================== 5. BRANDS & SOCIAL PROOF ==================== */}
      <section className="py-16 bg-slate-50/80 border-y border-slate-100 text-center">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-8">
            Trusted by millions. Built for you.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 items-center justify-items-center opacity-60 grayscale tracking-tighter text-slate-800 font-serif text-base sm:text-lg font-bold">
            <div>The New York Times</div>
            <div className="font-sans font-extrabold tracking-tight">Walmart</div>
            <div>WERNER</div>
            <div className="font-sans italic">MOFFITT</div>
            <div className="font-sans tracking-wide">ExxonMobil</div>
          </div>

          <hr className="border-slate-200 my-10" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center max-w-3xl mx-auto">
            {['4.5/5', '4.6/5', '8.5/10'].map((score, i) => (
              <div key={i} className="p-2">
                <div className="text-3xl font-black text-[#040413] tracking-tight">{score}</div>
                <div className="text-yellow-500 text-xs my-0.5">★★★★★</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Verified Index Reviews</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 6. CASE STUDY MODULES ==================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-3 text-[#0b5cff] text-[11px] font-extrabold tracking-widest uppercase">
          ✦ Customer stories
        </div>
        <h2 className="text-center text-3xl sm:text-4xl font-black tracking-tight mb-12 text-slate-900">
          Businesses achieve more with Zoom
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-[#040413] text-white rounded-2xl p-6 sm:p-12 flex flex-col justify-between min-h-[340px] relative">
            <div className="relative z-10 max-w-xl">
              <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-6">Major League Baseball™</div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6 leading-snug">
                Major League Baseball™ and Zoom expand the employee-fan experience
              </h3>
              <blockquote className="text-slate-400 text-xs sm:text-sm italic border-l border-blue-500 pl-3 my-4 leading-relaxed">
                "Zoom has allowed us to continue a tradition of being a technology-focused organization to advance our customer platforms."
                <cite className="block not-italic text-[10px] text-white font-bold mt-1.5">— Noah Garden, Chief Revenue Officer</cite>
              </blockquote>
            </div>
            <div className="mt-6 flex justify-end relative z-10">
              <button className="w-10 h-10 bg-white text-[#040413] rounded-full flex items-center justify-center hover:scale-105 transition">
                <FontAwesomeIcon icon={faArrowRightLong} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {['Cricut Hybrid Operations Study', 'Capital One Scale Integration Blueprint'].map((title, index) => (
              <div key={index} className="bg-slate-50 rounded-2xl p-6 flex flex-col justify-between border border-slate-200 min-h-[160px]">
                <div className="font-bold text-sm text-slate-900 leading-snug">{title}</div>
                <span className="text-xs font-bold text-blue-600 cursor-pointer hover:underline flex items-center gap-1">
                  Read Story <FontAwesomeIcon icon={faArrowRightLong} className="text-[9px]" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 7. MEDIA MATRIX OVERVIEW ==================== */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-3 text-[#0b5cff] text-[11px] font-extrabold tracking-wider uppercase">
            ✦ What's new
          </div>
          <h2 className="text-center text-3xl sm:text-4xl font-black tracking-tight mb-12 text-slate-900">
            Making news, making impact
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0b5cff] text-white p-6 sm:p-8 rounded-2xl flex flex-col justify-between items-start group transition">
              <div>
                <h4 className="font-bold text-lg mb-3 leading-snug">Meet My Notes: Your new AI note taker</h4>
                <p className="text-xs text-blue-100 font-light leading-relaxed">Capture insights from your conversations on Zoom, in person, and across third-party platforms.</p>
              </div>
              <button className="mt-6 w-9 h-9 bg-white text-[#0b5cff] rounded-full flex items-center justify-center self-end">
                <FontAwesomeIcon icon={faArrowRightLong} />
              </button>
            </div>

            {[
              { title: "Zoom wins Emmy for Engineering, Science & Technology", desc: "From remote work to broadcast technology, Zoom is changing how the world connects securely." },
              { title: "Eric Yuan on accessible AI: Include AI tools for business", desc: "Zoom CEO, Eric Yuan, discusses how Zoom is making AI available across modern teams at no extra cost." }
            ].map((news, idx) => (
              <div key={idx} className="bg-white border border-slate-200 text-slate-900 p-6 sm:p-8 rounded-2xl flex flex-col justify-between items-start group transition">
                <div>
                  <h4 className="font-bold text-lg mb-3 leading-snug">{news.title}</h4>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">{news.desc}</p>
                </div>
                <button className="mt-6 w-9 h-9 bg-slate-100 text-slate-800 rounded-full flex items-center justify-center self-end">
                  <FontAwesomeIcon icon={faArrowRightLong} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 8. CLOSING CONSOLE CTA ==================== */}
      <section className="py-20 bg-white text-center px-4 border-t border-slate-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-[#040413] tracking-tight mb-8">
            See what Zoom can do <br /> for your business
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mb-6">
            <button className="bg-[#0b5cff] hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-full text-sm transition w-full sm:w-auto">
              Get started today
            </button>
            <button className="border border-slate-300 hover:border-slate-800 text-slate-800 font-semibold px-6 py-3 rounded-full text-sm transition w-full sm:w-auto">
              Find your plan
            </button>
          </div>
          <p className="text-[11px] text-slate-400 max-w-xl mx-auto leading-relaxed">
            <strong className="text-slate-600 font-semibold">Zoom AI Companion</strong> is available with eligible paid Zoom Workplace plans. <span className="text-[#0b5cff] cursor-pointer hover:underline">Learn more</span>.
          </p>
        </div>
      </section>

      {/* ==================== 9. TAILORED FOOTER LINKS ==================== */}
      <footer className="bg-[#040413] text-slate-400 text-[11px] pt-16 pb-8 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-12 gap-8 mb-12">

          <div className="col-span-2 md:col-span-4 space-y-6">
            <div className="text-2xl font-black tracking-tighter text-white">zoom</div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] px-4 py-2.5 rounded-xl transition uppercase tracking-wider">
              Download Center
            </button>
          </div>

          {[
            { title: "About", links: ['Zoom Blog', 'Customers', 'Our Team', 'Careers', 'Integrations'] },
            { title: "Download", links: ['Zoom Workplace App', 'Zoom Rooms App', 'Browser Extension', 'Outlook Plug-in'] },
            { title: "Sales", links: ['Contact Sales', 'Plans & Pricing', 'Request a Demo', 'Webinars'] },
            { title: "Support", links: ['Test Zoom', 'Account', 'Support Center', 'Learning Hub'] }
          ].map((col, idx) => (
            <div key={idx} className="col-span-1 md:col-span-2">
              <h5 className="text-white font-bold mb-3.5 uppercase tracking-wider text-[10px]">{col.title}</h5>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link} className="hover:text-white cursor-pointer transition">{link}</li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-[11px] text-slate-600 gap-4">
          <div className="flex items-center gap-4 flex-col sm:flex-row">
            <div className="flex gap-3 text-sm text-slate-500">
              <FontAwesomeIcon icon={faLinkedin} className="hover:text-white cursor-pointer transition" />
              <FontAwesomeIcon icon={faXTwitter} className="hover:text-white cursor-pointer transition" />
              <FontAwesomeIcon icon={faYoutube} className="hover:text-white cursor-pointer transition" />
              <FontAwesomeIcon icon={faFacebook} className="hover:text-white cursor-pointer transition" />
            </div>
            <span>© {new Date().getFullYear()} Zoom Video Communications, Inc.</span>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center text-slate-500">
            {['Terms', 'Privacy', 'Trust Center', 'Legal & Compliance', 'Cookie Settings'].map((link) => (
              <span key={link} className="hover:text-slate-300 cursor-pointer transition">{link}</span>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
}