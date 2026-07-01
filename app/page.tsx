"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  MessageSquare,
  Shield,
  Users,
  Lock,
  Play,
  X,
  Heart,
  Briefcase,
  Compass,
  Sun,
  Video,
  Award,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function Home() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play Hero carousel every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Initialize GSAP ScrollTrigger Animations
  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      // GSAP Reveal for card/scenic background images (increases opacity from 0.08 to 0.35 on scroll)
      gsap.utils.toArray<HTMLElement>(".gsap-reveal-bg-img").forEach((img) => {
        const triggerEl = img.closest("section") || img.closest(".group") || img;
        gsap.fromTo(img,
          { opacity: 0.08 },
          {
            opacity: 0.35,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top 80%",
              toggleActions: "play reverse play reverse"
            }
          }
        );
      });

      // GSAP Reveal for custom video thumbnails (increases from 0.15 to 0.5)
      gsap.utils.toArray<HTMLElement>(".gsap-reveal-image").forEach((img) => {
        gsap.fromTo(img,
          { opacity: 0.15 },
          {
            opacity: 0.5,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: img,
              start: "top 85%",
              toggleActions: "play reverse play reverse"
            }
          }
        );
      });

      // Animate Hero side background images slightly on load
      gsap.fromTo(".gsap-hero-bg-left",
        { opacity: 0.15 },
        { opacity: 0.5, duration: 2.0, ease: "power2.out" }
      );
      gsap.fromTo(".gsap-hero-bg-right",
        { opacity: 0.15 },
        { opacity: 0.45, duration: 2.0, ease: "power2.out" }
      );

      // GSAP Reveal for elements (slide-up fade-in)
      gsap.utils.toArray<HTMLElement>(".gsap-section-bg").forEach((sec) => {
        const elements = sec.querySelectorAll(".gsap-fade-up");
        if (elements.length > 0) {
          gsap.fromTo(elements,
            { opacity: 0, y: 35 },
            {
              opacity: 1,
              y: 0,
              duration: 1.0,
              stagger: 0.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sec,
                start: "top 80%",
                toggleActions: "play reverse play reverse"
              }
            }
          );
        }
      });

      // Timeline steps bounce/reveal animation
      gsap.fromTo(".gsap-timeline-step",
        { opacity: 0, scale: 0.8, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: ".gsap-timeline-container",
            start: "top 80%",
            toggleActions: "play reverse play reverse"
          }
        }
      );
    }
  }, []);

  const handlePlayVideo = (title: string) => {
    setActiveVideo(title);
  };

  const closeVideo = () => {
    setActiveVideo(null);
  };

  // Slides configuration
  const slides = [
    {
      image: "/hero_wedding.png",
      tag: "Personalized Travel Planning",
      title: "Plan Your Perfect Zimbabwe Adventure in Under 3 Minutes",
      desc: "Answer a few quick questions and our travel planner instantly builds a personalized Zimbabwe itinerary matched to your style, budget and travel dates.",
      btnText: "Build My Trip",
      link: "#planner-experience"
    },
    {
      image: "/hero_conference.png",
      tag: "Safari, Adventure & Luxury",
      title: "Your Journey, Designed Entirely Around You",
      desc: "From Victoria Falls to Hwange and Lake Kariba, explore curated destinations with live pricing and handpicked stays for solo travelers, couples, families and groups.",
      btnText: "Get Exact Quote",
      link: "#calculator-experience"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050507] text-[#f4ebd0] overflow-x-hidden font-sans selection:bg-[#b48a3d] selection:text-[#050507]">

      {/* 1) TOP NAVIGATION BAR & HERO SECTION */}
      <header className="relative w-full z-50">

        {/* Navigation Bar - Fixed and showing throughout the page */}
        <nav className="fixed top-0 left-0 w-full bg-[#050507] border-b border-[#c5a880]/15 py-4 px-4 sm:px-6 lg:px-8 shadow-xl z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Logo - Untouched white logo */}
            <div className="flex items-center">
              <Image
                src="/mmslogo.webp"
                alt="MMS Logo"
                width={130}
                height={38}
                className="object-contain"
                priority
              />
            </div>

            {/* Nav Links */}
            <div className="hidden md:flex items-center space-x-8">
              {["Home", "Experiences", "Gallery", "About", "Clients", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-xs uppercase tracking-widest text-[#f4ebd0]/70 hover:text-white transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-2 text-xs uppercase tracking-widest bg-gradient-to-r from-[#b48a3d] to-[#c5a880] text-[#050507] font-semibold rounded-full hover:brightness-110 hover:shadow-lg hover:shadow-[#b48a3d]/20 transition-all duration-300"
              >
                Get a Quote
              </a>
            </div>
          </div>
        </nav>

        {/* Hero Carousel Section - offset for fixed navbar */}
        <div className="relative h-[80vh] min-h-[580px] w-full overflow-hidden bg-black flex items-center justify-center z-10 pt-[74px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              {/* Background Image of current slide */}
              <Image
                src={slides[currentSlide].image}
                alt={slides[currentSlide].tag}
                fill
                className="object-cover scale-105 animate-[zoom_20s_infinite_alternate]"
                style={{ opacity: 0.45 }}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/60" />
            </motion.div>
          </AnimatePresence>

          {/* Slide Text Content Overlay */}
          <div className="relative z-20 max-w-4xl mx-auto px-4 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6"
              >
                <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-bold block">
                  {slides[currentSlide].tag}
                </span>

                <h1 className="text-4xl sm:text-5xl md:text-7xl font-light text-white leading-tight font-serif">
                  {slides[currentSlide].title}
                </h1>

                <p className="text-xs sm:text-sm md:text-base text-[#f4ebd0]/80 tracking-wide font-light max-w-xl mx-auto leading-relaxed">
                  {slides[currentSlide].desc}
                </p>

                <div className="pt-6">
                  <a
                    href={slides[currentSlide].link}
                    className="group inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-white border border-[#c5a880]/30 hover:border-[#c5a880] px-6 py-3 rounded-full bg-black/40 backdrop-blur-sm transition-all duration-300 font-semibold"
                  >
                    <span>{slides[currentSlide].btnText}</span>
                    <span className="text-[#c5a880] group-hover:translate-x-1 transition-transform duration-200">| →</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? 1 : 0))}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full border border-[#c5a880]/30 text-white hover:bg-[#c5a880] hover:text-[#050507] hover:border-transparent transition-all duration-300 cursor-pointer hidden sm:block"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? 1 : 0))}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full border border-[#c5a880]/30 text-white hover:bg-[#c5a880] hover:text-[#050507] hover:border-transparent transition-all duration-300 cursor-pointer hidden sm:block"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-10 left-0 w-full flex items-center justify-center space-x-3 z-30">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? "bg-[#c5a880] w-6" : "bg-[#f4ebd0]/30"}`}
              />
            ))}
          </div>
        </div>
      </header>

      {/* 2) TRUST / VALUE ICON STRIP (NO-IMAGE SECTION: Uses background image with parallax and GSAP reveal overlay) */}
      <section className="relative -mt-4 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gsap-section-bg overflow-hidden rounded-3xl border border-[#c5a880]/20 shadow-2xl bg-black">
        {/* Parallax Background Image */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="/victoria_falls_banner.png"
            alt="MMS Partners Background"
            fill
            className="object-cover gsap-reveal-bg-img pointer-events-none"
            style={{ opacity: 0.2 }}
          />
          <div className="absolute inset-0 bg-black/60 z-10" />
        </div>

        <div className="relative z-20 p-8 md:p-10">
          {/* Icon Row */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 text-center items-stretch divide-y md:divide-y-0 md:divide-x divide-[#c5a880]/15 gsap-fade-up">
            {/* Item 1 */}
            <div className="flex flex-col items-center justify-center p-3 md:p-0">
              <Globe className="w-5 h-5 text-[#c5a880] mb-3 animate-pulse" />
              <p className="text-[9px] tracking-[0.15em] text-[#c5a880] uppercase font-semibold mb-1">Travelers From</p>
              <p className="text-xs text-white font-medium">12+ Countries</p>
            </div>
            {/* Item 2 */}
            <div className="flex flex-col items-center justify-center p-3 pt-6 md:p-0">
              <MessageSquare className="w-5 h-5 text-[#c5a880] mb-3" />
              <p className="text-[9px] tracking-[0.15em] text-[#c5a880] uppercase font-semibold mb-1">3-Minute</p>
              <p className="text-xs text-white font-medium">Trip Planner</p>
            </div>
            {/* Item 3 */}
            <div className="flex flex-col items-center justify-center p-3 pt-6 md:p-0">
              <Shield className="w-5 h-5 text-[#c5a880] mb-3" />
              <p className="text-[9px] tracking-[0.15em] text-[#c5a880] uppercase font-semibold mb-1">Licensed & Insured</p>
              <p className="text-xs text-white font-medium">Travel Operator</p>
            </div>
            {/* Item 4 */}
            <div className="flex flex-col items-center justify-center p-3 pt-6 md:p-0">
              <Users className="w-5 h-5 text-[#c5a880] mb-3" />
              <p className="text-[9px] tracking-[0.15em] text-[#c5a880] uppercase font-semibold mb-1">Trusted by Local</p>
              <p className="text-xs text-white font-medium">Tourism Partners</p>
            </div>
            {/* Item 5 */}
            <div className="flex flex-col items-center justify-center p-3 pt-6 md:p-0">
              <Lock className="w-5 h-5 text-[#c5a880] mb-3" />
              <p className="text-[9px] tracking-[0.15em] text-[#c5a880] uppercase font-semibold mb-1">Secure Payments</p>
              <p className="text-xs text-white font-medium">100% Protected</p>
            </div>
          </div>

          {/* Logo Row */}

        </div>
      </section>

      {/* 3) CHOOSE YOUR EXPERIENCE SECTION */}
      <section id="experiences" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block mb-3">Start Planning Your Trip</span>
          <h2 className="text-3xl md:text-5xl font-light text-white font-serif mb-4">Choose Your Experience</h2>
          <p className="text-sm md:text-base text-[#f4ebd0]/70 font-light max-w-xl mx-auto">
            Two ways to start planning. One unforgettable Zimbabwe journey.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 z-10">
          {/* OR Badge in Center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-[#050507] border border-[#c5a880] shadow-[0_0_15px_rgba(197,168,128,0.3)]">
            <span className="text-xs font-serif text-[#c5a880] tracking-wider uppercase font-semibold">OR</span>
          </div>

          {/* Left Experience Card - Weddings */}
          <div id="planner-experience" className="group relative rounded-3xl overflow-hidden glass-panel border border-[#c5a880]/15 flex flex-col h-full min-h-[460px] justify-between p-8 md:p-12 transition-all duration-500 hover:border-[#c5a880]/40">
            {/* Background Image with Zoom & Dark Gradient */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src="/wedding_card.png"
                alt="Build Your Trip"
                fill
                className="object-cover gsap-reveal-bg-img transition-transform duration-7000 ease-out group-hover:scale-105"
                style={{ opacity: 0.1 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/85 to-transparent z-10" />
            </div>

            {/* Top Text content */}
            <div className="relative z-20 space-y-4">
              <span className="text-[10px] tracking-[0.3em] text-[#c5a880] uppercase font-bold block">BUILD YOUR TRIP</span>

              {/* Bullet Points list */}
              <ul className="space-y-3 pt-6 font-sans text-sm text-[#f4ebd0]/85 font-light">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Personalized Itineraries</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Safari & Adventure</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Curated Accommodation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Live Trip Pricing</span>
                </li>
              </ul>
            </div>

            {/* Bottom Button */}
            <div className="relative z-20 pt-8">
              <a
                href="#contact"
                className="group/btn inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#c5a880] group-hover:text-white transition-colors duration-300 font-semibold"
              >
                <span>Build My Trip</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
              </a>
            </div>
          </div>

          {/* Right Experience Card - Corporate */}
          <div id="calculator-experience" className="group relative rounded-3xl overflow-hidden glass-panel border border-[#c5a880]/15 flex flex-col h-full min-h-[460px] justify-between p-8 md:p-12 transition-all duration-500 hover:border-[#c5a880]/40">
            {/* Background Image with Zoom & Dark Gradient */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src="/conference_card.png"
                alt="Trip Cost Calculator"
                fill
                className="object-cover gsap-reveal-bg-img transition-transform duration-7000 ease-out group-hover:scale-105"
                style={{ opacity: 0.1 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/85 to-transparent z-10" />
            </div>

            {/* Top Text content */}
            <div className="relative z-10 space-y-4">
              <span className="text-[10px] tracking-[0.3em] text-[#c5a880] uppercase font-bold block">TRIP COST CALCULATOR</span>

              {/* Bullet Points list */}
              <ul className="space-y-3 pt-6 font-sans text-sm text-[#f4ebd0]/85 font-light">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Instant Cost Estimate</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Accommodation Tiers</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Activities & Transport</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Exact Quote On Request</span>
                </li>
              </ul>
            </div>

            {/* Bottom Button */}
            <div className="relative z-10 pt-8">
              <a
                href="#contact"
                className="group/btn inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#c5a880] group-hover:text-white transition-colors duration-300 font-semibold"
              >
                <span>Get Exact Quote</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4) PLANNING FROM ABROAD MADE EASY SECTION (NO-IMAGE SECTION: Uses background image with parallax and GSAP reveal overlay) */}
      <section className="relative py-16 md:py-24 border-t border-b border-[#c5a880]/15 gsap-section-bg overflow-hidden bg-black">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="/wedding1.jpg"
            alt="Scenic Falls Parallax"
            fill
            className="object-cover gsap-reveal-bg-img pointer-events-none"
            style={{ opacity: 0.2 }}
          />
          <div className="absolute inset-0 bg-black/60 z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 gsap-fade-up">
            <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block mb-3">Seamless Remote Planning</span>
            <h2 className="text-3xl md:text-5xl font-light text-white font-serif mb-4">Planning from Abroad Made Easy</h2>
            <p className="text-sm md:text-base text-[#f4ebd0]/70 font-light max-w-xl mx-auto">
              We handle the logistics, so you can focus on the adventure.
            </p>
          </div>

          {/* 4-column service features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Compass,
                title: "Local Expertise",
                desc: "We coordinate trusted local guides, lodges and experiences."
              },
              {
                icon: Video,
                title: "Remote Planning",
                desc: "Virtual consultations and itinerary building from anywhere."
              },
              {
                icon: Award,
                title: "Trusted Partners",
                desc: "Vetted operators, clear timelines and dependable service."
              },
              {
                icon: Sun,
                title: "Personalized Itinerary",
                desc: "Your full travel plan delivered digitally, anywhere in the world."
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="glass-panel p-8 rounded-2xl border border-[#c5a880]/15 hover:border-[#c5a880]/40 transition-all duration-300 flex flex-col items-center text-center group gsap-fade-up"
              >
                <div className="w-12 h-12 rounded-full bg-[#c5a880]/10 flex items-center justify-center mb-6 group-hover:bg-[#c5a880]/20 transition-all duration-300">
                  <item.icon className="w-5 h-5 text-[#c5a880]" />
                </div>
                <h3 className="text-lg font-medium text-white mb-3">{item.title}</h3>
                <p className="text-sm text-[#f4ebd0]/70 leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5) STORIES THAT BECAME MEMORIES SECTION */}
      <section id="gallery" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block mb-3">Real Traveler Journeys</span>
          <h2 className="text-3xl md:text-5xl font-light text-white font-serif mb-4">Trips That Became Memories</h2>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Card 1: Weddings (Tafadzwa & Michael) */}
          <div className="glass-panel rounded-3xl overflow-hidden border border-[#c5a880]/10 flex flex-col md:flex-row h-full">
            {/* Left Column: Text Info */}
            <div className="p-8 space-y-6 flex-1 flex flex-col justify-between md:max-w-[50%]">
              <div className="space-y-4">
                <span className="text-[9px] tracking-[0.25em] text-[#c5a880] uppercase font-bold">FAMILY SAFARI</span>
                <h3 className="text-2xl font-light text-white font-serif">The Moyo Family</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed font-light">
                  A 7-day family safari across Victoria Falls and Hwange National Park.
                </p>

                {/* Draft and Result */}
                <div className="space-y-3 pt-3 border-t border-[#c5a880]/10 font-sans">
                  <div>
                    <h4 className="text-[10px] tracking-widest text-[#c5a880] uppercase font-semibold">The Brief:</h4>
                    <p className="text-[11px] text-[#f4ebd0]/70 leading-relaxed">Plan an affordable, unforgettable Zimbabwe trip for a family of five.</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] tracking-widest text-[#c5a880] uppercase font-semibold">The Result:</h4>
                    <p className="text-[11px] text-[#f4ebd0]/70 leading-relaxed">We helped a family of 5 travel Zimbabwe for under $2,000.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Media Content aspect-video / zoom */}
            <div className="relative aspect-video md:aspect-auto md:w-1/2 min-h-[220px] group overflow-hidden bg-black/60 border-t md:border-t-0 md:border-l border-[#c5a880]/10 flex flex-col justify-end">
              <Image
                src="/wedding_card.png"
                alt="The Moyo Family Safari"
                fill
                className="object-cover gsap-reveal-image transition-transform duration-7000 ease-out group-hover:scale-105"
                style={{ opacity: 0.15 }}
              />
              <div className="absolute inset-0 bg-black/35 group-hover:opacity-60 transition-opacity duration-300 z-10" />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <button
                  onClick={() => handlePlayVideo("The Moyo Family safari journey")}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:scale-110 hover:bg-[#c5a880]/90 hover:text-[#050507] hover:border-transparent transition-all duration-300 shadow-2xl cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current translate-x-0.5" />
                </button>
              </div>

              {/* Floating Quote Overlaid */}
              <div className="relative z-20 p-4 bg-[#c5a880]/90 text-[#050507] m-3 rounded-xl backdrop-blur-md">
                <p className="text-[11px] italic leading-relaxed font-semibold">
                  "They planned every detail so we could just relax and enjoy the trip."
                </p>
                <p className="text-[8px] tracking-widest uppercase mt-1 font-bold">— The Moyo Family</p>
              </div>
            </div>
          </div>

          {/* Card 2: Corporate (Global Summit 2024) */}
          <div className="glass-panel rounded-3xl overflow-hidden border border-[#c5a880]/10 flex flex-col md:flex-row h-full">
            {/* Left Column: Text Info */}
            <div className="p-8 space-y-6 flex-1 flex flex-col justify-between md:max-w-[50%]">
              <div className="space-y-4">
                <span className="text-[9px] tracking-[0.25em] text-[#c5a880] uppercase font-bold">HONEYMOON ESCAPE</span>
                <h3 className="text-2xl font-light text-white font-serif">Sarah & James</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed font-light">
                  A romantic 10-day honeymoon through Zimbabwe's most iconic destinations.
                </p>

                {/* Draft and Result */}
                <div className="space-y-3 pt-3 border-t border-[#c5a880]/10 font-sans">
                  <div>
                    <h4 className="text-[10px] tracking-widest text-[#c5a880] uppercase font-semibold">The Brief:</h4>
                    <p className="text-[11px] text-[#f4ebd0]/70 leading-relaxed">Design a luxury honeymoon with safari, waterfalls and lakeside relaxation.</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] tracking-widest text-[#c5a880] uppercase font-semibold">The Result:</h4>
                    <p className="text-[11px] text-[#f4ebd0]/70 leading-relaxed">A seamless itinerary with handpicked lodges and private guided tours.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Media Content aspect-video / zoom */}
            <div className="relative aspect-video md:aspect-auto md:w-1/2 min-h-[220px] group overflow-hidden bg-black/60 border-t md:border-t-0 md:border-l border-[#c5a880]/10 flex flex-col justify-end">
              <Image
                src="/conference_card.png"
                alt="Sarah & James Honeymoon"
                fill
                className="object-cover gsap-reveal-image transition-transform duration-7000 ease-out group-hover:scale-105"
                style={{ opacity: 0.15 }}
              />
              <div className="absolute inset-0 bg-[#0d0714]/30 group-hover:opacity-50 transition-opacity duration-300 z-10" />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <button
                  onClick={() => handlePlayVideo("Sarah & James honeymoon journey")}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:scale-110 hover:bg-[#c5a880]/90 hover:text-[#050507] hover:border-transparent transition-all duration-300 shadow-2xl cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current translate-x-0.5" />
                </button>
              </div>

              {/* Floating Quote Overlaid */}
              <div className="relative z-20 p-4 bg-[#1b152b]/95 text-violet-100 m-3 rounded-xl border border-violet-500/25">
                <p className="text-[11px] italic leading-relaxed font-semibold">
                  "Everything was planned perfectly. The best trip of our lives."
                </p>
                <p className="text-[8px] tracking-widest uppercase mt-1 font-bold text-violet-400">— Sarah & James</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6) OUR PROCESS SECTION (NO-IMAGE SECTION: Uses background image with parallax and GSAP reveal overlay) */}
      <section id="about" className="relative py-16 md:py-24 border-t border-b border-[#c5a880]/15 gsap-section-bg overflow-hidden bg-black">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="/victoria_falls_banner.png"
            alt="Scenic Falls Parallax"
            fill
            className="object-cover gsap-reveal-bg-img pointer-events-none"
            style={{ opacity: 0.2 }}
          />
          <div className="absolute inset-0 bg-black/60 z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 gsap-fade-up">
            <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block mb-3">How It Works</span>
            <h2 className="text-3xl md:text-5xl font-light text-white font-serif mb-4">Our Process: From Idea to Itinerary</h2>
          </div>

          {/* 4-column timeline */}
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 gsap-timeline-container">
            {/* Connector Line (Desktop Only) */}
            <div className="absolute top-12 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-[#c5a880]/10 via-[#c5a880]/30 to-[#c5a880]/10 z-0 hidden md:block" />

            {[
              {
                step: "1",
                title: "Build Your Trip",
                desc: "Answer a few quick questions about your travel style, budget and dates."
              },
              {
                step: "2",
                title: "Get Your Plan",
                desc: "We craft a personalized itinerary with stays, activities and live pricing."
              },
              {
                step: "3",
                title: "Confirm & Book",
                desc: "Review your plan, receive an exact quote and confirm your booking."
              },
              {
                step: "4",
                title: "Travel & Explore",
                desc: "Arrive to a seamless, expertly organized Zimbabwe adventure."
              }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center px-4 gsap-timeline-step">
                {/* Step Number Circle */}
                <div className="w-14 h-14 rounded-full bg-[#050507] border border-[#c5a880]/30 flex items-center justify-center mb-6 shadow-xl relative group-hover:border-[#c5a880] transition-colors duration-300">
                  <span className="text-sm font-serif font-semibold text-[#c5a880]">{item.step}</span>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">{item.title}</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7) TESTIMONIALS / CLIENT REACTIONS (NO-IMAGE SECTION: Uses background image with parallax and GSAP reveal overlay) */}
      <section id="clients" className="relative py-16 md:py-24 border-b border-[#c5a880]/15 gsap-section-bg overflow-hidden bg-black">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="/hero_wedding.png"
            alt="Scenic Falls Parallax"
            fill
            className="object-cover gsap-reveal-bg-img pointer-events-none"
            style={{ opacity: 0.2 }}
          />
          <div className="absolute inset-0 bg-black/60 z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 gsap-fade-up">
            <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block mb-3">Traveler Reviews</span>
            <h2 className="text-3xl md:text-5xl font-light text-white font-serif mb-4">What Our Travelers Say</h2>
          </div>

          {/* 2 Testimonial Cards Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Testimonial Card 1 */}
            <div className="glass-panel p-8 rounded-3xl border border-[#c5a880]/15 flex flex-col sm:flex-row gap-6 items-start gsap-fade-up">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[#c5a880]/30 shadow-md">
                <Image
                  src="/avatar1.png"
                  alt="Tanya, Family Trip"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-lg font-medium text-white leading-tight">Family Traveler</h4>
                  <div className="flex items-center text-[#c5a880]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#f4ebd0]/80 leading-relaxed font-light italic">
                  "From the first message, they made planning effortless. Every stay, tour and detail was sorted. We treasure the memories forever."
                </p>
                <p className="text-[10px] tracking-widest text-[#c5a880] uppercase font-medium">— Tanya, Family Trip</p>
              </div>
            </div>

            {/* Testimonial Card 2 */}
            <div className="glass-panel p-8 rounded-3xl border border-[#c5a880]/15 flex flex-col sm:flex-row gap-6 items-start gsap-fade-up">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[#c5a880]/30 shadow-md bg-[#121218] flex items-center justify-center">
                <span className="text-lg font-serif font-bold text-[#c5a880]">JP</span>
              </div>
              <div className="flex-1 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-lg font-medium text-white leading-tight">Honeymoon Traveler</h4>
                  <div className="flex items-center text-[#c5a880]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#f4ebd0]/80 leading-relaxed font-light italic">
                  "Communication was fast, clear and professional. The trip went beyond our expectations. Highly recommended for any traveler."
                </p>
                <p className="text-[10px] tracking-widest text-[#c5a880] uppercase font-medium">— Jason P., Honeymoon Trip</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8) WHY VICTORIA FALLS BANNER SECTION */}
      <section className="relative w-full overflow-hidden py-24 md:py-32 border-b border-[#c5a880]/15">
        {/* Background Scenic Image */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="/victoria_falls_banner.png"
            alt="Scenic view of Victoria Falls"
            fill
            className="object-cover gsap-reveal-bg-img"
            style={{ opacity: 0.15 }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/90 to-[#050507]/45 z-10" />
          <div className="absolute inset-0 bg-[#050507]/50 z-10" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Column Content */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-light text-white font-serif leading-tight">
                WHY VICTORIA FALLS?<br />
                More than a destination.<br />
                It's a feeling.
              </h2>

              {/* 2x2 Feature points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#c5a880]/15 flex items-center justify-center shrink-0">
                    <Compass className="w-4 h-4 text-[#c5a880]" />
                  </div>
                  <span className="text-[10px] tracking-wider uppercase text-white font-medium">Breathtaking Landscapes</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#c5a880]/15 flex items-center justify-center shrink-0">
                    <Sun className="w-4 h-4 text-[#c5a880]" />
                  </div>
                  <span className="text-[10px] tracking-wider uppercase text-white font-medium">World-Class Safari & Wildlife</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#c5a880]/15 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4 text-[#c5a880]" />
                  </div>
                  <span className="text-[10px] tracking-wider uppercase text-white font-medium">Exclusive Destination</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#c5a880]/15 flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4 text-[#c5a880]" />
                  </div>
                  <span className="text-[10px] tracking-wider uppercase text-white font-medium">Unforgettable Experience</span>
                </div>
              </div>
            </div>

            {/* Right Column Action Overlaid card */}
            <div className="flex flex-col lg:items-end justify-center">
              <div className="glass-panel p-8 rounded-2xl max-w-md border border-[#c5a880]/20 space-y-6 lg:text-left">
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed font-light">
                  From the roar of the falls to golden safari sunsets, Victoria Falls is the perfect start to an unforgettable Zimbabwe journey.
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-widest bg-transparent border border-[#c5a880] text-[#c5a880] hover:bg-[#c5a880] hover:text-[#050507] rounded-full transition-all duration-300 font-semibold"
                >
                  Explore Destinations
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 9) FINAL CTA SECTION & FOOTER (NO-IMAGE SECTION: Uses background image with parallax and GSAP reveal overlay) */}
      <section id="contact" className="relative py-20 md:py-28 gsap-section-bg overflow-hidden bg-black">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="/victoria_falls_banner.png"
            alt="Scenic Falls Parallax"
            fill
            className="object-cover gsap-reveal-bg-img pointer-events-none"
            style={{ opacity: 0.2 }}
          />
          <div className="absolute inset-0 bg-black/60 z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4 gsap-fade-up">
            <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block">Get In Touch</span>
            <h2 className="text-3xl md:text-5xl font-light text-white font-serif leading-tight">Ready to Plan Your Zimbabwe Adventure?</h2>
            <p className="text-sm text-[#f4ebd0]/70 font-light">
              Tell us your travel style and we'll build your perfect trip in minutes.
            </p>
          </div>

          {/* Action Cards Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 relative">
            {/* OR badge inside center */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-[#050507] border border-[#c5a880] shadow-[0_0_10px_rgba(197,168,128,0.2)]">
              <span className="text-[10px] font-serif text-[#c5a880] uppercase font-semibold">OR</span>
            </div>

            {/* Card 1: Let's Create Your Wedding Story */}
            <div className="glass-panel p-8 md:p-12 rounded-3xl border border-[#c5a880]/20 bg-[#161310]/95 flex flex-col justify-between space-y-8 group transition-all duration-500 hover:shadow-[0_0_20px_rgba(197,168,128,0.15)] gsap-fade-up z-10">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#c5a880]/15 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-[#c5a880]" />
                </div>
                <h3 className="text-2xl font-light text-white font-serif">Build My Personalized Trip</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed font-light">
                  Answer a few quick questions and get a custom itinerary matched to you.
                </p>
              </div>
              <div>
                <button
                  onClick={() => alert("Thank you! Trip Planner Coming Soon.")}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 text-[10px] uppercase tracking-widest bg-[#c5a880] text-[#050507] hover:bg-white transition-colors duration-300 rounded-full font-bold cursor-pointer"
                >
                  Build My Trip
                </button>
              </div>
            </div>

            {/* Card 2: Plan Your Next Production */}
            <div className="glass-panel p-8 md:p-12 rounded-3xl border border-violet-500/25 bg-[#120f1a]/95 flex flex-col justify-between space-y-8 group transition-all duration-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] gsap-fade-up z-10">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-violet-400" />
                </div>
                <h3 className="text-2xl font-light text-white font-serif">Get an Exact Trip Quote</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed font-light">
                  Share your dates and group size for a detailed cost breakdown.
                </p>
              </div>
              <div>
                <button
                  onClick={() => alert("Thank you! Quote Request Coming Soon.")}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 text-[10px] uppercase tracking-widest bg-violet-600 text-white hover:bg-violet-500 transition-colors duration-300 rounded-full font-bold cursor-pointer"
                >
                  Get Exact Quote
                </button>
              </div>
            </div>

          </div>

          {/* Footer */}
          <footer className="pt-16 border-t border-[#c5a880]/15 gsap-fade-up relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">

              {/* Column 1 */}
              <div className="col-span-2 md:col-span-1 space-y-4">
                <div className="flex items-center">
                  <Image
                    src="/mmslogo.webp"
                    alt="MMS Logo"
                    width={130}
                    height={38}
                    className="object-contain"
                  />
                </div>
                <p className="text-xs text-[#f4ebd0]/60 leading-relaxed font-light">
                  Helping travelers plan personalized, unforgettable journeys across Zimbabwe, from Victoria Falls to Hwange and Lake Kariba.
                </p>
              </div>

              {/* Column 2 */}
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">Experiences</h4>
                <ul className="space-y-2 text-xs text-[#f4ebd0]/60 font-light">
                  <li><a href="#experiences" className="hover:text-white transition-colors">Safari & Adventure</a></li>
                  <li><a href="#experiences" className="hover:text-white transition-colors">Family Trips</a></li>
                  <li><a href="#experiences" className="hover:text-white transition-colors">Honeymoons</a></li>
                  <li><a href="#experiences" className="hover:text-white transition-colors">Luxury Getaways</a></li>
                </ul>
              </div>

              {/* Column 3 */}
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">Gallery</h4>
                <ul className="space-y-2 text-xs text-[#f4ebd0]/60 font-light">
                  <li><a href="#gallery" className="hover:text-white transition-colors">Victoria Falls</a></li>
                  <li><a href="#gallery" className="hover:text-white transition-colors">Hwange National Park</a></li>
                  <li><a href="#gallery" className="hover:text-white transition-colors">Lake Kariba</a></li>
                  <li><a href="#gallery" className="hover:text-white transition-colors">Traveler Journeys</a></li>
                </ul>
              </div>

              {/* Column 4 */}
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">Company</h4>
                <ul className="space-y-2 text-xs text-[#f4ebd0]/60 font-light">
                  <li><a href="#about" className="hover:text-white transition-colors">About Our Team</a></li>
                  <li><a href="#about" className="hover:text-white transition-colors">Partnerships</a></li>
                  <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
                  <li><a href="#about" className="hover:text-white transition-colors">FAQS</a></li>
                </ul>
              </div>

            </div>

            {/* Bottom Copyright bar */}
            <div className="pt-8 border-t border-[#c5a880]/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#f4ebd0]/40 gap-4">
              <p>© {new Date().getFullYear()} MMS Travel. All rights reserved.</p>
              <div className="flex space-x-6">
                <a href="#" className="hover:text-[#c5a880] transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-[#c5a880] transition-colors">Terms of Service</a>
              </div>
            </div>
          </footer>
        </div>
      </section>

      {/* Video Modal Player */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6">
            <div className="relative w-full max-w-4xl bg-[#0b0b0f] rounded-2xl overflow-hidden border border-[#c5a880]/30 shadow-2xl">
              {/* Close Button */}
              <button
                onClick={closeVideo}
                className="absolute top-4 right-4 text-white hover:text-[#c5a880] bg-black/50 p-2 rounded-full z-10 transition-colors duration-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Video placeholder display */}
              <div className="aspect-video w-full relative flex items-center justify-center bg-black">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0c071a]/30 via-[#1a0f30]/20 to-[#050507]/40 z-0" />
                <div className="relative text-center space-y-4 p-8 z-10">
                  <div className="w-16 h-16 rounded-full bg-[#c5a880]/15 flex items-center justify-center mx-auto animate-pulse">
                    <Play className="w-6 h-6 text-[#c5a880] fill-current" />
                  </div>
                  <h3 className="text-xl font-serif text-white uppercase tracking-wider">{activeVideo}</h3>
                  <p className="text-xs text-[#f4ebd0]/60 max-w-md mx-auto">
                    Loading traveler journey preview... This modal is an interactive demonstration. In a production site, this would embed a video of the trip.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
