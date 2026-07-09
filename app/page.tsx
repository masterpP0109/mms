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
  ChevronRight,
  Camera,
  Calendar,
  Megaphone,
  Palette,
  PenTool
} from "lucide-react";

export default function Home() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play Hero carousel every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === 2 ? 0 : prev + 1));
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
      tag: "Weddings & Elopements",
      title: "Your Love Story, Beautifully Told.",
      desc: "We capture every glance, every laugh, every tear that makes your day yours — a cinematic love story you'll treasure forever.",
      btnText: "Begin Your Story",
      link: "#weddings-experience"
    },
    {
      image: "/hero_conference.png",
      tag: "Corporate & Event Productions",
      title: "Events That Spark Genuine Connection.",
      desc: "From brand launches to conferences, we craft productions that make audiences laugh, feel inspired, and remember your story.",
      btnText: "Start Your Epic Event Journey",
      link: "#corporate-experience"
    },
    {
      image: "/DSC_7504.jpg",
      tag: "Brand Storytelling",
      title: "Your Brand Story, Authentically Told.",
      desc: "We create films and visual content that help your brand connect with audiences, build trust, and inspire action.",
      btnText: "Capture Your Brand",
      link: "#builder"
    }
  ];

  // Our Services configuration
  const services = [
    {
      title: "Visual Storytelling",
      image: "/wedding_card.png",
      alt: "Visual storytelling through photography and videography",
      desc: "At MMS, we believe that every image and every frame carries the power to tell a story. Through photography and videography, we transform fleeting moments into timeless narratives. Weddings become emotional journeys, corporate events turn into polished brand statements, and lifestyle shoots capture authentic personality.",
      items: [
        { label: "Photography", icon: Camera },
        { label: "Videography", icon: Video }
      ],
      cta: "Get Started"
    },
    {
      title: "Event Experiences",
      image: "/conference_card.png",
      alt: "Event experiences, planning and coordination",
      desc: "An event is more than a gathering; it is an experience that reflects identity, culture, and purpose. At MMS, we design and coordinate events that are seamless, memorable, and tailored to client needs. From destination weddings in Victoria Falls to corporate conferences and creative showcases, our planning team ensures every detail is handled with care.",
      items: [
        { label: "Corporate Experiences", icon: Users },
        { label: "Event Planning", icon: Calendar }
      ],
      cta: "Start Planning"
    },
    {
      title: "Digital Presence",
      image: "/DSC_7504.jpg",
      alt: "Digital presence, social media and branding",
      desc: "In today's world, a story must live beyond the physical event. MMS extends your narrative into the digital space through social media campaigns, content strategy, and branding support. Whether it's a wedding highlight reel shared online, a corporate campaign built for brand consistency, or influencer content crafted for authenticity, our digital solutions ensure visibility and growth.",
      items: [
        { label: "Social Media Marketing", icon: Megaphone },
        { label: "Branding", icon: Palette },
        { label: "Content Strategy", icon: PenTool }
      ],
      cta: "Get Started"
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
              {["Home", "Services", "Experiences", "Gallery", "About", "Clients", "Contact"].map((item) => (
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
        <div className="relative h-[80vh] min-h-[580px] w-full overflow-hidden bg-black flex items-center justify-center z-10 pt-16 md:pt-20">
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
                className="object-cover scale-105 animate-[zoom_20s_infinite_alternate] bright-image"
                style={{ opacity: 0.55 }}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/60" />
            </motion.div>
          </AnimatePresence>

          {/* Slide Text Content - Left Aligned with Shade */}
          <div className="relative z-20 w-full h-full flex items-center pl-6 md:pl-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6 max-w-2xl relative z-10"
              >
                <div className="absolute inset-y-0 -right-32 w-64 bg-gradient-to-r from-transparent via-[#050507]/60 to-[#050507] z-0 pointer-events-none hidden md:block" />
                <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-bold block">
                  {slides[currentSlide].tag}
                </span>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-white leading-tight font-serif">
                  {slides[currentSlide].title}
                </h1>

                <p className="text-xs sm:text-sm md:text-base text-[#f4ebd0]/80 tracking-wide font-light leading-relaxed max-w-lg">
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
            onClick={() => setCurrentSlide((prev) => (prev === 2 ? 0 : prev + 1))}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full border border-[#c5a880]/30 text-white hover:bg-[#c5a880] hover:text-[#050507] hover:border-transparent transition-all duration-300 cursor-pointer hidden sm:block"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev === 2 ? 0 : prev + 1))}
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
              <p className="text-[9px] tracking-[0.15em] text-[#c5a880] uppercase font-semibold mb-1">Execution</p>
              <p className="text-xs text-white font-medium">in 12+ Countries</p>
            </div>
            {/* Item 2 */}
            <div className="flex flex-col items-center justify-center p-3 pt-6 md:p-0">
              <MessageSquare className="w-5 h-5 text-[#c5a880] mb-3" />
              <p className="text-[9px] tracking-[0.15em] text-[#c5a880] uppercase font-semibold mb-1">24hr</p>
              <p className="text-xs text-white font-medium">Avg. Response Time</p>
            </div>
            {/* Item 3 */}
            <div className="flex flex-col items-center justify-center p-3 pt-6 md:p-0">
              <Shield className="w-5 h-5 text-[#c5a880] mb-3" />
              <p className="text-[9px] tracking-[0.15em] text-[#c5a880] uppercase font-semibold mb-1">Licensed, Insured</p>
              <p className="text-xs text-white font-medium">& Drone Certified</p>
            </div>
            {/* Item 4 */}
            <div className="flex flex-col items-center justify-center p-3 pt-6 md:p-0">
              <Users className="w-5 h-5 text-[#c5a880] mb-3" />
              <p className="text-[9px] tracking-[0.15em] text-[#c5a880] uppercase font-semibold mb-1">Trusted by Tourism</p>
              <p className="text-xs text-white font-medium">& Corporate Brands</p>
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

      {/* 2b) OUR SERVICES SECTION */}
      <section id="services" className="relative py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gsap-section-bg">
        <div className="text-center mb-16 gsap-fade-up">
          <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block mb-3">What We Offer</span>
          <h2 className="text-3xl md:text-5xl font-light text-white font-serif mb-4">Our Services</h2>
          <p className="text-sm md:text-base text-[#f4ebd0]/70 font-light max-w-xl mx-auto">
            End-to-end multimedia crafted with creativity and precision.
          </p>
        </div>

        <div className="space-y-16 md:space-y-24">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              {/* Image side */}
              <div
                className={`relative rounded-3xl overflow-hidden glass-panel border border-[#c5a880]/15 aspect-[4/3] group ${idx % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover gsap-reveal-image bright-image transition-transform duration-7000 ease-out group-hover:scale-105"
                  style={{ opacity: 0.75 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/40 to-transparent z-10" />
              </div>

              {/* Text side */}
              <div className={`space-y-6 gsap-fade-up ${idx % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
                <h3 className="text-2xl md:text-3xl font-light text-white font-serif">{service.title}</h3>
                <p className="text-sm text-[#f4ebd0]/70 leading-relaxed font-light max-w-xl">
                  {service.desc}
                </p>

                {/* Sub-service cards */}
                <div className="flex flex-wrap gap-4 pt-2">
                  {service.items.map((item) => (
                    <div
                      key={item.label}
                      className="glass-panel flex flex-col items-center justify-center gap-3 w-32 h-28 rounded-2xl border border-[#c5a880]/20 hover:border-[#c5a880]/50 transition-all duration-300 text-center px-3"
                    >
                      <span className="text-xs text-white font-medium leading-tight">{item.label}</span>
                      <item.icon className="w-5 h-5 text-[#c5a880]" />
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-widest bg-gradient-to-r from-[#b48a3d] to-[#c5a880] text-[#050507] font-semibold rounded-full hover:brightness-110 hover:shadow-lg hover:shadow-[#b48a3d]/20 transition-all duration-300"
                  >
                    {service.cta}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3) CHOOSE YOUR EXPERIENCE SECTION */}
      <section id="experiences" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block mb-3">Your Journey Begins Here</span>
          <h2 className="text-3xl md:text-5xl font-light text-white font-serif mb-4">Choose Your Experience</h2>
          <p className="text-sm md:text-base text-[#f4ebd0]/70 font-light max-w-xl mx-auto">
            Two paths. One premier cinematic excellence.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 z-10">
          {/* OR Badge in Center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-[#050507] border border-[#c5a880] shadow-[0_0_15px_rgba(197,168,128,0.3)]">
            <span className="text-xs font-serif text-[#c5a880] tracking-wider uppercase font-semibold">OR</span>
          </div>

          {/* Left Experience Card - Weddings */}
          <div id="weddings-experience" className="group relative rounded-3xl overflow-hidden glass-panel border border-[#c5a880]/15 flex flex-col h-full min-h-[460px] justify-between p-8 md:p-12 transition-all duration-500 hover:border-[#c5a880]/40">
            {/* Background Image with Zoom & Dark Gradient */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src="/wedding_card.png"
                alt="Weddings & Elopements"
                fill
                className="object-cover gsap-reveal-bg-img transition-transform duration-7000 ease-out group-hover:scale-105"
                style={{ opacity: 0.1 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/85 to-transparent z-10" />
            </div>

            {/* Top Text content */}
            <div className="relative z-20 space-y-4">
              <span className="text-[10px] tracking-[0.3em] text-[#c5a880] uppercase font-bold block">WEDDINGS & ELOPEMENTS</span>

              {/* Bullet Points list */}
              <ul className="space-y-3 pt-6 font-sans text-sm text-[#f4ebd0]/85 font-light">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Destination Weddings</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Elopements</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Emotional Wedding Films</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Planning Support</span>
                </li>
              </ul>
            </div>

            {/* Bottom Button */}
            <div className="relative z-20 pt-8">
              <a
                href="#contact"
                className="group/btn inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#c5a880] group-hover:text-white transition-colors duration-300 font-semibold"
              >
                <span>Explore Wedding Experiences</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
              </a>
            </div>
          </div>

          {/* Right Experience Card - Corporate */}
          <div id="corporate-experience" className="group relative rounded-3xl overflow-hidden glass-panel border border-[#c5a880]/15 flex flex-col h-full min-h-[460px] justify-between p-8 md:p-12 transition-all duration-500 hover:border-[#c5a880]/40">
            {/* Background Image with Zoom & Dark Gradient */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src="/conference_card.png"
                alt="Corporate Events"
                fill
                className="object-cover gsap-reveal-bg-img transition-transform duration-7000 ease-out group-hover:scale-105"
                style={{ opacity: 0.1 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/85 to-transparent z-10" />
            </div>

            {/* Top Text content */}
            <div className="relative z-10 space-y-4">
              <span className="text-[10px] tracking-[0.3em] text-[#c5a880] uppercase font-bold block">CORPORATE & EVENTS</span>

              {/* Bullet Points list */}
              <ul className="space-y-3 pt-6 font-sans text-sm text-[#f4ebd0]/85 font-light">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Conferences</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Live Streaming</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Corporate Events</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                  <span>Brand Productions</span>
                </li>
              </ul>
            </div>

            {/* Bottom Button */}
            <div className="relative z-10 pt-8">
              <a
                href="#contact"
                className="group/btn inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#c5a880] group-hover:text-white transition-colors duration-300 font-semibold"
              >
                <span>Explore Event Solutions</span>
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
              We handle the details, so you can focus on the experience.
            </p>
          </div>

          {/* 4-column service features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Compass,
                title: "Local Expertise",
                desc: "We coordinate trusted local venues, planners and experiences."
              },
              {
                icon: Video,
                title: "Remote Planning",
                desc: "Virtual consultations and collaborative planning from anywhere."
              },
              {
                icon: Award,
                title: "Vendor Reliability",
                desc: "Professional timelines, clear communication and dependable execution."
              },
              {
                icon: Sun,
                title: "Travel-Friendly Delivery",
                desc: "Post online, previews and digital delivery worldwide."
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
          <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block mb-3">Our Featured Work</span>
          <h2 className="text-3xl md:text-5xl font-light text-white font-serif mb-4">Stories That Became Memories</h2>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Card 1: Weddings (Tafadzwa & Michael) */}
          <div className="glass-panel rounded-3xl overflow-hidden border border-[#c5a880]/10 flex flex-col md:flex-row h-full">
            {/* Left Column: Text Info */}
            <div className="p-8 space-y-6 flex-1 flex flex-col justify-between md:max-w-[50%]">
              <div className="space-y-4">
                <span className="text-[9px] tracking-[0.25em] text-[#c5a880] uppercase font-bold">WEDDING STORY</span>
                <h3 className="text-2xl font-light text-white font-serif">Tafadzwa & Michael</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed font-light">
                  An intimate destination wedding overlooking Victoria Falls.
                </p>

                {/* Draft and Result */}
                <div className="space-y-3 pt-3 border-t border-[#c5a880]/10 font-sans">
                  <div>
                    <h4 className="text-[10px] tracking-widest text-[#c5a880] uppercase font-semibold">The Draft:</h4>
                    <p className="text-[11px] text-[#f4ebd0]/70 leading-relaxed">Capture the raw emotion and beauty of their story on a lifetime trip.</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] tracking-widest text-[#c5a880] uppercase font-semibold">The Result:</h4>
                    <p className="text-[11px] text-[#f4ebd0]/70 leading-relaxed">A cinematic film that brought them back to every feeling.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Media Content aspect-video / zoom */}
            <div className="relative aspect-video md:aspect-auto md:w-1/2 min-h-[220px] group overflow-hidden bg-black/60 border-t md:border-t-0 md:border-l border-[#c5a880]/10 flex flex-col justify-end">
              <Image
                src="/wedding_card.png"
                alt="Tafadzwa & Michael Wedding Story"
                fill
                className="object-cover gsap-reveal-image transition-transform duration-7000 ease-out group-hover:scale-105"
                style={{ opacity: 0.15 }}
              />
              <div className="absolute inset-0 bg-black/35 group-hover:opacity-60 transition-opacity duration-300 z-10" />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <button
                  onClick={() => handlePlayVideo("Tafadzwa & Michael wedding film")}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:scale-110 hover:bg-[#c5a880]/90 hover:text-[#050507] hover:border-transparent transition-all duration-300 shadow-2xl cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current translate-x-0.5" />
                </button>
              </div>

              {/* Floating Quote Overlaid */}
              <div className="relative z-20 p-4 bg-[#c5a880]/90 text-[#050507] m-3 rounded-xl backdrop-blur-md">
                <p className="text-[11px] italic leading-relaxed font-semibold">
                  "They didn't just capture our wedding, they captured how it felt."
                </p>
                <p className="text-[8px] tracking-widest uppercase mt-1 font-bold">— Tafadzwa & Michael</p>
              </div>
            </div>
          </div>

          {/* Card 2: Corporate (Global Summit 2024) */}
          <div className="glass-panel rounded-3xl overflow-hidden border border-[#c5a880]/10 flex flex-col md:flex-row h-full">
            {/* Left Column: Text Info */}
            <div className="p-8 space-y-6 flex-1 flex flex-col justify-between md:max-w-[50%]">
              <div className="space-y-4">
                <span className="text-[9px] tracking-[0.25em] text-[#c5a880] uppercase font-bold">CORPORATE EVENT</span>
                <h3 className="text-2xl font-light text-white font-serif">Global Summit 2024</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed font-light">
                  A multi-day international conference with 500+ delegates.
                </p>

                {/* Draft and Result */}
                <div className="space-y-3 pt-3 border-t border-[#c5a880]/10 font-sans">
                  <div>
                    <h4 className="text-[10px] tracking-widest text-[#c5a880] uppercase font-semibold">The Draft:</h4>
                    <p className="text-[11px] text-[#f4ebd0]/70 leading-relaxed">Deliver a seamless, live-streamed experience across multiple sessions.</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] tracking-widest text-[#c5a880] uppercase font-semibold">The Result:</h4>
                    <p className="text-[11px] text-[#f4ebd0]/70 leading-relaxed">Flawless execution, global reach and dynamic content.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Media Content aspect-video / zoom */}
            <div className="relative aspect-video md:aspect-auto md:w-1/2 min-h-[220px] group overflow-hidden bg-black/60 border-t md:border-t-0 md:border-l border-[#c5a880]/10 flex flex-col justify-end">
              <Image
                src="/conference_card.png"
                alt="Global Summit 2024 Production"
                fill
                className="object-cover gsap-reveal-image transition-transform duration-7000 ease-out group-hover:scale-105"
                style={{ opacity: 0.15 }}
              />
              <div className="absolute inset-0 bg-[#0d0714]/30 group-hover:opacity-50 transition-opacity duration-300 z-10" />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <button
                  onClick={() => handlePlayVideo("Global Summit 2024 production")}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:scale-110 hover:bg-[#c5a880]/90 hover:text-[#050507] hover:border-transparent transition-all duration-300 shadow-2xl cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current translate-x-0.5" />
                </button>
              </div>

              {/* Floating Quote Overlaid */}
              <div className="relative z-20 p-4 bg-[#1b152b]/95 text-violet-100 m-3 rounded-xl border border-violet-500/25">
                <p className="text-[11px] italic leading-relaxed font-semibold">
                  "Professional, reliable and incredibly easy to work with."
                </p>
                <p className="text-[8px] tracking-widest uppercase mt-1 font-bold text-violet-400">— Events Director</p>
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
            <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block mb-3">Our Workflow</span>
            <h2 className="text-3xl md:text-5xl font-light text-white font-serif mb-4">Our Process: A Smooth Journey To Your Story</h2>
          </div>

          {/* 4-column timeline */}
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 gsap-timeline-container">
            {/* Connector Line (Desktop Only) */}
            <div className="absolute top-12 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-[#c5a880]/10 via-[#c5a880]/30 to-[#c5a880]/10 z-0 hidden md:block" />

            {[
              {
                step: "1",
                title: "Discovery & Vision",
                desc: "We get to know you, your story and what matters most."
              },
              {
                step: "2",
                title: "Planning Together",
                desc: "We craft a custom plan and align every detail with your goals."
              },
              {
                step: "3",
                title: "Capturing the Experience",
                desc: "Our expert team captures every moment with creativity and precision."
              },
              {
                step: "4",
                title: "Delivering Your Story",
                desc: "You receive a cinematic masterpiece to relive for years to come."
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
            <span className="text-[10px] tracking-[0.4em] text-[#c5a880] uppercase font-semibold block mb-3">Client Feedback</span>
            <h2 className="text-3xl md:text-5xl font-light text-white font-serif mb-4">What Our Clients Say</h2>
          </div>

          {/* 2 Testimonial Cards Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Testimonial Card 1 */}
            <div className="glass-panel p-8 rounded-3xl border border-[#c5a880]/15 flex flex-col sm:flex-row gap-6 items-start gsap-fade-up">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[#c5a880]/30 shadow-md">
                <Image
                  src="/avatar1.png"
                  alt="Tanya, Bride"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-lg font-medium text-white leading-tight">Wedding Client</h4>
                  <div className="flex items-center text-[#c5a880]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#f4ebd0]/80 leading-relaxed font-light italic">
                  "From the moment we spoke, they made us feel at ease. On the day, they were invisible but captured everything. We treasure our film forever."
                </p>
                <p className="text-[10px] tracking-widest text-[#c5a880] uppercase font-medium">— Tanya, Bride</p>
              </div>
            </div>

            {/* Testimonial Card 2 */}
            <div className="glass-panel p-8 rounded-3xl border border-[#c5a880]/15 flex flex-col sm:flex-row gap-6 items-start gsap-fade-up">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[#c5a880]/30 shadow-md bg-[#121218] flex items-center justify-center">
                <span className="text-lg font-serif font-bold text-[#c5a880]">JP</span>
              </div>
              <div className="flex-1 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-lg font-medium text-white leading-tight">International Corporate Client</h4>
                  <div className="flex items-center text-[#c5a880]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#f4ebd0]/80 leading-relaxed font-light italic">
                  "Communications were fast, clear and professional. The team delivered beyond expectations. Highly recommended for global events."
                </p>
                <p className="text-[10px] tracking-widest text-[#c5a880] uppercase font-medium">— Jason P., Events Manager</p>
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
                  <span className="text-[10px] tracking-wider uppercase text-white font-medium">Unique Light & Atmosphere</span>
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
                  From the roar of the falls to the golden sunsets, Victoria Falls provides the perfect backdrop for stories that last.
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-widest bg-transparent border border-[#c5a880] text-[#c5a880] hover:bg-[#c5a880] hover:text-[#050507] rounded-full transition-all duration-300 font-semibold"
                >
                  Discover the Art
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
            <h2 className="text-3xl md:text-5xl font-light text-white font-serif leading-tight">Ready to Create Something Unforgettable?</h2>
            <p className="text-sm text-[#f4ebd0]/70 font-light">
              Let's bring your vision to life in one of the world's most extraordinary places.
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
                <h3 className="text-2xl font-light text-white font-serif">Let's Create Your Wedding Story</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed font-light">
                  Tell us your vision and we'll help craft an unforgettable experience.
                </p>
              </div>
              <div>
                <button
                  onClick={() => alert("Thank you! Wedding Inquiry Form Coming Soon.")}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 text-[10px] uppercase tracking-widest bg-[#c5a880] text-[#050507] hover:bg-white transition-colors duration-300 rounded-full font-bold cursor-pointer"
                >
                  Start Planning Your Wedding
                </button>
              </div>
            </div>

            {/* Card 2: Plan Your Next Production */}
            <div className="glass-panel p-8 md:p-12 rounded-3xl border border-violet-500/25 bg-[#120f1a]/95 flex flex-col justify-between space-y-8 group transition-all duration-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] gsap-fade-up z-10">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-violet-400" />
                </div>
                <h3 className="text-2xl font-light text-white font-serif">Plan Your Next Production</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed font-light">
                  Professional coverage and cinematic content tailored to your needs.
                </p>
              </div>
              <div>
                <button
                  onClick={() => alert("Thank you! Event Inquiry Form Coming Soon.")}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 text-[10px] uppercase tracking-widest bg-violet-600 text-white hover:bg-violet-500 transition-colors duration-300 rounded-full font-bold cursor-pointer"
                >
                  Plan Your Event Production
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
                  Crafting luxury wedding films and world-class event productions across the globe, set in the natural wonder of Victoria Falls.
                </p>
              </div>

              {/* Column 2 */}
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">Experiences</h4>
                <ul className="space-y-2 text-xs text-[#f4ebd0]/60 font-light">
                  <li><a href="#experiences" className="hover:text-white transition-colors">Destination Weddings</a></li>
                  <li><a href="#experiences" className="hover:text-white transition-colors">Luxury Elopements</a></li>
                  <li><a href="#experiences" className="hover:text-white transition-colors">Corporate Summits</a></li>
                  <li><a href="#experiences" className="hover:text-white transition-colors">Live Streaming Services</a></li>
                </ul>
              </div>

              {/* Column 3 */}
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">Gallery</h4>
                <ul className="space-y-2 text-xs text-[#f4ebd0]/60 font-light">
                  <li><a href="#gallery" className="hover:text-white transition-colors">Wedding Highlights</a></li>
                  <li><a href="#gallery" className="hover:text-white transition-colors">Corporate Keynotes</a></li>
                  <li><a href="#gallery" className="hover:text-white transition-colors">Scenic Drones</a></li>
                  <li><a href="#gallery" className="hover:text-white transition-colors">Client Work</a></li>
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
              <p>© {new Date().getFullYear()} MMS Cinematic Experiences. All rights reserved.</p>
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
                    Loading cinematic event sample... This modal serves as an interactive demonstration of media work. In a production site, this would embed a vimeo/youtube player.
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
