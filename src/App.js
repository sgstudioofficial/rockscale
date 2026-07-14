import React, { useState } from "react";
import "@/App.css";
import { 
  Instagram, 
  Youtube, 
  ArrowRight, 
  MessageSquare, 
  CheckCircle, 
  Video, 
  Camera, 
  Users, 
  Sparkles, 
  TrendingUp,
  MapPin,
  ChevronRight,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { LeadModal } from "@/components/LeadModal";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const brands = [
    "Jagdamba Jewellers",
    "GG Jewel Palace",
    "Fitfinity Gym",
    "CAS Computers",
    "Advocate Brijesh Mishra"
  ];

  return (
    <div className="min-h-screen bg-[#0B1221] text-white font-body selection:bg-[#60A5FA] selection:text-white">
      {/* 1. Header */}
      <header className="sticky top-0 z-50 bg-[#0B1221]/90 backdrop-blur-xl border-b border-[#1E293B]" data-testid="header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-heading text-2xl font-black tracking-tighter text-white hover:opacity-90" data-testid="logo-link">
            <img src="/logo.svg" alt="Rockscale Logo" className="h-8 w-8" />
            ROCKSCALE<span className="text-white">.</span>
          </a>

          <nav className="hidden md:flex items-center space-x-8" data-testid="nav-menu">
            <a href="#case-studies" className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors" data-testid="nav-link-case-studies">Case Studies</a>
            <a href="#why-us" className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors" data-testid="nav-link-why-us">Why Rockscale</a>
            <a href="#services" className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors" data-testid="nav-link-services">Services</a>
            <a href="#how-we-work" className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors" data-testid="nav-link-process">Our Process</a>
            <a href="#faq" className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors" data-testid="nav-link-faq">FAQ</a>
          </nav>

          <Button 
            variant="primary" 
            onClick={openModal}
            data-testid="header-cta-button"
            className="hidden sm:inline-flex"
          >
            Book a Strategy Call
          </Button>
          
          <Button 
            variant="primary" 
            onClick={openModal}
            data-testid="header-mobile-cta-button"
            className="sm:hidden text-xs py-1.5 h-8"
          >
            Book Call
          </Button>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center py-24 sm:py-32 overflow-hidden" data-testid="hero-section">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg" 
            alt="Hero Background Studio" 
            className="w-full h-full object-cover object-center opacity-40 scale-105 filter blur-[2px]"
          />
          <div className="absolute inset-0 bg-[#0B1221]/90 z-10" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <div className="max-w-3xl text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#60A5FA]/10 border border-[#60A5FA]/20 text-[#60A5FA] text-sm font-semibold mb-6 animate-pulse" data-testid="hero-badge">
              <Sparkles className="h-4 w-4" /> Personal Brand & Growth Agency
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl tracking-tighter font-bold leading-none text-white mb-8" data-testid="hero-headline">
              Your Brand Deserves More Than <span className="text-[#60A5FA]">Random Posts</span>.
            </h1>
            <p className="text-lg sm:text-xl text-[#94A3B8] mb-10 max-w-xl leading-relaxed" data-testid="hero-description">
              We engineer viral distribution systems and build premium visual identities that turn founders and corporate teams into industry leaders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="primary" 
                size="lg" 
                onClick={openModal}
                data-testid="hero-cta-button"
                className="group"
              >
                Start Growing Now 
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <a 
                href="#case-studies" 
                className="inline-flex items-center justify-center h-12 px-6 rounded-md border border-[#1E293B] bg-transparent text-sm font-semibold hover:bg-[#131F37] hover:text-white transition-colors"
                data-testid="hero-secondary-button"
              >
                View Case Studies
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust / Brands Strip */}
      <section className="py-8 bg-[#131F37] border-y border-[#1E293B] overflow-hidden" data-testid="brands-strip-section">
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-12 select-none">
            {/* Loop twice to create seamless loop */}
            {[...brands, ...brands, ...brands, ...brands].map((brand, index) => (
              <span 
                key={index}
                className="text-lg sm:text-xl font-heading font-black uppercase tracking-widest text-[#475569] hover:text-white transition-colors duration-300"
                data-testid={`brand-badge-${index}`}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Case Study Section */}
      <section id="case-studies" className="py-24 sm:py-32 bg-[#0B1221] border-b border-[#1E293B]" data-testid="case-study-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left mb-16">
            <span className="text-[#60A5FA] font-semibold text-sm uppercase tracking-wider block mb-2" data-testid="case-study-label">Case Study Focus</span>
            <h2 className="font-heading text-3xl sm:text-4xl tracking-tight font-bold text-white" data-testid="case-study-title">
              Advocate Brijesh Mishra
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Portrait Image */}
            <div className="lg:col-span-5 relative group" data-testid="case-study-image-wrapper">
              <div className="absolute inset-0 bg-[#60A5FA] rounded-lg translate-x-2 translate-y-2 -z-10 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300" />
              <img 
                src="/brijesh.jpg" 
                alt="Advocate Brijesh Mishra Profile" 
                className="w-full aspect-[4/5] object-cover rounded-lg border border-[#1E293B] grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>

            {/* Metrics and Quote */}
            <div className="lg:col-span-7 space-y-8 lg:pl-6 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[#131F37] border border-[#1E293B] p-6 rounded-lg hover:border-[#334155] transition-colors" data-testid="metric-followers-card">
                  <div className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">Follower Growth (30 Days)</div>
                  <div className="font-heading text-4xl sm:text-5xl font-black text-[#60A5FA]">300 → 5,000</div>
                  <p className="text-sm text-[#94A3B8] mt-2">Organic community building and targeted thought-leadership packaging.</p>
                </div>
                <div className="bg-[#131F37] border border-[#1E293B] p-6 rounded-lg hover:border-[#334155] transition-colors" data-testid="metric-reach-card">
                  <div className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">Total Monthly Reach</div>
                  <div className="font-heading text-4xl sm:text-5xl font-black text-white">10K → 15M+</div>
                  <p className="text-sm text-[#94A3B8] mt-2">Aggressive vertical video distribution across Instagram, YouTube, and LinkedIn.</p>
                </div>
              </div>

              <blockquote className="border-l-4 border-[#60A5FA] pl-6 py-2" data-testid="case-study-quote">
                <p className="text-lg text-white font-medium italic leading-relaxed">
                  "Rockscale completely overhauled my digital footprint. They translated complex legal topics into engaging short-form narratives that scaled my practice and established absolute trust."
                </p>
                <cite className="block text-sm text-[#94A3B8] mt-3 font-semibold not-italic">
                  — Advocate Brijesh Mishra
                </cite>
              </blockquote>

              <div>
                <Button 
                  variant="outline" 
                  onClick={openModal}
                  data-testid="case-study-cta"
                  className="group"
                >
                  Get Similar Results 
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Rockscale */}
      <section id="why-us" className="py-24 sm:py-32 bg-[#131F37] border-b border-[#1E293B]" data-testid="why-rockscale-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text & Stats */}
            <div className="lg:col-span-6 text-left space-y-8">
              <div>
                <span className="text-[#60A5FA] font-semibold text-sm uppercase tracking-wider block mb-2" data-testid="why-us-label">Why Rockscale</span>
                <h2 className="font-heading text-3xl sm:text-4xl tracking-tight font-bold text-white mb-6" data-testid="why-us-title">
                  We Practice What We Preach
                </h2>
                <p className="text-base text-[#94A3B8] leading-relaxed max-w-xl">
                  Unlike traditional agencies, we build real-world creator assets. Our founders and team run active communities with massive distribution reach across major platforms.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="bg-[#0B1221] border border-[#1E293B] p-6 rounded-lg" data-testid="why-us-stat-insta">
                  <div className="flex items-center gap-3 text-[#60A5FA] mb-4">
                    <Instagram className="h-6 w-6" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-white">Instagram</span>
                  </div>
                  <div className="font-heading text-4xl font-extrabold text-white">116K+</div>
                  <p className="text-xs text-[#94A3B8] mt-1">Active global followers</p>
                </div>
                <div className="bg-[#0B1221] border border-[#1E293B] p-6 rounded-lg" data-testid="why-us-stat-youtube">
                  <div className="flex items-center gap-3 text-[#FF0000] mb-4">
                    <Youtube className="h-6 w-6" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-white">YouTube</span>
                  </div>
                  <div className="font-heading text-4xl font-extrabold text-white">40K+</div>
                  <p className="text-xs text-[#94A3B8] mt-1">Active subscribers</p>
                </div>
              </div>
            </div>

            {/* Studio Image */}
            <div className="lg:col-span-6 relative" data-testid="why-us-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1664277497095-424e085175e8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwxfHxjb250ZW50JTIwY3JlYXRvciUyMHN0dWRpbyUyMGNhbWVyYXxlbnwwfHx8fDE3ODIyNDI1Mzl8MA&ixlib=rb-4.1.0&q=85" 
                alt="Rockscale Creator Studio setup" 
                className="w-full object-cover rounded-lg border border-[#1E293B] aspect-[4/3] hover:border-[#334155] transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Services Bento Grid */}
      <section id="services" className="py-24 sm:py-32 bg-[#0B1221] border-b border-[#1E293B]" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left mb-16">
            <span className="text-[#60A5FA] font-semibold text-sm uppercase tracking-wider block mb-2" data-testid="services-label">Our Expertise</span>
            <h2 className="font-heading text-3xl sm:text-4xl tracking-tight font-bold text-white" data-testid="services-title">
              What We Do
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8" data-testid="services-grid">
            {/* Card 1: Personal Brand Growth */}
            <div className="bg-[#131F37] border border-[#1E293B] rounded-lg p-8 flex flex-col justify-between hover:border-[#334155] hover:-translate-y-1 transition-all duration-300" data-testid="service-card-brand">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-lg bg-[#60A5FA]/10 flex items-center justify-center text-[#60A5FA]">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white" data-testid="service-title-brand">
                  Personal Brand Growth
                </h3>
                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  Turn your expertise into industry authority. We build thought-leadership strategies, write premium copy, and produce viral short-form contents for your channels.
                </p>
              </div>
              <div className="pt-6 border-t border-[#1E293B] mt-8 flex items-center justify-between text-xs text-white font-semibold">
                <span>INSTAGRAM / LINKEDIN / YOUTUBE</span>
                <ChevronRight className="h-4 w-4 text-[#94A3B8]" />
              </div>
            </div>

            {/* Card 2: Business Growth Marketing */}
            <div className="bg-[#131F37] border border-[#1E293B] rounded-lg p-8 flex flex-col justify-between hover:border-[#334155] hover:-translate-y-1 transition-all duration-300" data-testid="service-card-business">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white" data-testid="service-title-business">
                  Business Growth Marketing
                </h3>
                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  High-converting lead generation engines. We create content funnels, design premium landing pages, and optimize landing pages to systematically scale business operations.
                </p>
              </div>
              <div className="pt-6 border-t border-[#1E293B] mt-8 flex items-center justify-between text-xs text-white font-semibold">
                <span>LEAD GENERATION / STRATEGY</span>
                <ChevronRight className="h-4 w-4 text-[#94A3B8]" />
              </div>
            </div>

            {/* Card 3: Corporate Brand & Performance Marketing */}
            <div className="bg-[#131F37] border border-[#1E293B] rounded-lg p-8 flex flex-col justify-between hover:border-[#334155] hover:-translate-y-1 transition-all duration-300" data-testid="service-card-corporate">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500">
                  <Camera className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white" data-testid="service-title-corporate">
                  Corporate Brand & Performance
                </h3>
                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  Complete brand production and high-scale performance campaigns. End-to-end studio video shoots, premium assets creation, and corporate positioning structures.
                </p>
              </div>
              <div className="pt-6 border-t border-[#1E293B] mt-8 flex items-center justify-between text-xs text-white font-semibold">
                <span>VIDEO PRODUCTION / ADS</span>
                <ChevronRight className="h-4 w-4 text-[#94A3B8]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. How We Work (Process) */}
      <section id="how-we-work" className="py-24 sm:py-32 bg-[#131F37] border-b border-[#1E293B]" data-testid="process-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left mb-16">
            <span className="text-[#60A5FA] font-semibold text-sm uppercase tracking-wider block mb-2" data-testid="process-label">How We Work</span>
            <h2 className="font-heading text-3xl sm:text-4xl tracking-tight font-bold text-white" data-testid="process-title">
              Our 5-Step Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6" data-testid="process-timeline-grid">
            {[
              { num: "01", name: "Audit & Strategy", desc: "We analyze your current footprint and draft a customized positioning plan." },
              { num: "02", name: "Visual Overhaul", desc: "Design a premium high-contrast visual identity and custom layout systems." },
              { num: "03", name: "Shoot & Record", desc: "Full-support studio or remote recording session with professional scripts." },
              { num: "04", name: "Edit & Packages", desc: "High-retention editing, motion graphics, and platform formatting optimization." },
              { num: "05", name: "Distribute & Scale", desc: "Publish across networks, optimize conversion funnels, and capture direct leads." }
            ].map((step, idx) => (
              <div 
                key={idx} 
                className="bg-[#0B1221] border border-[#1E293B] p-6 rounded-lg text-left hover:border-[#60A5FA]/40 transition-colors flex flex-col justify-between"
                data-testid={`process-step-${idx}`}
              >
                <div>
                  <div className="font-heading text-4xl font-black text-[#60A5FA] mb-4">{step.num}</div>
                  <h4 className="font-heading text-lg font-bold text-white mb-2">{step.name}</h4>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Shooting Support */}
      <section className="py-24 sm:py-32 bg-[#0B1221] border-b border-[#1E293B]" data-testid="shooting-support-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-left space-y-6">
            <span className="text-[#60A5FA] font-semibold text-sm uppercase tracking-wider block" data-testid="shooting-support-label">Shooting Support</span>
            <h2 className="font-heading text-3xl sm:text-4xl tracking-tight font-bold text-white leading-tight" data-testid="shooting-support-title">
              Professional Production, Wherever You Are
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              We provide full-production camera crews and lighting equipment to record your video content in person, alongside remote direction frameworks for absolute efficiency.
            </p>

            <div className="flex flex-wrap gap-3 pt-4" data-testid="location-badges-container">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#1E293B] bg-[#131F37] text-white text-sm font-semibold">
                <MapPin className="h-4 w-4 text-[#60A5FA]" /> Tinsukia
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#1E293B] bg-[#131F37] text-white text-sm font-semibold">
                <MapPin className="h-4 w-4 text-[#60A5FA]" /> Dibrugarh
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#1E293B] bg-[#131F37] text-white text-sm font-semibold">
                <MapPin className="h-4 w-4 text-[#60A5FA]" /> Jorhat
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#60A5FA]/40 bg-[#60A5FA]/10 text-white text-sm font-semibold">
                <Globe className="h-4 w-4 text-[#60A5FA]" /> Remote Support (Pan India)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Differentiator & FAQ */}
      <section id="faq" className="py-24 sm:py-32 bg-[#131F37] border-b border-[#1E293B]" data-testid="faq-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left mb-16">
            <span className="text-[#60A5FA] font-semibold text-sm uppercase tracking-wider block mb-2" data-testid="faq-label">FAQ & Differentiator</span>
            <h2 className="font-heading text-3xl sm:text-4xl tracking-tight font-bold text-white" data-testid="faq-title">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion>
            <AccordionItem title="Do you help with recording content or do we shoot our own?" dataTestId="faq-item-1">
              We offer full camera, lighting, and audio crew setup support in key locations like Tinsukia, Dibrugarh, and Jorhat. For remote clients, we provide direct setup instructions, mock recording directions, and complete script formats to make the process effortless.
            </AccordionItem>
            <AccordionItem title="How does Rockscale guarantee follower growth?" dataTestId="faq-item-2">
              Our organic strategies are based on actual viral distribution patterns that we use on our own channels (116K+ Instagram, 40K+ YouTube). We build high-retention editing models, design custom high-contrast thumbnails, and craft scripts aimed directly at high-authority positioning.
            </AccordionItem>
            <AccordionItem title="What kinds of businesses do you work with?" dataTestId="faq-item-3">
              We work with creators, professional service providers (like Advocate Brijesh Mishra), high-growth gym startups (Fitfinity Gym), retail brands, and corporate business teams looking to scale their public authority.
            </AccordionItem>
            <AccordionItem title="How long before we start seeing results?" dataTestId="faq-item-4">
              Generally, visual branding and layout styling take 7–14 days. Distribution loops and short-form video momentum typically take 2–4 weeks to trigger massive viral reach.
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* 10. Footer & Sticky WhatsApp */}
      <footer className="py-24 sm:py-32 bg-[#0B1221] relative" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="font-heading text-4xl sm:text-6xl tracking-tighter font-extrabold text-white leading-tight" data-testid="footer-headline">
              Ready to <span className="text-[#60A5FA]">Scale</span> Your Brand?
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] font-body max-w-xl mx-auto">
              Stop publishing random content. Let's design a systematic authority machine.
            </p>
          </div>

          <div>
            <Button 
              variant="primary" 
              size="lg" 
              onClick={openModal}
              data-testid="footer-cta-button"
              className="px-10 h-12"
            >
              Book a Strategy Call
            </Button>
          </div>

          <div className="border-t border-[#1E293B] pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-[#94A3B8] font-body gap-4">
            <p>&copy; {new Date().getFullYear()} Rockscale Agency. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp Icon */}
      <a
        href="https://wa.me/919508745370?text=Hi%20Rockscale,%20I'm%20visiting%20your%20website%20and%20want%20to%20chat%20about%20your%20growth%20marketing%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-105 active:scale-95 transition-all"
        title="Chat on WhatsApp"
        data-testid="sticky-whatsapp-button"
      >
        <MessageSquare className="h-6 w-6" />
      </a>

      {/* Lead capture modal */}
      <LeadModal isOpen={modalOpen} onClose={closeModal} />
    </div>
  );
}
