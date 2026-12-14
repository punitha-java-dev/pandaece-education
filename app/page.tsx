"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Menu, MoveUpRight, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const educationSegments = [
  { n: "01", title: "Preschools", detail: "Little Millennium · Early learning centres", action: "Grow Parent Enquiries", image: "https://images.openai.com/static-rsc-4/q9XHLUQoIu_6IZVC7lZk6iG6XO55ANG9CXqvI8_Ertu5ocKF70s1SfXxH2pZ3qIgq_SNa78F0X0sLXcIiYbyqwiSVuTNs0CxRiJmm-kzrtra_vHfNs9EihsDlB5F3jZoTrgQz7TmleCN_EKAE0U9C17qCirbWZAOserVtRZjtLk?purpose=inline", tint: "#f2bad8" },
  { n: "02", title: "K-12 Schools", detail: "Private schools · International schools", action: "Increase Admissions", image: "https://images.openai.com/static-rsc-4/U0vvOm2exwbeRxNZe7ZeDXYmAKJbLsaikEuwz64hR5IF5LJI18CjEOFlDDftSp7byyuQi2HYn3PwLqshbchF26O7CggmM79O74Ma0nhVmbaRiu0q3_tjsTEPXE80-lN1u4GUbNwGo_WibuvxODlO6buSIrcNGjCkhwcccBwlJDY?purpose=inline", tint: "#f5d780" },
  { n: "03", title: "Colleges", detail: "Universities · Higher education", action: "Drive Enrolments", image: "https://images.openai.com/static-rsc-4/lJ0Py-kQh07QKHuQrnM6aBNK7AMfAGJLYwWCumWYnNB9yZ1IaGzP3BAabcJERYDpHTenJI1M0-Q2VOxxZ64r7v2jqAG-pmg9eg96MUxbPGxPxdH5UGPrp6ILuZvr504iPWIm2oemnyM4619urTkAMmJW07VOSSnu8p4eS8oV2Sg?purpose=inline", tint: "#b8d6ed" },
  { n: "04", title: "Coaching Institutes", detail: "Competitive exams · Training centres", action: "Generate Quality Leads", image: "https://images.openai.com/static-rsc-4/TwHOzxIlvKOKqMdfIVsVxJiLNtyNwtrRPppGnTxOnXJJANVJ1mjnh1ymcXeRVo7pAxavTpz8h-2EXnyMKhl43CRi_uFygY8cIgQ5K58TKcsHAvo6ccO3AzokcwGsBPjhVPqNpC09D_p592GzAosOJ5eOpt8hCF2vDuYiRp8BWhE?purpose=inline", tint: "#f2ad86" },
  { n: "05", title: "EdTech Brands", detail: "Online courses · Learning platforms", action: "Scale Course Sales", image: "https://images.openai.com/static-rsc-4/8CfXQCA7-9GcCTp-2ZkcFhVZoEK36IjxPclB2oqXu8ww2fraveQWPRJFxdR-qlZvf_PP5T8BhMgMWstFpYJpPGcDIEDMzIBjR17MhtgZMfM-m7MmIzeG5uuj3Ak8ysVRAH6iaVAm0w4MdBYMXqIjnC6VbG20TuO39ZxKkOeM7rvQwUzR1hwmdWOX5DJ3sJYP?purpose=inline", tint: "#9fd9c9" },
  { n: "06", title: "Skill Development", detail: "Professional training · Certification", action: "Boost Registrations", image: "https://images.openai.com/static-rsc-4/53gsmFGQA0km24y7VZS7rtRPwH6VzoJ69Nw-2m8pSIllevp1_Tn49MX74Hk93HHmKsvor__LMSf3Ic5pv_MGPemZoE-akmV5m7Pp5Ku3t-WQv2TD4v1HOmX7mffmyX1i6wagoKTA5SynajVoAG0ILA0wj9Z9rmblE-3TcXIscF0?purpose=inline", tint: "#c8b4e6" },
];
const whoWeHelpSegments = [
  { ...educationSegments[0], title: "Pre-Schools & Play Schools", detail: "Early learning · Play-based education" },
  { ...educationSegments[1], title: "K-12 Schools", detail: "Private · International · Day schools" },
  { ...educationSegments[2], title: "Colleges & Universities", detail: "Undergraduate · Postgraduate programmes" },
  { ...educationSegments[3], title: "Coaching & Test-Prep Centers", detail: "Competitive exams · Entrance preparation" },
  { ...educationSegments[4], title: "EdTech & Online Programs", detail: "Online courses · Digital learning platforms" },
  { ...educationSegments[5], title: "Skill & Certification Academies", detail: "Professional skills · Career credentials" },
  { ...educationSegments[2], n: "07", title: "B-Schools & MBA Institutes", detail: "MBA · Management programmes", action: "Attract Applicants" },
  { ...educationSegments[1], n: "08", title: "Franchise Education Brands", detail: "Multi-location · Franchise growth", action: "Grow Across Locations" },
];
const marqueeRows = [
  { className: "audience-row-dark", items: ["Google, Meta & Programmatic Ads", "Admission-Ready Parent & Student Leads", "Fill Every Seat This Admission Season", "Start Closing Admissions"] },
  { className: "audience-row-lime", items: ["1 Month Free Trial", "Admissions CRM Included", "No Setup Fee · No Contract", "Free Admission Growth Audit", "Turn Enquiries Into Enrolments"] },
];
const faqItems = [
  { question: "Is the free month really free?", answer: "Yes. No service fee, no setup fee, no card required. The CRM worth ₹25,000 is included at no cost." },
  { question: "Who pays the ad spend?", answer: "Ad budget goes directly to Google and Meta from your account. Our service fee is what's free for 30 days." },
  { question: "What if I don't want to continue after 30 days?", answer: "Then you don't. No lock-in, no notice period, no obligation whatsoever." },
  { question: "How soon will I see leads?", answer: "Most campaigns begin generating inquiries within the first 7–14 days of going live." },
  { question: "Do you work with small pre-schools too?", answer: "Yes — from single-branch pre-schools to multi-campus universities." },
  { question: "Will you work with my competitor?", answer: "No. We limit onboarding per city/catchment to protect your results." },
];



function PandaeceLogoMark() {
  return <Image className="panda-mark" src="/pandaece-circle-logo.png" alt="PANDAeCe circular logo" width={236} height={236} />;
}

function PandaeceWordmark() {
  return <span className="panda-wordmark"><span>PANDA</span><span>eCe</span></span>;
}

const scrambleSymbols = "!@#$%^&*+-=?/<>[]{}";

function ScrambleLine({ text }: { text: string }) {
  const reducedMotion = useReducedMotion();
  const [visibleText, setVisibleText] = useState(text);

  useEffect(() => {
    if (reducedMotion) {
      setVisibleText(text);
      return;
    }

    const startedAt = Date.now();
    const interval = window.setInterval(() => {
      const lockedCount = Math.min(text.length, Math.floor((Date.now() - startedAt) / 90));
      setVisibleText(Array.from(text, (character, index) => {
        if (character === " " || index < lockedCount) return character;
        return scrambleSymbols[Math.floor(Math.random() * scrambleSymbols.length)];
      }).join(""));
      if (lockedCount >= text.length) window.clearInterval(interval);
    }, 45);

    return () => window.clearInterval(interval);
  }, [reducedMotion, text]);

  return (
    <span className="scramble-layout">
      <span className="scramble-measure" aria-hidden="true">{text}</span>
      <span className="scramble-live" aria-hidden="true">{visibleText}</span>
      <span className="scramble-sr-only">{text}</span>
    </span>
  );
}

type Star = { x: number; y: number; depth: number; speed: number; phase: number };

function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let previousTime = 0;
    let stars: Star[] = [];
    const random = (min: number, max: number) => min + Math.random() * (max - min);
    const spawnStar = (): Star => ({ x: random(-0.65, 0.65), y: random(-0.65, 0.65), depth: random(0.16, 1), speed: random(0.7, 1.3), phase: random(0, Math.PI * 2) });

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const count = window.matchMedia("(max-width: 760px)").matches ? 55 : 130;
      stars = Array.from({ length: count }, spawnStar);
      if (reducedMotion) draw(0, false);
    };

    const draw = (time: number, animate: boolean) => {
      if (!width || !height) return;
      const delta = previousTime ? Math.min(time - previousTime, 40) : 16;
      previousTime = time;
      context.clearRect(0, 0, width, height);
      const centerX = width / 2;
      const centerY = height / 2;
      const edge = animate ? Math.max(width, height) * 0.58 : 0;

      for (const star of stars) {
        if (animate) star.depth -= delta * star.speed * 0.00009;
        let x = centerX + (star.x / star.depth) * width * 0.47;
        let y = centerY + (star.y / star.depth) * height * 0.47;
        if (animate && (star.depth <= 0.13 || Math.abs(x - centerX) > edge || Math.abs(y - centerY) > edge)) {
          Object.assign(star, spawnStar());
          x = centerX + star.x * width * 0.47;
          y = centerY + star.y * height * 0.47;
        }

        const distance = 1 - star.depth;
        const radius = 0.45 + distance * 1.7;
        const twinkle = animate ? 0.76 + 0.24 * Math.sin(time * 0.003 + star.phase) : 1;
        const alpha = Math.min(0.95, (0.16 + distance * 0.78) * twinkle);
        context.beginPath();
        context.fillStyle = `rgba(255,255,255,${alpha})`;
        context.shadowBlur = radius * (animate ? 3.5 : 2);
        context.shadowColor = `rgba(255,255,255,${alpha})`;
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();

        if (animate && distance > 0.65) {
          const tail = Math.min(12, distance * 17) * star.speed;
          context.beginPath();
          context.strokeStyle = `rgba(255,255,255,${alpha * 0.42})`;
          context.lineWidth = Math.max(0.5, radius * 0.55);
          context.moveTo(x, y);
          context.lineTo(x - (x - centerX) / Math.max(width, height) * tail, y - (y - centerY) / Math.max(width, height) * tail);
          context.stroke();
        }
      }

      context.shadowBlur = 0;
      if (animate) frame = window.requestAnimationFrame((nextTime) => draw(nextTime, true));
    };

    resize();
    if (!reducedMotion) frame = window.requestAnimationFrame((time) => draw(time, true));
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="admission-starfield" aria-hidden="true" />;
}

function highlightPhrase(text: string, phrase: string) {
  const start = text.indexOf(phrase);
  if (start < 0) return text;
  return <>{text.slice(0, start)}<strong>{phrase}</strong>{text.slice(start + phrase.length)}</>;
}

function trackConversion(eventName: "Lead_Form_Submit" | "WhatsApp_Click", location: string) {
  if (typeof window === "undefined") return;

  const analyticsWindow = window as typeof window & {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  };

  analyticsWindow.fbq?.("trackCustom", eventName, { location });
  analyticsWindow.gtag?.("event", eventName, { event_category: "Admissions", event_label: location });
  window.dispatchEvent(new CustomEvent("pandaece_conversion", {
    detail: { eventName, location },
  }));
}

function subscribeToHeroVariant(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
}

function getHeroVariant() {
  return new URLSearchParams(window.location.search).get("hero") === "seats" ? "seats" : "closing";
}

function getServerHeroVariant() {
  return "closing" as const;
}

type ProcessRoute = {
  path: string;
  width: number;
  height: number;
  points: { x: number; y: number }[];
  length: number;
  stopLengths: number[];
};

function ProcessStopMarker({ index, label, reducedMotion }: { index: number; label: string; reducedMotion: boolean | null }) {
  return (
    <div className="process-marker-pop" data-process-marker={index} style={reducedMotion ? undefined : { opacity: 0, transform: "scale(0.72)" }}>
      <div className="process-marker">{label}</div>
    </div>
  );
}

export default function Home() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const reelRef = useRef<HTMLElement>(null);
  const projectTrackViewportRef = useRef<HTMLDivElement>(null);
  const projectTrackRef = useRef<HTMLDivElement>(null);
  const [reelMetrics, setReelMetrics] = useState({ distance: 0, height: 0 });
  const [solutionFocus, setSolutionFocus] = useState<"others" | "pandaece">("others");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const solutionShowcaseRef = useRef<HTMLDivElement>(null);
  const solutionAutoAdvanceDoneRef = useRef(false);
  const solutionAutoAdvanceTimerRef = useRef<number | null>(null);
  const heroVariant = useSyncExternalStore(subscribeToHeroVariant, getHeroVariant, getServerHeroVariant);
  const bookSectionRef = useRef<HTMLElement>(null);
  const processSectionRef = useRef<HTMLElement>(null);
  const processTimelineRef = useRef<HTMLDivElement>(null);
  const processPathRef = useRef<SVGPathElement>(null);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [bookPage, setBookPage] = useState(0);
  const [processRoute, setProcessRoute] = useState<ProcessRoute>({
    path: "",
    width: 0,
    height: 0,
    points: [],
    length: 0,
    stopLengths: [],
  });
  const lastBookWheelRef = useRef(0);
  const bookPageRef = useRef(0);
  const bookTouchStartRef = useRef<{ x: number; y: number; canTurn: boolean } | null>(null);
  const selectSolutionFocus = (focus: "others" | "pandaece") => {
    solutionAutoAdvanceDoneRef.current = true;
    if (solutionAutoAdvanceTimerRef.current !== null) {
      window.clearTimeout(solutionAutoAdvanceTimerRef.current);
      solutionAutoAdvanceTimerRef.current = null;
    }
    setSolutionFocus(focus);
  };
  const bookPages = [
    { tab: "Little Millennium", label: "07 / SOCIAL PROOF · 01", title: "Institutions That Trust PANDAeCe", copy: "Little Millennium", category: "PRE-SCHOOLS · ACROSS INDIA", overviewCategory: "Pre-Schools", proofPoint: "Help more local families discover your preschool and give every enquiry a clear next step.", proofHighlight: "local families", image: "/institutions/little-millennium-scene.svg", logo: "/institutions/little-millennium-logo.png" },
    { tab: "Bachpan", label: "07 / SOCIAL PROOF · 02", title: "Institutions That Trust PANDAeCe", copy: "Bachpan", category: "PRE-SCHOOLS · ACROSS INDIA", overviewCategory: "Pre-Schools", proofPoint: "Connect with nearby families and keep every admissions conversation moving.", proofHighlight: "admissions conversation", image: "/institutions/bachpan-scene.svg", logo: "/institutions/bachpan-logo.png" },
    { tab: "Colleges", label: "07 / SOCIAL PROOF · 03", title: "Institutions That Trust PANDAeCe", copy: "Leading Colleges", category: "ACROSS INDIA", overviewCategory: "Higher Education", proofPoint: "Help prospective students find the right programs and get timely answers.", proofHighlight: "right programs", image: "/institutions/colleges-scene.svg", logo: "" },
    { tab: "Universities", label: "07 / SOCIAL PROOF · 04", title: "Institutions That Trust PANDAeCe", copy: "Leading Universities", category: "ACROSS INDIA", overviewCategory: "Higher Education", proofPoint: "Guide prospective students from their first enquiry to the next enrollment step.", proofHighlight: "next enrollment step", image: "/institutions/universities-scene.svg", logo: "" },
    { tab: "Coaching Centers", label: "07 / SOCIAL PROOF · 05", title: "Institutions That Trust PANDAeCe", copy: "Coaching Centers", category: "ACROSS INDIA", overviewCategory: "Test Preparation", proofPoint: "Make course discovery easier and follow up while learner interest is high.", proofHighlight: "course discovery", image: "/institutions/coaching-scene.svg", logo: "" },
  ];
  useEffect(() => { bookPageRef.current = bookPage; }, [bookPage]);
  useEffect(() => {
    const backgrounds = Array.from(document.querySelectorAll<HTMLElement>("[data-lazy-background]"));
    const applyBackground = (element: HTMLElement) => {
      const background = element.dataset.lazyBackground;
      if (!background) return;
      element.style.setProperty(element.dataset.lazyBackgroundProperty || "background-image", background);
      delete element.dataset.lazyBackground;
      delete element.dataset.lazyBackgroundProperty;
    };

    if (!("IntersectionObserver" in window)) {
      backgrounds.forEach(applyBackground);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        applyBackground(element);
        observer.unobserve(element);
      });
    }, { rootMargin: "400px 0px" });

    backgrounds.forEach((background) => observer.observe(background));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLElement>("main section h1, main section h2"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("section-heading-slide-active");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0 });

    headings.forEach((heading) => {
      heading.classList.add("section-heading-slide");
      observer.observe(heading);
    });

    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const phrases = Array.from(document.querySelectorAll<HTMLElement>(".admission-form-intro .highlighter-sweep"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("highlighter-sweep-active");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });

    phrases.forEach((phrase) => observer.observe(phrase));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!isSmallScreen) {
      if (solutionFocus !== "others") return;
      const timer = window.setTimeout(() => setSolutionFocus("pandaece"), 5000);
      return () => window.clearTimeout(timer);
    }
    if (solutionFocus !== "others" || solutionAutoAdvanceDoneRef.current) return;
    const showcase = solutionShowcaseRef.current;
    if (!showcase) return;
    const observer = new IntersectionObserver((entries) => {
      const isVisible = entries.some((entry) => entry.isIntersecting);
      if (isVisible && solutionAutoAdvanceTimerRef.current === null) {
        solutionAutoAdvanceTimerRef.current = window.setTimeout(() => {
          solutionAutoAdvanceTimerRef.current = null;
          if (solutionAutoAdvanceDoneRef.current) return;
          solutionAutoAdvanceDoneRef.current = true;
          setSolutionFocus((current) => current === "others" ? "pandaece" : current);
        }, 5000);
      } else if (!isVisible && solutionAutoAdvanceTimerRef.current !== null) {
        window.clearTimeout(solutionAutoAdvanceTimerRef.current);
        solutionAutoAdvanceTimerRef.current = null;
      }
    }, { threshold: 0.2 });
    observer.observe(showcase);
    return () => {
      observer.disconnect();
      if (solutionAutoAdvanceTimerRef.current !== null) {
        window.clearTimeout(solutionAutoAdvanceTimerRef.current);
        solutionAutoAdvanceTimerRef.current = null;
      }
    };
  }, [isSmallScreen, solutionFocus]);
  useEffect(() => {
    const section = bookSectionRef.current;
    if (!section) return;
    const isMobileBookLayout = () => window.matchMedia("(max-width: 680px)").matches;
    const getTurnSurface = (book: HTMLElement) => book;
    const handleBookWheel = (event: WheelEvent) => {
      const book = section.querySelector<HTMLElement>(".binder-book");
      if (!book) return;
      const mobileLayout = isMobileBookLayout();
      const turnSurface = getTurnSurface(book);
      if (!turnSurface) return;
      const bounds = turnSurface.getBoundingClientRect();
      const nav = document.querySelector<HTMLElement>(".nav-wrap");
      const visibleTop = Math.max(0, nav?.getBoundingClientRect().bottom ?? 0);
      if (bounds.bottom <= visibleTop
        || bounds.top >= window.innerHeight) return;
      const direction = Math.sign(event.deltaY);
      const currentPage = bookPageRef.current;
      const nextPage = currentPage + direction;
      if (!direction) return;
      if (nextPage < 0 || nextPage >= bookPages.length) return;
      const pinOffset = bounds.top - visibleTop;
      if (mobileLayout && direction > 0 && bounds.top > 10) {
        event.preventDefault();
        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, window.scrollY + bounds.top - 8);
        root.style.scrollBehavior = previousScrollBehavior;
        return;
      }
      if (!mobileLayout && Math.abs(pinOffset) > 2) {
        event.preventDefault();
        lastBookWheelRef.current = Date.now();
        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, window.scrollY + pinOffset);
        root.style.scrollBehavior = previousScrollBehavior;
        return;
      }
      if (mobileLayout ? Math.abs(bounds.top - 8) > 24 : Math.abs(pinOffset) > 2) return;
      event.preventDefault();
      if (Date.now() - lastBookWheelRef.current < 650) return;
      lastBookWheelRef.current = Date.now();
      bookPageRef.current = nextPage;
      setBookPage(nextPage);
    };
    const isBookPinned = () => {
      const book = section.querySelector<HTMLElement>(".binder-book");
      if (!book) return false;
      const mobileLayout = isMobileBookLayout();
      const turnSurface = getTurnSurface(book);
      if (!turnSurface) return false;
      const bounds = turnSurface.getBoundingClientRect();
      const nav = document.querySelector<HTMLElement>(".nav-wrap");
      const visibleTop = Math.max(0, nav?.getBoundingClientRect().bottom ?? 0);
      const pinTop = mobileLayout ? 8 : visibleTop;
      return bounds.bottom > pinTop
        && bounds.top < window.innerHeight
        && Math.abs(bounds.top - pinTop) <= 24;
    };
    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      const book = section.querySelector<HTMLElement>(".binder-book");
      const turnSurface = book ? getTurnSurface(book) : null;
      const insideTurnSurface = !!turnSurface && turnSurface.contains(document.elementFromPoint(touch.clientX, touch.clientY));
      const bounds = turnSurface?.getBoundingClientRect();
      const mobileCanPin = isMobileBookLayout() && !!bounds && bounds.bottom > 8 && bounds.top < window.innerHeight;
      const canTurn = insideTurnSurface && (isBookPinned() || mobileCanPin);
      bookTouchStartRef.current = { x: touch.clientX, y: touch.clientY, canTurn };
    };
    const handleTouchMove = (event: TouchEvent) => {
      const start = bookTouchStartRef.current;
      const touch = event.touches[0];
      if (!start?.canTurn || !touch) return;
      const deltaY = touch.clientY - start.y;
      if (Math.abs(deltaY) < 10) return;
      const nextPage = bookPageRef.current + (deltaY < 0 ? 1 : -1);
      if (nextPage >= 0 && nextPage < bookPages.length) event.preventDefault();
    };
    const handleTouchEnd = (event: TouchEvent) => {
      const start = bookTouchStartRef.current;
      const touch = event.changedTouches[0];
      bookTouchStartRef.current = null;
      if (!start?.canTurn || !touch) return;
      const deltaY = touch.clientY - start.y;
      const deltaX = touch.clientX - start.x;
      if (Math.abs(deltaY) < 42 || Math.abs(deltaY) < Math.abs(deltaX) * 1.2) return;
      const nextPage = bookPageRef.current + (deltaY < 0 ? 1 : -1);
      if (nextPage < 0 || nextPage >= bookPages.length || Date.now() - lastBookWheelRef.current < 650) return;
      if (isMobileBookLayout() && !isBookPinned()) {
        const book = section.querySelector<HTMLElement>(".binder-book");
        if (book) {
          const root = document.documentElement;
          const previousScrollBehavior = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          window.scrollTo(0, window.scrollY + book.getBoundingClientRect().top - 8);
          root.style.scrollBehavior = previousScrollBehavior;
        }
      }
      lastBookWheelRef.current = Date.now();
      bookPageRef.current = nextPage;
      setBookPage(nextPage);
    };
    section.addEventListener("wheel", handleBookWheel, { passive: false });
    section.addEventListener("touchstart", handleTouchStart, { passive: true });
    section.addEventListener("touchmove", handleTouchMove, { passive: false });
    section.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      section.removeEventListener("wheel", handleBookWheel);
      section.removeEventListener("touchstart", handleTouchStart);
      section.removeEventListener("touchmove", handleTouchMove);
      section.removeEventListener("touchend", handleTouchEnd);
    };
  }, [bookPages.length]);
  const { scrollYProgress } = useScroll({ target: reelRef, offset: ["start start", "end end"] });
  const { scrollYProgress: heroScrollProgress } = useScroll({ target: heroSectionRef, offset: ["start start", "end start"] });
  const featureSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: featureScrollProgress } = useScroll({ target: featureSectionRef, offset: ["start start", "end end"] });
  const desktopReelX = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const mobileReelX = useTransform(scrollYProgress, [0, 1], ["0px", `-${reelMetrics.distance}px`]);
  const heroCopyY = useTransform(heroScrollProgress, [0, 1], [0, -48]);
  const heroArtY = useTransform(heroScrollProgress, [0, 1], [0, -82]);
  const heroArtRotate = useTransform(heroScrollProgress, [0, 1], [0, 7]);
  const prefersReducedMotion = useReducedMotion();
  const planetY = useTransform(featureScrollProgress, [0, 1], [24, -24]);
  const flowerY = useTransform(featureScrollProgress, [0, 1], [-14, 14]);
  const ringY = useTransform(featureScrollProgress, [0, 1], [14, -14]);
  const featureRotate = useTransform(featureScrollProgress, [0, 1], [-2, 2]);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 760px)");
    const updateLayout = () => setIsSmallScreen(mediaQuery.matches);
    updateLayout();
    mediaQuery.addEventListener("change", updateLayout);
    return () => mediaQuery.removeEventListener("change", updateLayout);
  }, []);
  useEffect(() => {
    const viewport = projectTrackViewportRef.current;
    const track = projectTrackRef.current;
    if (!viewport || !track) return;

    const measureReel = () => {
      const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const height = window.innerHeight + distance;
      setReelMetrics((current) => current.distance === distance && current.height === height
        ? current
        : { distance, height });
    };

    measureReel();
    const observer = new ResizeObserver(measureReel);
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener("resize", measureReel);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureReel);
    };
  }, []);
  useEffect(() => {
    const timeline = processTimelineRef.current;
    if (!timeline) return;

    const updateRoute = () => {
      const bounds = timeline.getBoundingClientRect();
      const markers = Array.from(timeline.querySelectorAll<HTMLElement>(".process-marker-pop"));
      const points = markers.map((marker) => {
        const markerBounds = marker.getBoundingClientRect();
        return {
          x: markerBounds.left + markerBounds.width / 2 - bounds.left,
          y: markerBounds.top + markerBounds.height / 2 - bounds.top,
        };
      });
      if (points.length < 2) return;

      let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
      for (let index = 0; index < points.length - 1; index += 1) {
        const start = points[index];
        const end = points[index + 1];
        const deltaX = end.x - start.x;
        const deltaY = end.y - start.y;
        if (Math.abs(deltaY) > Math.abs(deltaX)) {
          const direction = index % 2 === 0 ? 1 : -1;
          const bend = Math.min(38, Math.max(18, Math.abs(deltaY) * 0.16));
          path += ` C ${(start.x + direction * bend).toFixed(2)} ${(start.y + deltaY * 0.34).toFixed(2)}, ${(end.x + direction * bend).toFixed(2)} ${(start.y + deltaY * 0.66).toFixed(2)}, ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
        } else {
          const direction = index % 2 === 0 ? -1 : 1;
          const bend = Math.min(36, Math.max(16, Math.abs(deltaX) * 0.1));
          path += ` C ${(start.x + deltaX * 0.34).toFixed(2)} ${(start.y + direction * bend).toFixed(2)}, ${(start.x + deltaX * 0.66).toFixed(2)} ${(end.y + direction * bend).toFixed(2)}, ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
        }
      }

      const width = timeline.clientWidth;
      const height = timeline.clientHeight;
      setProcessRoute((current) => current.path === path && current.width === width && current.height === height
        ? current
        : { path, width, height, points, length: 0, stopLengths: [] });
    };

    updateRoute();
    const observer = new ResizeObserver(updateRoute);
    observer.observe(timeline);
    window.addEventListener("resize", updateRoute);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateRoute);
    };
  }, []);
  useEffect(() => {
    const updateProgress = () => {
      const timeline = processTimelineRef.current;
      if (!timeline) return;
      const bounds = timeline.getBoundingClientRect();
      let progress = (window.innerHeight - bounds.top) / (window.innerHeight + timeline.clientHeight);
      const section = processSectionRef.current;
      if (!isSmallScreen && section) {
        const sectionTravel = section.offsetHeight - window.innerHeight;
        if (sectionTravel > 0) progress = -section.getBoundingClientRect().top / sectionTravel;
      }
      const clampedProgress = Math.min(1, Math.max(0, progress));
      const path = processPathRef.current;
      if (path && processRoute.length > 0) {
        path.style.strokeDashoffset = `${processRoute.length * (1 - clampedProgress)}px`;
      }

      if (prefersReducedMotion) return;
      const markers = processTimelineRef.current?.querySelectorAll<HTMLElement>(".process-marker-pop");
      if (!markers) return;
      markers?.forEach((marker, index) => {
        let markerProgress = 0;
        if (isSmallScreen) {
          const bounds = marker.getBoundingClientRect();
          const markerCenter = bounds.top + bounds.height / 2;
          const revealStart = window.innerHeight * 0.88;
          const revealEnd = window.innerHeight * 0.6;
          markerProgress = Math.min(1, Math.max(0, (revealStart - markerCenter) / (revealStart - revealEnd)));
        } else {
          if (processRoute.length <= 0) return;
          const stopProgress = (processRoute.stopLengths[index] ?? 0) / processRoute.length;
          const revealStart = Math.max(0, stopProgress - 0.05);
          const revealEnd = Math.max(revealStart + 0.001, stopProgress);
          markerProgress = Math.min(1, Math.max(0, (clampedProgress - revealStart) / (revealEnd - revealStart)));
        }
        marker.style.opacity = String(markerProgress);
        marker.style.transform = `scale(${0.72 + markerProgress * 0.28})`;
        if (markerProgress > 0) marker.classList.add("process-marker-revealed");
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [isSmallScreen, processRoute.length, processRoute.stopLengths, prefersReducedMotion]);
  useEffect(() => {
    const path = processPathRef.current;
    if (!path || !processRoute.path) return;

    const length = path.getTotalLength();
    const stopLengths = processRoute.points.map((stop) => {
      let nearestLength = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;
      const samples = Math.max(100, Math.ceil(length / 4));
      for (let sample = 0; sample <= samples; sample += 1) {
        const distance = length * sample / samples;
        const point = path.getPointAtLength(distance);
        const deltaX = point.x - stop.x;
        const deltaY = point.y - stop.y;
        const distanceToStop = deltaX * deltaX + deltaY * deltaY;
        if (distanceToStop < nearestDistance) {
          nearestDistance = distanceToStop;
          nearestLength = distance;
        }
      }
      return nearestLength;
    });

    setProcessRoute((current) => current.path === processRoute.path
      ? { ...current, length, stopLengths }
      : current);
  }, [processRoute.path, processRoute.points]);
  return (
    <main>
      <nav className={`nav-wrap${mobileNavOpen ? " nav-open" : ""}`}>
        <a href="#home" className="brand panda-brand nav-brand"><PandaeceLogoMark /><span><PandaeceWordmark /><small>EDUCATION GROWTH</small></span></a>
        <div className={`nav-links${mobileNavOpen ? " nav-links-open" : ""}`} id="primary-navigation"><a href="#work" onClick={() => setMobileNavOpen(false)}>Who we help</a><a href="#services-stack-title" onClick={() => setMobileNavOpen(false)}>Our approach</a><a href="#about" onClick={() => setMobileNavOpen(false)}>About</a><a href="#contact-form" onClick={() => setMobileNavOpen(false)}>Contact</a></div>
        <a className="availability nav-cta" href="mailto:hello@pandaece.com">Let&apos;s talk <span>↗</span></a>
        <button className="nav-menu-toggle" type="button" aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileNavOpen} aria-controls="primary-navigation" onClick={() => setMobileNavOpen((open) => !open)}>{mobileNavOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}</button>
      </nav>

      <section className="portfolio-hero" id="home" ref={heroSectionRef}>
        <div className="portfolio-card">
          <div className="portfolio-layout">
            <motion.div className="portfolio-copy admission-copy" style={prefersReducedMotion ? undefined : { y: heroCopyY }}><span className="portfolio-kicker"><i /> For Pre-Schools • Schools • Colleges • Universities • B-Schools • Coaching Centers</span><span className="hero-scramble-badge"><ScrambleLine text="ADMISSIONS GROWTH" /></span><h1>{heroVariant === "seats" ? <>Fill Every Seat<br />This Admission Season<br /><em>— 1 Month Free</em></> : <>Stop Buying Clicks.<br /><em>Start Closing</em><br />Admissions.</>}</h1><p className="admission-description">PANDAeCe runs performance-engineered Google, Meta &amp; Programmatic campaigns that fill your admission pipeline with parents and students who are ready to enroll — not just “interested.”</p><div className="admission-offer-shell"><span className="admission-offer-glow" aria-hidden="true" /><div className="admission-offer"><span>🎁 <strong>1 MONTH FREE TRIAL</strong></span><b>+</b><span><strong className="admission-offer-keyword">All-In-One Admissions CRM</strong> worth ₹25,000 — <strong>FREE</strong></span><small>No contract. No setup fee. No obligation. Continue only if the leads convert.</small></div></div><div className="admission-actions"><a className="portfolio-cta" href="#contact-form">Claim My Free Admission Audit <span>→</span></a><a className="admission-whatsapp" href="https://wa.me/918217794751?text=Hi%20PANDAeCe%2C%20I%E2%80%99d%20like%20to%20talk%20about%20admissions." target="_blank" rel="noreferrer" onClick={() => trackConversion("WhatsApp_Click", "Hero")}>WhatsApp Us Now</a></div><p className="admission-trust">Trusted by brands like <strong>Little Millennium</strong>, <strong>Bachpan</strong>, and leading colleges &amp; universities across India.</p></motion.div>
            <motion.div className="portfolio-art" aria-label="Indian students and education team collaborating" role="img" style={prefersReducedMotion ? undefined : { y: heroArtY, rotate: heroArtRotate }}>
              <div className="portrait-frame"><div className="portrait-photo"><Image className="portrait-photo-image" src="https://www.gitam.edu/sites/default/files/styles/webp/public/2024-10/know-gitam1_0_24.jpg.webp?itok=wIOh7kWJ" alt="" fill sizes="(max-width: 760px) 60vw, 390px" loading="lazy" /></div><span className="portrait-shape shape-sun">✦</span><span className="portrait-shape shape-flower">✿</span><span className="portrait-shape shape-star">✳</span><span className="portrait-scribble">〰</span><span className="portrait-flight-tag" aria-hidden="true"><small>STUDENT</small><b>GROWTH <i>↗</i></b></span></div>
              <div className="portrait-caption"><b>PANDAeCe EDUCATION</b><span>STUDENT GROWTH IN MOTION ↗</span></div>
            </motion.div>
          </div>
        </div>
        <section className="audience-marquee" aria-label="PANDAeCe education marketing services">
          <span className="visually-hidden">Google, Meta and programmatic ads. Admission-ready parent and student leads. Fill every seat this admission season. Start closing admissions. One month free trial. Admissions CRM included. No setup fee and no contract. Free admission growth audit. Turn enquiries into enrolments.</span>
          {marqueeRows.map((row) => (
            <div className={`audience-marquee-row ${row.className}`} key={row.className}>
              <div className="audience-marquee-window">
                {[0, 1].map((copy) => (
                  <div className="audience-marquee-track" aria-hidden={copy === 1} key={copy}>
                    {row.items.map((item) => <span className="audience-marquee-item" key={item}>{item}<i aria-hidden="true">✦</i></span>)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </section>

      <section className="problem-section" aria-labelledby="problem-title">
        <div className="problem-inner">
          <div className="problem-heading"><span className="problem-eyebrow">WHY PANDAeCe · ADMISSIONS GROWTH CHECK</span><h2 id="problem-title">Every Day Without a Lead Engine Is a <em>Seat Lost Forever.</em></h2><p>Admission season doesn&apos;t wait. And right now:</p></div>
          <ul className="problem-list">
            <li><span>🙏</span><p>Your ad budget is burning on clicks that never call back</p></li>
            <li><span>📉</span><p>Leads sit in Excel sheets while competitors call them first</p></li>
            <li><span>🎯</span><p>Your counselor team has no idea which lead is hot, warm or dead</p></li>
            <li><span>🤖</span><p>Agencies show you &quot;reach&quot; and &quot;impressions&quot; — never <strong>enrollments</strong></p></li>
            <li><span>📊</span><p>Last year&apos;s inquiries are still unused data, not revenue</p></li>
          </ul>
          <div className="problem-close"><span>THE ADMISSIONS CLOCK</span><p><strong>A seat unfilled in July cannot be sold in August.</strong><br />The clock is the only thing that&apos;s free.</p></div>
        </div>
      </section>

      <section className="solution-section" aria-labelledby="solution-title">
        <div className="solution-inner">
          <span className="solution-eyebrow">03 / THE SOLUTION · BUILT EXCLUSIVELY FOR EDUCATION</span>
          <h2 id="solution-title">We Don&apos;t Run Ads.<br /><em>We Engineer Admissions.</em></h2>
          <p className="solution-intro">PANDAeCe is a performance marketing and media buying strategy firm built <strong>exclusively around education.</strong> Every rupee is mapped to one metric: <strong>Cost Per Admission.</strong></p>
          <div className="solution-switch" role="group" aria-label="Choose a comparison column to highlight">
            <button type="button" className={solutionFocus === "others" ? "active" : ""} aria-pressed={solutionFocus === "others"} onClick={() => selectSolutionFocus("others")}>What Others Give You</button>
            <button type="button" className={solutionFocus === "pandaece" ? "active" : ""} aria-pressed={solutionFocus === "pandaece"} onClick={() => selectSolutionFocus("pandaece")}>What <span className="solution-highlight-word">PANDAeCe</span> Delivers</button>
          </div>
          <div className="solution-showcase" ref={solutionShowcaseRef}>
            <div className="solution-visual" aria-hidden="true">
              <div className="solution-orbit solution-orbit-one" /><div className="solution-orbit solution-orbit-two" />
              <div className="solution-cpa-badge"><strong>CPA</strong><small>COST PER ADMISSION</small></div>
              <motion.div className={`solution-outcome ${solutionFocus === "pandaece" ? "solution-outcome-win" : "solution-outcome-stuck"}`} key={solutionFocus} initial={{ opacity: 0, y: 22, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .45, ease: [0.22, 1, 0.36, 1] }}>
                <span className="solution-outcome-emoji">{solutionFocus === "pandaece" ? "🚀" : "😵‍💫"}</span>
                <span className="solution-outcome-meter"><i /></span>
                <strong>{solutionFocus === "pandaece" ? "Growth Unlocked!" : "Still Stuck?"}</strong>
                <small>{solutionFocus === "pandaece" ? "More Reach. Better Leads. Bigger Results." : "Wasted Budget. Missed Leads. Slow Growth."}</small>
              </motion.div>
            </div>
            <div className="solution-points" aria-live="polite">
              <h3>{solutionFocus === "pandaece" ? <>What <span className="solution-highlight-word">PANDAeCe</span> Delivers</> : "What Others Give You"}</h3>
              {solutionFocus === "pandaece" ? <ul className="solution-points-deliver">
                <li><span>🚀</span><p><strong>Admission-ready leads:</strong> Intent scoring that helps your team prioritize families ready to enroll.</p></li>
                <li><span>🎨</span><p><strong>Parent-first creatives:</strong> Messaging shaped around parent psychology.</p></li>
                <li><span>🧩</span><p><strong>Free admissions CRM:</strong> Every lead auto-routed into your CRM.</p></li>
                <li><span>📈</span><p><strong>Daily optimization:</strong> Budget moves to the campaigns that are winning.</p></li>
                <li><span>🔓</span><p><strong>30 days free:</strong> Try the system, then decide what works for you.</p></li>
              </ul> : <ul className="solution-points-others">
                <li><span>📣</span><p><strong>Impressions &amp; reach reports</strong> without admission outcomes.</p></li>
                <li><span>🖼️</span><p><strong>Generic ad creatives</strong> that miss parent motivations.</p></li>
                <li><span>📄</span><p><strong>Leads dumped in a sheet</strong> with no follow-up system.</p></li>
                <li><span>🗓️</span><p><strong>Monthly “we&apos;ll optimize”</strong> with slow adjustments.</p></li>
                <li><span>🔒</span><p><strong>Locked annual contracts</strong> before results are proven.</p></li>
              </ul>}
            </div>
          </div>
        </div>
      </section>

      <section className="services-stack" aria-labelledby="services-stack-title">
        <div className="services-stack-inner">
          <div className="services-stack-copy">
            <span className="services-stack-eyebrow">04 / THE STUDENT GROWTH JOURNEY</span>
            <h2 id="services-stack-title"><span>Your Complete</span> <em>Admission Growth Stack</em></h2>
            <p>One connected system to attract the right families, capture demand, and turn every enquiry into a measurable admission.</p>
            <a href="#contact-form">Build your growth plan <span>↗</span></a>
            <span className="services-stack-scroll">A FULL-FUNNEL PLAN, BUILT FOR EDUCATION ↓</span>
          </div>
          <div className="services-stack-cards"><motion.div className="services-stack-track">
            <motion.article className="service-stack-card service-meta" initial={isSmallScreen ? { opacity: 0, y: 24 } : false} whileInView={isSmallScreen ? { opacity: 1, y: 0 } : undefined} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, ease: "easeOut" }}><div className="service-card-top"><span>01 / PANDAeCe</span><b aria-hidden="true">🎯</b></div><span className="service-card-label">SOCIAL · DISCOVERY</span><h3><span className="service-heading-meta">Meta Ads</span> <small>(Facebook + Instagram)</small></h3><p>Hyper-local parent targeting by pincode, income band, child age, and school-search behavior. Lead forms that pre-qualify before your counselor dials.</p><i className="service-card-shape" aria-hidden="true" /></motion.article>
            <motion.article className="service-stack-card service-google" initial={isSmallScreen ? { opacity: 0, y: 24 } : false} whileInView={isSmallScreen ? { opacity: 1, y: 0 } : undefined} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, ease: "easeOut" }}><div className="service-card-top"><span>02 / PANDAeCe</span><b aria-hidden="true">🔍</b></div><span className="service-card-label">SEARCH · HIGH INTENT</span><h3><span className="service-heading-google">Google Ads</span> <small>(Search + YouTube + Display)</small></h3><p>Capture high-intent searches like “best pre-school near me”, “top MBA college in [city]”, and “NEET coaching admission 2026” at the exact moment of decision.</p><i className="service-card-shape" aria-hidden="true" /></motion.article>
            <motion.article className="service-stack-card service-programmatic" initial={isSmallScreen ? { opacity: 0, y: 24 } : false} whileInView={isSmallScreen ? { opacity: 1, y: 0 } : undefined} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, ease: "easeOut" }}><div className="service-card-top"><span>03 / PANDAeCe</span><b aria-hidden="true">📡</b></div><span className="service-card-label">RETARGETING · ALWAYS ON</span><h3><span className="service-heading-programmatic">Programmatic Advertising</span></h3><p>Follow your prospect across news apps, OTT, and websites with retargeting that keeps your institute top-of-mind until the fee is paid.</p><i className="service-card-shape" aria-hidden="true" /></motion.article>
            <motion.article className="service-stack-card service-crm" initial={isSmallScreen ? { opacity: 0, y: 24 } : false} whileInView={isSmallScreen ? { opacity: 1, y: 0 } : undefined} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, ease: "easeOut" }}><div className="service-card-top"><span>04 / PANDAeCe</span><b aria-hidden="true">🧩</b></div><span className="service-card-label">AUTOMATION · ADMISSIONS CRM</span><h3><span className="service-heading-crm">All-In-One Admissions CRM</span> <small>(₹25,000 — Yours Free)</small></h3><p>Every enquiry gets captured, assigned, and followed up without slipping through the cracks.</p><ul><li>Auto lead capture</li><li>WhatsApp &amp; SMS automation</li><li>Counselor assignment &amp; reminders</li><li>Stage-wise funnel &amp; real-time ROI dashboard</li></ul><i className="service-card-shape" aria-hidden="true" /></motion.article>
            <motion.article className="service-stack-card service-analytics" initial={isSmallScreen ? { opacity: 0, y: 24 } : false} whileInView={isSmallScreen ? { opacity: 1, y: 0 } : undefined} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, ease: "easeOut" }}><div className="service-card-top"><span>05 / PANDAeCe</span><b aria-hidden="true">📊</b></div><span className="service-card-label">MEDIA BUYING · MEASUREMENT</span><h3><span className="service-heading-analytics">Media Buying Strategy &amp; Analytics</span></h3><p>Budget planning, channel mix, creative testing, and a weekly report that shows <strong>leads → walk-ins → admissions</strong>, not vanity metrics.</p><i className="service-card-shape" aria-hidden="true" /></motion.article>
          </motion.div></div>
        </div>
      </section>

      <section className="offer-section" aria-labelledby="offer-title">
        <div className="offer-inner">
          <div className="offer-copy">
            <span className="offer-eyebrow">05 / THE OFFER · RISK REVERSAL</span>
            <h2 id="offer-title"><strong>30 Days.</strong><br /><em>Zero Risk.</em><br /><strong>Full Firepower.</strong></h2>
            <p>We&apos;re so confident in our system, we&apos;ll prove it before you pay a retainer.</p>
            <blockquote>You only pay us when you&apos;ve already seen what we can do.</blockquote>
          </div>
          <div className="offer-card">
            <div className="offer-card-top"><span>YOUR FIRST MONTH</span><strong>₹0</strong></div>
            <ul>
              <li><span>✓</span><p><strong>Month 1 service fee:</strong>{" "}<strong className="offer-key-value">₹0</strong></p></li>
              <li><span>✓</span><p><strong>All-In-One CRM worth ₹25,000:</strong>{" "}<strong className="offer-key-value">FREE</strong></p></li>
              <li><span>✓</span><p>Dedicated media buying strategist assigned</p></li>
              <li><span>✓</span><p>Full campaign setup — Google + Meta</p></li>
              <li><span>✓</span><p>Weekly performance reviews</p></li>
              <li><span>✓</span><p>If you&apos;re not convinced, walk away. No obligation whatsoever.</p></li>
            </ul>
            <a className="offer-cta" href="#contact-form">Start My Free Month <span>→</span></a>
            <small>No retainer during your trial. Continue only if you&apos;re convinced.</small>
          </div>
        </div>
      </section>

      <section className="process-section" aria-labelledby="process-title" ref={processSectionRef}>
        <div className="process-inner">
          <span className="process-eyebrow">OUR PROCESS</span>
          <h2 id="process-title">How PANDAeCe Works. <em>Step by step.</em></h2>
          <p className="process-intro">A clear path from your first audit to a confident decision, with your admissions growth in focus at every step.</p>
          <div className="process-timeline" ref={processTimelineRef}>
            {processRoute.path && <svg className="process-route" viewBox={`0 0 ${processRoute.width} ${processRoute.height}`} preserveAspectRatio="none" aria-hidden="true">
              <path className="process-route-guide" d={processRoute.path} />
              <path ref={processPathRef} className="process-route-draw" d={processRoute.path} strokeDasharray={processRoute.length > 0 ? `${processRoute.length} ${processRoute.length}` : "0 0"} strokeDashoffset={processRoute.length} opacity={processRoute.length > 0 ? 1 : 0} />
            </svg>}
            <article className="process-step process-step-blue"><ProcessStopMarker index={0} label="01" reducedMotion={prefersReducedMotion} /><span className="process-level">DAY 1</span><h3>Free Admission Audit</h3><p>We analyze your current spend, competitors, local demand and leakage points.</p></article>
            <article className="process-step process-step-purple"><ProcessStopMarker index={1} label="02" reducedMotion={prefersReducedMotion} /><span className="process-level">DAY 2–5</span><h3>Strategy &amp; Launch</h3><p>Campaign architecture, creatives, landing pages, CRM setup — live within a week.</p></article>
            <article className="process-step process-step-pink"><ProcessStopMarker index={2} label="03" reducedMotion={prefersReducedMotion} /><span className="process-level">WEEK 1–2</span><h3>Leads Start Flowing</h3><p>Qualified inquiries land directly in your CRM with instant WhatsApp follow-up.</p></article>
            <article className="process-step process-step-orange"><ProcessStopMarker index={3} label="04" reducedMotion={prefersReducedMotion} /><span className="process-level">WEEK 3–4</span><h3>Optimize &amp; Scale</h3><p>We cut what doesn&apos;t convert, double down on what does, and lower your cost per admission.</p></article>
            <article className="process-step process-step-final"><ProcessStopMarker index={4} label="★" reducedMotion={prefersReducedMotion} /><span className="process-level">DAY 30 · YOUR CALL</span><h3>You Decide</h3><p>Impressed? Retain us. Not impressed? No obligation. Keep the learnings.</p></article>
          </div>
        </div>
      </section>

      <section className="intro section-pad book-section" id="about" aria-labelledby="social-proof-book-title" ref={bookSectionRef}>
        <div className="section-kicker"><span>07 / SOCIAL PROOF</span><span>SCROLL TO TURN THE PAGES · THEN CONTINUE BELOW</span></div>
        <div className="book-stage">
          <div className="binder-book">
            <div className="book-back-pages" aria-hidden="true"><i /><i /><i /></div>
            <article className="book-left-page">
              <div className="book-page-meta"><span>PANDAeCe · SOCIAL PROOF</span><span>07 — TRUSTED INSTITUTIONS</span></div>
              <div className="book-profile-copy">
                <span className="book-kicker">OUR EDUCATION PARTNERS</span>
                <h2 id="social-proof-book-title"><span>Institutions That <em>Trust</em></span><strong>PANDAeCe</strong></h2>
                <p><strong>Little Millennium</strong> • <strong>Bachpan</strong> • <strong>Leading Colleges</strong>, <strong>Universities</strong> &amp; <strong>Coaching Centers</strong> across India</p>
              </div>
              <div className="book-institution-list" aria-label="Institutions that trust PANDAeCe">
                {bookPages.map((page, index) => (
                  <button
                    type="button"
                    className={bookPage === index ? "active" : ""}
                    aria-pressed={bookPage === index}
                    onClick={() => { bookPageRef.current = index; setBookPage(index); }}
                    key={page.tab}
                  >
                    <img className="book-list-thumb" src={page.image} alt="" loading="lazy" decoding="async" />
                    <span>{String(index + 1).padStart(2, "0")}</span><strong>{page.copy}</strong><small>{page.overviewCategory}</small>
                  </button>
                ))}
              </div>
              <div className="book-left-footer"><span>TRUSTED ACROSS INDIA</span><b>Education teams<br />across every city.</b><span className="book-page-number">05</span></div>
            </article>
            <div className="book-rings" aria-hidden="true"><i /><i /><i /><i /></div>
            <article className="book-right-page" key={bookPage}>
              <div className="book-page-meta"><span>{bookPages[bookPage].label}</span><span>ABOUT PANDAeCe</span></div>
              <span className="book-section-eyebrow">{bookPages[bookPage].label}</span>
              <h3 className="book-title-accent"><strong>{bookPages[bookPage].copy}</strong></h3>
              {bookPages[bookPage].logo && <img className="book-flap-logo" src={bookPages[bookPage].logo} alt={`${bookPages[bookPage].copy} logo`} loading="lazy" decoding="async" />}
              <p className="book-page-copy"><strong>{bookPages[bookPage].category}</strong></p>
              <img className="book-flap-photo" src={bookPages[bookPage].image} alt={`${bookPages[bookPage].copy} learning environment`} loading="lazy" decoding="async" />
              <div className="book-social-proof">
                <span className="book-proof-label">ADMISSIONS GROWTH FOR EDUCATION TEAMS</span>
                <p className="book-proof-point">{highlightPhrase(bookPages[bookPage].proofPoint, bookPages[bookPage].proofHighlight)}</p>
              </div>
              <div className="book-page-controls"><span>SCROLL OR SELECT A TAB TO TURN THE PAGE</span><div><button onClick={() => { const page = (bookPage + bookPages.length - 1) % bookPages.length; bookPageRef.current = page; setBookPage(page); }} aria-label="Turn to previous page">←</button><span>{String(bookPage + 1).padStart(2, "0")} / {String(bookPages.length).padStart(2, "0")}</span><button onClick={() => { const page = (bookPage + 1) % bookPages.length; bookPageRef.current = page; setBookPage(page); }} aria-label="Turn to next page">→</button></div></div>
            </article>
            <nav className="book-tabs" aria-label="About PANDAeCe pages">{bookPages.map((page, index) => <button key={page.tab} className={bookPage === index ? "active" : ""} onClick={() => { bookPageRef.current = index; setBookPage(index); }} aria-pressed={bookPage === index}>{page.tab}</button>)}</nav>
          </div>
          <p className="book-hint"><span>↕</span> SCROLL THROUGH EACH PAGE · KEEP SCROLLING TO CONTINUE AFTER THE LAST PAGE</p>
        </div>
      </section>

      <section className="work-reel" id="work" ref={reelRef} style={isSmallScreen && reelMetrics.height ? { height: reelMetrics.height } : undefined}>
        <div className="work-sticky">
          <div className="work-heading"><div><span className="eyebrow">08 / WHO THIS IS FOR</span><h2>Built for <strong className="heading-highlight">decision-makers</strong><br /><em>at every level.</em></h2></div><span className="reel-hint"><ArrowDownRight size={18} /> KEEP SCROLLING<br />EXPLORE WHO WE HELP</span></div>
          <div className="segment-rope" aria-hidden="true" />
          <div className="project-track-viewport" ref={projectTrackViewportRef}>
            <motion.div className="project-track" ref={projectTrackRef} style={{ x: isSmallScreen ? mobileReelX : desktopReelX }}>
              {whoWeHelpSegments.map((segment) => <a className="segment-card" href="#contact-form" key={segment.n} style={{ "--segment-tint": segment.tint } as React.CSSProperties}>
                <span className="segment-string"><i /></span><span className="segment-index">/{segment.n}</span>
                <div className="segment-visual" style={{ backgroundColor: segment.tint }} data-lazy-background={`linear-gradient(180deg, #12121203 48%, #12121230 100%), url("${segment.image}")`} role="img" aria-label={`${segment.title} education community`}><span className="segment-visual-title">{segment.title}</span></div>
                <span className="segment-swatches"><i /><i /><i /><i /></span>
                <div className="segment-info"><h3>{segment.title}</h3><span className="segment-detail">{segment.detail}</span><span className="segment-action">{segment.action} <MoveUpRight size={16} /></span></div>
              </a>)}
            </motion.div>
          </div>
          <div className="reel-progress"><span>01</span><div><motion.i style={{ scaleX: scrollYProgress, transformOrigin: "left" }} /></div><span>08</span></div>
        </div>
      </section>

      <section className="animate-feature-section urgency-feature-section" ref={featureSectionRef} aria-labelledby="urgency-title">
        <div className="animate-feature-stage">
          <div className="feature-copy urgency-feature-copy">

            <motion.span className="feature-tag feature-tag-orange" initial={{ y: 38, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: false, amount: 0.55 }} transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>Admission Season Rewards the Early, Not the Best.</motion.span>
            <h2 id="urgency-title">Parents are searching <strong>right now</strong>. The institute that reaches them first — and follows up fastest — wins the seat.</h2>
            <p className="feature-urgency-city">⏳ <strong>We onboard a limited number of institutes per city</strong> to avoid competing against our own clients. Once a seat in your city is taken, we won&apos;t take your competitor.</p>
            <a className="feature-urgency-cta" href="#contact-form">Reserve My City Slot — Free Month <span>→</span></a>
          </div>
          <div className="feature-scene admission-visual" aria-hidden="true">
            <div className="admission-visual-glow" />
            <motion.div className="admission-dashboard" style={prefersReducedMotion ? undefined : { y: planetY }}>
              <div className="admission-dashboard-top"><span><i /> ADMISSIONS WORKFLOW</span><b>EXAMPLE</b></div>
              <div className="admission-dashboard-heading">Seat-fill overview</div>
              <div className="admission-dashboard-progress"><i /></div>
              <div className="admission-dashboard-metrics">
                <span><strong>Captured</strong><small>qualified enquiries</small></span>
                <span><strong>Automated</strong><small>lead follow-up</small></span>
              </div>
              <div className="admission-dashboard-chart"><i /><i /><i /><i /><i /><i /><i /></div>
            </motion.div>
            <motion.div className="admission-float-card admission-enquiry" style={prefersReducedMotion ? undefined : { y: ringY, rotate: featureRotate }}>
              <span className="admission-card-icon">↗</span>
              <span className="admission-card-copy"><small>NEW PARENT ENQUIRY</small><strong>Pre-School enquiry</strong><em>Ready for counselor follow-up</em></span>
              <b className="admission-card-check">✓</b>
            </motion.div>
            <motion.div className="admission-float-card admission-visit" style={prefersReducedMotion ? undefined : { y: flowerY, rotate: featureRotate }}>
              <span className="admission-card-icon admission-card-visit-icon">✓</span>
              <span className="admission-card-copy"><small>FOLLOW-UP READY</small><strong>Lead assigned</strong><em>Counselor reminder scheduled</em></span>
              <b className="admission-card-check">✓</b>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="faq-section" aria-labelledby="faq-title">
        <div className="faq-inner">
          <div className="faq-heading">
            <span className="faq-eyebrow">FAQ · BEFORE YOU START</span>
            <h2 id="faq-title">Straight answers.<br /><em>No small print.</em></h2>
            <p>Everything you need to know about the free month, ad spend, and getting started.</p>
          </div>
          <div className="faq-list">
            {faqItems.map((item, index) => (
              <details className="faq-item" key={item.question}>
                <summary><span className="faq-number">{String(index + 1).padStart(2, "0")}</span><strong>{item.question}</strong></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="approach section-pad final-cta" aria-labelledby="final-cta-title">
        <div className="final-cta-panel" data-lazy-background={`url("${educationSegments[1].image}")`} data-lazy-background-property="--cta-image" onPointerMove={(event) => { const bounds = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`); event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`); event.currentTarget.dataset.pointerActive = "true"; }} onPointerLeave={(event) => { event.currentTarget.dataset.pointerActive = "false"; }}>
          <span className="cta-cursor-follow" aria-hidden="true">LET&apos;S GROW <i>↗</i></span>
          <div className="final-cta-headline-wrap"><h2 id="final-cta-title">Your Next Batch Is Already Searching.<br /><span className="cta-word-success">Be the Institute They Find.</span></h2></div>
          <div className="cta-result cta-result-1"><i>↗</i><span><b>New Student Enquiry</b><small>Quality lead received</small></span></div><div className="cta-result cta-result-2"><i>✓</i><span><b>Admission Lead Generated</b><small>Qualified student lead</small></span></div><div className="cta-result cta-result-3"><i>↗</i><span><b>Campaign Optimized</b><small>Performance improving</small></span></div><div className="cta-result cta-result-4"><i>✓</i><span><b>Lead Follow-up Active</b><small>Next interaction scheduled</small></span></div><div className="cta-result cta-result-5"><i>✦</i><span><b>Quality Leads Received</b><small>Ready for admissions</small></span></div>
          <p className="final-cta-copy"><strong>Get your free Admission Growth Audit + 1 month of performance marketing + a ₹25,000 CRM — at zero cost.</strong></p>
          <div className="final-cta-actions"><a className="final-cta-primary" href="#contact-form">Yes — Start My Free Month <span>→</span></a></div>
        </div>
      </section>

      <section className="admission-form-section" id="contact" aria-labelledby="admission-form-title">
        <Starfield />
        <div className="admission-form-inner">
          <div className="admission-form-intro">
            <span className="admission-form-eyebrow">YOUR FREE ADMISSION GROWTH AUDIT</span>
            <h2 id="admission-form-title">Your Next Batch Is Already Searching.<br /><em className="highlighter-sweep admission-form-title-highlight">Be the Institute They Find.</em></h2>
            <p>Get your free Admission Growth Audit + 1 month of performance marketing + a <strong className="highlighter-sweep admission-form-copy-highlight">₹25,000 CRM — at zero cost.</strong></p>
            <div className="final-cta-contact"><a href="https://wa.me/918217794751" target="_blank" rel="noreferrer" onClick={() => trackConversion("WhatsApp_Click", "Admission Contact")}>📞 Call/WhatsApp: <strong>+91 8217794751</strong></a><a href="https://www.pandaece.com/">🌐 www.pandaece.com</a><a href="mailto:hello@pandaece.com">✉️ hello@pandaece.com</a></div>
          </div>
          <div className="admission-form-card" id="contact-form">
            <div className="admission-form-card-heading"><span>ADMISSIONS GROWTH · 01</span><h3>Tell us about your institute</h3><p>Share a few details and our team will get in touch.</p></div>
            <form className="final-cta-form" action="mailto:hello@pandaece.com?subject=Free%20Admission%20Growth%20Audit" method="post" encType="text/plain" onSubmit={() => trackConversion("Lead_Form_Submit", "Admission Form")}>
              <label className="floating-field"><span>Institute Name</span><input name="Institute Name" autoComplete="organization" placeholder=" " required /></label>
              <label className="floating-field"><span>Your Name</span><input name="Your Name" autoComplete="name" placeholder=" " required /></label>
              <label className="floating-field"><span>Designation</span><input name="Designation" autoComplete="organization-title" placeholder=" " required /></label>
              <label className="floating-field"><span>Phone / WhatsApp</span><input name="Phone / WhatsApp" type="tel" autoComplete="tel" placeholder=" " required /></label>
              <label className="floating-field"><span>City</span><input name="City" autoComplete="address-level2" placeholder=" " required /></label>
              <label className="floating-field"><span>Institute Type</span><select name="Institute Type" defaultValue="" required><option value="" disabled>Select institute type</option><option>Pre-School</option><option>School</option><option>College</option><option>University</option><option>B-School</option><option>Coaching Center</option><option>Other</option></select></label>
              <label className="form-budget floating-field"><span>Monthly Ad Budget <small>(optional)</small></span><input name="Monthly Ad Budget" inputMode="numeric" placeholder=" " /></label>
              <div className="final-cta-submit"><button className="final-cta-primary" type="submit">Yes — Start My Free Month <span>→</span></button><small>No contract. No obligation. Cancel anytime.</small></div>
            </form>
          </div>
        </div>
      </section>

      <a
        className="sticky-whatsapp"
        href="https://wa.me/918217794751?text=Hi%20PANDAeCe%2C%20I%E2%80%99d%20like%20to%20talk%20about%20admissions."
        target="_blank"
        rel="noreferrer"
        onClick={() => trackConversion("WhatsApp_Click", "Sticky")}
        aria-label="Contact PANDAeCe on WhatsApp"
      >
        <span className="sticky-whatsapp-icon" aria-hidden="true"><i><i /></i></span>
        <b>WhatsApp</b>
      </a>

      <footer className="site-footer">
        <a href="#home" className="brand panda-brand site-footer-brand"><PandaeceLogoMark /><span><PandaeceWordmark /></span></a>
        <a className="site-footer-item" href="https://wa.me/918217794751" target="_blank" rel="noreferrer" onClick={() => trackConversion("WhatsApp_Click", "Footer")}>📞 Call/WhatsApp: +91 8217794751</a>
        <a className="site-footer-item" href="https://www.pandaece.com/">🌐 www.pandaece.com</a>
        <a className="site-footer-item" href="mailto:hello@pandaece.com">✉️ hello@pandaece.com</a>
        <span className="site-footer-item">📍 India</span>
        <span className="site-footer-item">© 2026 PANDAeCe. All rights reserved.</span>
      </footer>

    </main>
  );
}
