import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { LoadingScreen } from "@/components/loading-screen";
import { API_URL, apiRequest, assetUrl } from "@/lib/api";
import { fetchPortfolio, splitStack, type PortfolioData } from "@/lib/portfolio-api";
import { portfolioCopy, type Locale } from "@/lib/portfolio-copy";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Database,
  ExternalLink,
  Facebook,
  Github,
  Instagram,
  LayoutTemplate,
  Menu,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Palette,
  Phone,
  Sun,
  ListChecks,
  Wrench,
  X,
} from "lucide-react";
import handshake from "@/assets/handshake.jpg";
import icon14779d4968d4999239dc8264fdd026cc from "@/assets/icons/14779d4968d4999239dc8264fdd026cc.jpg";

import icon1d963dce52d6527abc02fc4d37337b09 from "@/assets/icons/1d963dce52d6527abc02fc4d37337b09.jpg";
import icon2c54f65a03c35ac90f5c73b92da39779 from "@/assets/icons/2c54f65a03c35ac90f5c73b92da39779.jpg";
import icon499b1d8f955acd1d3ec30f217eddfa2a from "@/assets/icons/499b1d8f955acd1d3ec30f217eddfa2a.jpg";
import icon4a417d1f8cab870d4e93498ae1ae2d21 from "@/assets/icons/4a417d1f8cab870d4e93498ae1ae2d21.jpg";
import icon521843744a6b97eb7083216a3c2e895b from "@/assets/icons/521843744a6b97eb7083216a3c2e895b.jpg";

import icon66ec3b7a760749c090592af88ad71c7b from "@/assets/icons/66ec3b7a760749c090592af88ad71c7b.jpg";
import icon808c8c39f0e1e76d75deb0de23ada852 from "@/assets/icons/808c8c39f0e1e76d75deb0de23ada852.jpg";

import icon91237f1eca767ef74d722ca534f9281a from "@/assets/icons/91237f1eca767ef74d722ca534f9281a.jpg";
import icon9ae8ceaa543d93d321a63d4f6f1b120d from "@/assets/icons/9ae8ceaa543d93d321a63d4f6f1b120d.jpg";
import icon9cc241c59d401c0fd99b1e47c2f90551 from "@/assets/icons/9cc241c59d401c0fd99b1e47c2f90551.jpg";

import iconA2ed6ed30e28d9c32766ca082a401581 from "@/assets/icons/a2ed6ed30e28d9c32766ca082a401581.jpg";
import iconA95aadde4325065401dc6942ea5dad90 from "@/assets/icons/a95aadde4325065401dc6942ea5dad90.jpg";
import iconC7b8113247fecd83bd9b5ed5bd3f34d5 from "@/assets/icons/c7b8113247fecd83bd9b5ed5bd3f34d5.jpg";

import iconD96d4ab96b1d89388dd73c1cce67d829 from "@/assets/icons/d96d4ab96b1d89388dd73c1cce67d829.jpg";
import iconDa3c36ab7d12285e143e25c4741d3d3e from "@/assets/icons/da3c36ab7d12285e143e25c4741d3d3e.jpg";
import iconEad0bde8da1920238655504666b62105 from "@/assets/icons/ead0bde8da1920238655504666b62105.jpg";
import iconEd94e3e6fae5dd09cd8f7652f4a01c3d from "@/assets/icons/ed94e3e6fae5dd09cd8f7652f4a01c3d.jpg";
import iconF63a855e59ad35defdbcee7b00edd0b7 from "@/assets/icons/f63a855e59ad35defdbcee7b00edd0b7.jpg";
import iconF9a6129b0d10fd385e85a8cc50e25e15 from "@/assets/icons/f9a6129b0d10fd385e85a8cc50e25e15.jpg";

const JsIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" rx="2" fill="#F7DF1E" />
    <text
      x="12"
      y="16.5"
      textAnchor="middle"
      fontFamily="Arial, sans-serif"
      fontSize="10"
      fontWeight="700"
      fill="#000"
    >
      JS
    </text>
  </svg>
);

const PythonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M11.9 2C7.4 2 7.7 4 7.7 4v2.1h4.3v.6H5.9S2 6.2 2 11s3.4 4.6 3.4 4.6h2v-2.2s-.1-3.4 3.3-3.4h4.6s3.2.1 3.2-3.1V4.9S19.5 2 11.9 2zm-2.5 1.8a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
      fill="#3776AB"
    />
    <path
      d="M12.1 22c4.5 0 4.2-2 4.2-2v-2.1h-4.3v-.6h6.1s3.9.4 3.9-4.4-3.4-4.6-3.4-4.6h-2v2.2s.1 3.4-3.3 3.4H8.7s-3.2-.1-3.2 3.1v4.7S4.5 22 12.1 22zm2.5-1.8a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
      fill="#FFD43B"
    />
  </svg>
);

const CssIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 1.5h18l-1.65 18.4L12 23l-7.35-3.1z" fill="#1572B6" />
    <text
      x="12"
      y="16"
      textAnchor="middle"
      fontFamily="Arial, sans-serif"
      fontSize="13"
      fontWeight="700"
      fill="#fff"
    >
      3
    </text>
  </svg>
);

const experienceBadges = [
  { Icon: JsIcon, left: "50%", top: "0%" },
  { Icon: PythonIcon, left: "93.3%", top: "75%" },
  { Icon: CssIcon, left: "6.7%", top: "75%" },
];

const educationBadges = [
  { Icon: Code2, left: "50%", top: "0%" },
  { Icon: Database, left: "93.3%", top: "75%" },
  { Icon: LayoutTemplate, left: "6.7%", top: "75%" },
];

import cv from "@/assets/CV/CV - ThéophileRas.pdf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: portfolioCopy.fr.metadata.title },
      { name: "description", content: portfolioCopy.fr.metadata.description },
      { property: "og:title", content: portfolioCopy.fr.metadata.title },
      { property: "og:description", content: portfolioCopy.fr.metadata.socialDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: API_URL, crossOrigin: "anonymous" },
      { rel: "preload", href: `${API_URL}/api/portfolio`, as: "fetch", crossOrigin: "anonymous" },
    ],
  }),
  component: Index,
});

const skillIcons = [LayoutTemplate, Code2, Database, Palette, ListChecks, Wrench];
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61558554120999";
const WHATSAPP_URL = "https://wa.me/261341434863";
const GITHUB_URL = "https://github.com/Theophile706";
const socialLinks = [
  { Icon: Facebook, href: FACEBOOK_URL },
  { Icon: Instagram, href: "#" },
  { Icon: MessageCircle, href: WHATSAPP_URL },
  { Icon: Github, href: GITHUB_URL },
];
const orbitIcons = [
  icon14779d4968d4999239dc8264fdd026cc,

  icon1d963dce52d6527abc02fc4d37337b09,
  icon2c54f65a03c35ac90f5c73b92da39779,
  icon499b1d8f955acd1d3ec30f217eddfa2a,
  icon4a417d1f8cab870d4e93498ae1ae2d21,
  icon521843744a6b97eb7083216a3c2e895b,

  icon66ec3b7a760749c090592af88ad71c7b,
  icon808c8c39f0e1e76d75deb0de23ada852,

  icon91237f1eca767ef74d722ca534f9281a,
  icon9ae8ceaa543d93d321a63d4f6f1b120d,
  icon9cc241c59d401c0fd99b1e47c2f90551,

  iconA2ed6ed30e28d9c32766ca082a401581,
  iconA95aadde4325065401dc6942ea5dad90,
  iconC7b8113247fecd83bd9b5ed5bd3f34d5,

  iconD96d4ab96b1d89388dd73c1cce67d829,
  iconDa3c36ab7d12285e143e25c4741d3d3e,
  iconEad0bde8da1920238655504666b62105,
  iconEd94e3e6fae5dd09cd8f7652f4a01c3d,
  iconF63a855e59ad35defdbcee7b00edd0b7,
  iconF9a6129b0d10fd385e85a8cc50e25e15,
];
const WELCOME_TOAST_DURATION_MS = 8000;
const THEME_TRANSITION_DURATION_MS = 1100;

function HeroNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const accent = "207, 99, 45";
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      square: boolean;
    }> = [];
    const pointer = { x: 0, y: 0, directionX: 0, directionY: 0, active: false };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let running = true;

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context?.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.min(90, Math.max(22, Math.round((width * height) / 14000)));
      particles.length = 0;
      for (let index = 0; index < count; index += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          size: 4 + Math.random() * 5,
          square: Math.random() > 0.38,
        });
      }
      draw(false);
    }

    function draw(advance: boolean) {
      if (!context || !width || !height) return;
      context.clearRect(0, 0, width, height);

      if (advance && !reduceMotion) {
        for (const particle of particles) {
          if (pointer.active) {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 0 && distance < 205) {
              const force = (1 - distance / 205) * 0.03;
              particle.vx += (dx / distance) * force;
              particle.vy += (dy / distance) * force;
              const pointerFlow = (1 - distance / 205) * 0.012;
              particle.vx += pointer.directionX * pointerFlow;
              particle.vy += pointer.directionY * pointerFlow;
            }
          }

          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.vx *= 0.999;
          particle.vy *= 0.999;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
          particle.x = Math.max(0, Math.min(width, particle.x));
          particle.y = Math.max(0, Math.min(height, particle.y));
        }
        pointer.directionX *= 0.94;
        pointer.directionY *= 0.94;
      }

      if (pointer.active) {
        for (const particle of particles) {
          const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
          if (distance < 190) {
            context.fillStyle = `rgba(${accent}, ${(1 - distance / 190) * 0.84})`;
            context.shadowColor = `rgba(${accent}, 0.95)`;
            context.shadowBlur = particle.size > 6 ? 16 : 9;
            if (particle.square) {
              context.fillRect(
                particle.x - particle.size / 2,
                particle.y - particle.size / 2,
                particle.size,
                particle.size,
              );
            } else {
              context.beginPath();
              context.arc(particle.x, particle.y, particle.size / 2, 0, Math.PI * 2);
              context.fill();
            }
            context.shadowBlur = 0;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(pointer.x, pointer.y);
            context.strokeStyle = `rgba(${accent}, ${(1 - distance / 190) * 0.6})`;
            context.lineWidth = 1.4;
            context.stroke();
          }
        }
        const glow = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          56,
        );
        glow.addColorStop(0, `rgba(${accent}, 0.34)`);
        glow.addColorStop(1, `rgba(${accent}, 0)`);
        context.fillStyle = glow;
        context.fillRect(pointer.x - 56, pointer.y - 56, 112, 112);
      }
    }

    function animate() {
      if (!running || !pointer.active) {
        animationFrame = 0;
        draw(false);
        return;
      }
      draw(true);
      animationFrame = window.requestAnimationFrame(animate);
    }

    function handlePointerMove(event: PointerEvent) {
      const bounds = canvas.getBoundingClientRect();
      const isInside =
        event.pointerType !== "touch" &&
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;
      if (isInside) {
        const nextX = event.clientX - bounds.left;
        const nextY = event.clientY - bounds.top;
        if (pointer.active) {
          const directionX = nextX - pointer.x;
          const directionY = nextY - pointer.y;
          const distance = Math.hypot(directionX, directionY);
          if (distance > 0) {
            pointer.directionX = directionX / distance;
            pointer.directionY = directionY / distance;
          }
        }
        pointer.x = nextX;
        pointer.y = nextY;
      }
      pointer.active = isInside;
      if (reduceMotion) {
        draw(false);
      } else if (isInside && animationFrame === 0) {
        animate();
      } else if (!isInside) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        draw(false);
      }
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      } else if (!reduceMotion && pointer.active) {
        animate();
      }
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      running = false;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div className="hero-network" aria-hidden="true">
      <canvas ref={canvasRef} className="hero-network__canvas" />
    </div>
  );
}

function ProfileOrbit({ portraitAlt, photoSrc }: { portraitAlt: string; photoSrc: string | null }) {
  const rings = [0, 1, 2].map((ringIndex) =>
    orbitIcons
      .filter((_, iconIndex) => iconIndex % 3 === ringIndex)
      .map((src, iconIndex, icons) => {
        const angle = (iconIndex / icons.length) * Math.PI * 2 - Math.PI / 2;
        return {
          src,
          left: `${50 + Math.cos(angle) * 50}%`,
          top: `${50 + Math.sin(angle) * 50}%`,
        };
      }),
  );

  return (
    <div className="profile-orbit">
      {rings.map((icons, ringIndex) => (
        <div
          key={ringIndex}
          className={`profile-orbit__ring profile-orbit__ring--${ringIndex + 1}`}
          aria-hidden="true"
        >
          {icons.map(({ src, left, top }) => (
            <div key={src} className="profile-orbit__badge" style={{ left, top }}>
              <img src={src} alt="" />
            </div>
          ))}
        </div>
      ))}
      <div className="profile-orbit__portrait">
        {photoSrc && (
          <img src={photoSrc} alt={portraitAlt} className="h-full w-full object-cover" />
        )}
      </div>
    </div>
  );
}

function FloatingLanguageSelector({
  language,
  labels,
  onChange,
}: {
  language: Locale;
  labels: {
    currentFrench: string;
    currentEnglish: string;
    switchToEnglish: string;
    switchToFrench: string;
  };
  onChange: (language: Locale) => void;
}) {
  function toggleLanguage() {
    onChange(language === "fr" ? "en" : "fr");
  }

  const currentLabel = language === "fr" ? labels.currentFrench : labels.currentEnglish;
  const nextLabel = language === "fr" ? labels.switchToEnglish : labels.switchToFrench;

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={`${currentLabel}. ${nextLabel}.`}
      aria-pressed={language === "en"}
      title={`${currentLabel}. ${nextLabel}.`}
      className="fixed bottom-[3.75rem] right-4 z-50 flex h-10 w-12 items-center justify-center rounded-full border border-border bg-background text-xs font-bold text-foreground shadow-lg transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {language.toUpperCase()}
    </button>
  );
}

function Title({ t, sub, big }: { t: string; sub?: string; big?: boolean }) {
  return (
    <div className="page-rail mb-14 text-left">
      <h2 className={big ? "text-4xl font-bold md:text-5xl" : "text-3xl font-medium md:text-4xl"}>
        {t}
      </h2>
      {sub && <p className="mt-2 text-muted-foreground">{sub}</p>}
      <div className="section-bar" />
    </div>
  );
}

function groupSkills(skills: PortfolioData["skills"]) {
  const groups = new Map<string, string[]>();
  for (const skill of skills)
    groups.set(skill.category, [...(groups.get(skill.category) ?? []), skill.name]);
  return [...groups].map(([title, items]) => ({ title, items }));
}

function Index() {
  const [language, setLanguage] = useState<Locale>("fr");
  const [activeSection, setActiveSection] = useState("accueil");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "saved" | "error">("idle");
  const [darkMode, setDarkMode] = useState(false);
  const [welcomeToastState, setWelcomeToastState] = useState<"visible" | "closing" | "hidden">(
    "visible",
  );
  const [themeIcon, setThemeIcon] = useState<"sun" | "moon" | null>(null);
  const welcomeToastTimer = useRef<number | null>(null);

  const copy = portfolioCopy[language];
  const navigationItems: Array<[string, string]> = [
    [copy.navigation.home, "accueil"],
    [copy.navigation.skills, "competences"],
    [copy.navigation.experience, "experiences"],
    [copy.navigation.projects, "projets"],
    [copy.navigation.education, "education"],
    [copy.navigation.contact, "contact"],
  ];
  const portfolio = useQuery({
    queryKey: ["portfolio"],
    queryFn: fetchPortfolio,
    retry: false,
    staleTime: 0,
  });
  const photoSrc = assetUrl(portfolio.data?.profile.photoUrl) ?? null;
  const projects = portfolio.data?.projects ?? [];
  const skillCategories = portfolio.data ? groupSkills(portfolio.data.skills) : [];
  const experienceEntries = (portfolio.data?.experiences ?? []).map(
    ({ period, company, role, description }) => ({ year: period, company, role, description }),
  );
  const educationEntries = (portfolio.data?.education ?? []).map(
    ({ degree, school, description, period }) => ({ degree, school, description, year: period }),
  );

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const sectionIds = ["accueil", "competences", "experiences", "projets", "education", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    welcomeToastTimer.current = window.setTimeout(
      () => setWelcomeToastState("closing"),
      WELCOME_TOAST_DURATION_MS,
    );
    try {
      const savedLanguage = window.localStorage.getItem("portfolio-language");
      if (savedLanguage === "fr" || savedLanguage === "en") setLanguage(savedLanguage);
    } catch {
      // Use French when language storage is unavailable.
    }
    let savedTheme: string | null = null;
    try {
      savedTheme = window.localStorage.getItem("theme");
    } catch {
      // Storage may be disabled; use the system preference instead.
    }
    const shouldUseDark = savedTheme
      ? savedTheme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);

    return () => {
      if (welcomeToastTimer.current !== null) window.clearTimeout(welcomeToastTimer.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.metadata.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", copy.metadata.description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", copy.metadata.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", copy.metadata.socialDescription);
  }, [copy.metadata.description, copy.metadata.socialDescription, copy.metadata.title, language]);

  function changeLanguage(nextLanguage: Locale) {
    setLanguage(nextLanguage);
    try {
      window.localStorage.setItem("portfolio-language", nextLanguage);
    } catch {
      // The current page still changes language when storage is unavailable.
    }
  }

  function toggleTheme() {
    const root = document.documentElement;
    const nextThemeIsDark = !root.classList.contains("dark");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyTheme = () => {
      root.classList.toggle("dark", nextThemeIsDark);
      setDarkMode(nextThemeIsDark);
      try {
        window.localStorage.setItem("theme", nextThemeIsDark ? "dark" : "light");
      } catch {
        // The current page still updates when storage is unavailable.
      }
    };

    if (reducedMotion || !document.startViewTransition) {
      applyTheme();
      return;
    }

    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2;
    const endX = 48;
    const endY = 48;
    const radius = Math.hypot(window.innerWidth - endX, window.innerHeight - endY);
    const icon = nextThemeIsDark ? "moon" : "sun";
    const easing = "cubic-bezier(0.65, 0, 0.35, 1)";

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        applyTheme();
        setThemeIcon(icon);
      });
    });

    transition.ready.then(
      () => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${startX}px ${startY}px)`,
              `circle(${radius}px at ${endX}px ${endY}px)`,
            ],
          },
          {
            duration: THEME_TRANSITION_DURATION_MS,
            easing,
            fill: "both",
            pseudoElement: "::view-transition-new(root)",
          },
        );

        document.documentElement.animate(
          [{ translate: "0px 0px" }, { translate: `${endX - startX}px ${endY - startY}px` }],
          {
            duration: THEME_TRANSITION_DURATION_MS,
            easing,
            fill: "both",
            pseudoElement: "::view-transition-new(theme-icon)",
          },
        );

        document.documentElement.animate(
          [
            { transform: "scale(0.6)", opacity: 0 },
            { transform: "scale(1)", opacity: 1, offset: 0.15 },
            { transform: "scale(1)", opacity: 1, offset: 0.7 },
            { transform: "scale(1)", opacity: 0 },
          ],
          {
            duration: THEME_TRANSITION_DURATION_MS,
            easing,
            fill: "both",
            pseudoElement: "::view-transition-new(theme-icon)",
          },
        );
      },
      () => undefined,
    );

    const clearIcon = () => setThemeIcon(null);
    transition.finished.then(clearIcon, clearIcon);
  }

  function dismissWelcomeToast() {
    if (welcomeToastTimer.current !== null) window.clearTimeout(welcomeToastTimer.current);
    setWelcomeToastState("closing");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setStatus("loading");
    try {
      const result = await apiRequest<{ notificationSent: boolean }>("/api/portfolio/contact", {
        method: "POST",
        body: Object.fromEntries(f),
      });
      form.reset();
      if (result.notificationSent) {
        toast.success(copy.contact.form.sent);
        setStatus("idle");
      } else {
        setStatus("saved");
      }
    } catch {
      setStatus("error");
    }
  }
  return (
    <div className="min-h-screen">
      {portfolio.isPending && <LoadingScreen message={copy.dataStatus.loading} />}
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3 xl:-ml-20">
            <a href="#accueil" className="flex items-center gap-3 text-lg font-medium">
              {photoSrc && (
                <img src={photoSrc} alt="" className="h-11 w-11 rounded-full border object-cover" />
              )}
              <span className="name-typeface">Théophile</span>
            </a>
          </div>
          <nav
            aria-label={copy.navigation.label}
            className="hidden gap-8 text-sm font-medium md:flex lg:gap-10"
          >
            {navigationItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => setActiveSection(id)}
                className={`border-b-2 pb-1 transition-colors ${activeSection === id ? "border-brand text-brand" : "border-transparent hover:border-brand hover:text-brand"} ${id === "contact" ? "xl:-mr-16" : ""}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            aria-label={mobileMenuOpen ? copy.navigation.closeMenu : copy.navigation.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Menu aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>
        <nav
          id="mobile-navigation"
          aria-label={copy.navigation.label}
          aria-hidden={!mobileMenuOpen}
          className={`${mobileMenuOpen ? "block" : "hidden"} border-t border-border px-6 py-3 md:hidden`}
        >
          <div className="mx-auto flex max-w-6xl flex-col">
            {navigationItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => {
                  setActiveSection(id);
                  setMobileMenuOpen(false);
                }}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${activeSection === id ? "bg-muted text-brand" : "text-foreground hover:bg-muted"}`}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </header>
      <FloatingLanguageSelector
        language={language}
        onChange={changeLanguage}
        labels={copy.languageSelector}
      />
      <Toaster position="bottom-right" />
      {welcomeToastState !== "hidden" && (
        <div
          role="status"
          aria-live="polite"
          onAnimationEnd={(event) => {
            if (welcomeToastState === "closing" && event.animationName === "welcome-toast-exit") {
              setWelcomeToastState("hidden");
            }
          }}
          className={`fixed left-4 right-4 top-20 z-[60] mx-auto flex w-fit items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-card-foreground shadow-lg sm:left-auto sm:right-6 sm:mx-0 ${welcomeToastState === "closing" ? "welcome-toast-exit" : "welcome-toast-enter"}`}
        >
          <span
            className={`welcome-wave ${welcomeToastState === "closing" ? "welcome-wave-stopped" : ""}`}
            aria-hidden="true"
          >
            👋
          </span>
          <span className="text-sm font-medium">{copy.toast.welcome}</span>
          <button
            type="button"
            onClick={dismissWelcomeToast}
            aria-label={copy.toast.close}
            className="ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={darkMode ? copy.theme.switchToLight : copy.theme.switchToDark}
        aria-pressed={darkMode}
        title={`${darkMode ? copy.theme.dark : copy.theme.light}`}
        className="theme-toggle fixed bottom-1 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-lg hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span key={darkMode ? "sun" : "moon"} className="theme-toggle__icon">
          {darkMode ? (
            <Sun aria-hidden="true" className="h-6 w-6 text-amber-500" />
          ) : (
            <Moon aria-hidden="true" className="h-6 w-6 text-indigo-600" />
          )}
        </span>
      </button>

      {themeIcon && (
        <div className="theme-transition-icon" aria-hidden="true">
          {themeIcon === "sun" ? (
            <Sun className="h-16 w-16 fill-amber-400 text-amber-500" />
          ) : (
            <Moon className="h-16 w-16 fill-indigo-200 text-indigo-200" />
          )}
        </div>
      )}
      <section
        id="accueil"
        className="page-rail relative isolate grid max-w-6xl scroll-mt-28 items-center gap-12 pb-10 pt-4 md:grid-cols-2"
      >
        <HeroNetwork />
        <div className="relative z-10">
          <h1 className="mt-6 text-5xl font-bold leading-tight md:text-6xl">
            <span className="hero-greeting">
              {Array.from(copy.hero.greeting).map((letter, index) =>
                letter === " " ? (
                  " "
                ) : (
                  <span
                    key={index}
                    className="hero-greeting__letter"
                    style={{ animationDelay: `${index * 45}ms` }}
                  >
                    {letter}
                  </span>
                ),
              )}
            </span>{" "}
            <span className="name-typeface block text-brand">Théophile RASOLOFOSON</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">{copy.hero.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["JavaScript", "TypeScript", "Vue", "React", "Node.js"].map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-1 font-medium text-brand">
            <MapPin className="h-5 w-5" /> {copy.hero.location}
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90"
            >
              {copy.hero.contact}
            </a>
            <a
              href={cv}
              download="CV-Theophile-Ras.pdf"
              className="rounded-lg border border-foreground px-6 py-3 font-medium hover:bg-muted"
            >
              {copy.hero.download}
            </a>
          </div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[34rem] xl:translate-x-20">
          <ProfileOrbit portraitAlt={copy.hero.portraitAlt} photoSrc={photoSrc} />
          <div className="card-soft absolute -bottom-5 right-0 md:-bottom-2 flex items-center gap-2 px-4 py-3 text-sm font-medium">
            {copy.hero.role}
          </div>
        </div>
      </section>
      <section
        id="competences"
        className={`skills-section relative isolate overflow-hidden bg-surface py-24 ${activeSection === "competences" ? "skills-section--active" : ""}`}
      >
        <div className="skills-section__backdrop" aria-hidden="true">
          <span className="skills-section__orb skills-section__orb--primary" />
          <span className="skills-section__orb skills-section__orb--secondary" />
        </div>
        <div className="relative z-10">
          <Title t={copy.skills.title} sub={copy.skills.subtitle} big />
          {portfolio.isPending && (
            <p role="status" className="page-rail text-muted-foreground">
              {copy.dataStatus.loading}
            </p>
          )}
          {portfolio.isError && !portfolio.data && (
            <div
              role="alert"
              className="page-rail flex flex-wrap items-center gap-4 text-muted-foreground"
            >
              <p>{copy.dataStatus.error}</p>
              <Button variant="outline" onClick={() => void portfolio.refetch()}>
                {copy.fallback.retry}
              </Button>
            </div>
          )}
          <div className="skills-section__grid page-rail grid max-w-7xl gap-8 md:grid-cols-3">
            {skillCategories.map(({ title, items }, index) => {
              const Icon = skillIcons[index] ?? LayoutTemplate;
              return (
                <div
                  key={title}
                  className="skills-section__card card-soft p-7 transition hover:-translate-y-1"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-4">
                    <div className="icon-tile">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-medium">{title}</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="experiences" className="py-24">
        <Title t={copy.experience.title} />
        <div className="page-rail relative max-w-7xl">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-brand/25 md:block" />
          <div className="space-y-12">
            {experienceEntries.map(({ year, company, role, description }, index) => (
              <div
                key={`${year}-${company}-${role}`}
                className="relative md:grid md:grid-cols-2 md:items-center"
              >
                <div
                  className={`relative ${index % 2 ? "md:col-start-2 md:pl-8 before:absolute before:left-0" : "md:pr-8 before:absolute before:right-0"} before:top-1/2 before:hidden before:w-8 before:border-t before:border-dashed before:border-brand/50 before:content-[''] md:before:block`}
                >
                  <span
                    className={`absolute top-1/2 z-10 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-background bg-brand shadow-[0_0_0_3px_var(--color-brand-soft)] md:block ${index % 2 ? "-left-1.5" : "-right-1.5"}`}
                  />
                  <div className="card-soft flex gap-5 p-7">
                    <div className="icon-tile shrink-0">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand">
                        {year}
                      </span>
                      <h3 className="mt-3 text-xl font-medium">{company}</h3>
                      <p className="font-medium text-brand">{role}</p>
                      <p className="mt-2 text-muted-foreground">{description}</p>
                    </div>
                  </div>
                </div>
                <div
                  className={`experience-diagram hidden md:block ${index % 2 ? "md:left-1/4" : "md:left-3/4"}`}
                  aria-hidden="true"
                >
                  <span className="experience-diagram__track experience-diagram__track--outer">
                    {experienceBadges.map(({ Icon, left, top }) => (
                      <span
                        key={`${left}-${top}`}
                        className="experience-diagram__badge"
                        style={{ left, top }}
                      >
                        <span>
                          <Icon />
                        </span>
                      </span>
                    ))}
                  </span>
                  <span className="experience-diagram__track experience-diagram__track--inner" />
                  <span className="experience-diagram__core">
                    <Code2 className="h-6 w-6" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projets" className="bg-surface py-24">
        <Title t={copy.projects.title} />
        <div className="page-rail grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const imageSrc = assetUrl(project.imageUrl);
            return (
              <article
                key={project.id}
                className="card-soft dark:bg-card group flex flex-col overflow-hidden transition hover:-translate-y-1"
              >
                <Link
                  to="/projets/$projectId"
                  params={{ projectId: String(project.id) }}
                  className="block aspect-[16/10] overflow-hidden bg-muted"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt=""
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-brand">
                      <Code2 className="h-10 w-10" />
                    </div>
                  )}
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-medium">{project.title}</h3>
                  <p className="mt-3 line-clamp-3 text-muted-foreground">{project.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {splitStack(project.stack).map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-brand/30 bg-brand-soft px-3 py-1 text-xs font-medium text-brand"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <Button asChild className="flex-1 bg-brand text-white hover:bg-brand/90">
                      <Link to="/projets/$projectId" params={{ projectId: String(project.id) }}>
                        {copy.projects.viewProject}
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                    {project.liveUrl && (
                      <Button asChild variant="outline" className="flex-1">
                        <a href={project.liveUrl} target="_blank" rel="noreferrer noopener">
                          <ExternalLink aria-hidden="true" />
                          {copy.projects.viewLiveProject}
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="education" className="py-24">
        <Title t={copy.education.title} />
        <div className="page-rail relative max-w-7xl">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-brand/25 md:block" />
          <div className="space-y-12">
            {educationEntries.map(({ degree, school, description, year }, index) => (
              <div key={degree} className="relative md:grid md:grid-cols-2 md:items-center">
                <div
                  className={`relative ${index % 2 ? "md:col-start-2 md:pl-8 before:absolute before:left-0" : "md:pr-8 before:absolute before:right-0"} before:top-1/2 before:hidden before:w-8 before:border-t before:border-dashed before:border-brand/50 before:content-[''] md:before:block`}
                >
                  <span
                    className={`absolute top-1/2 z-10 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-background bg-brand shadow-[0_0_0_3px_var(--color-brand-soft)] md:block ${index % 2 ? "-left-1.5" : "-right-1.5"}`}
                  />
                  <div className="card-soft flex gap-5 p-7">
                    <div className="icon-tile shrink-0">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand">
                        {year}
                      </span>
                      <h3 className="mt-3 text-xl font-medium">{degree}</h3>
                      <p className="font-medium text-brand">{school}</p>
                      <p className="mt-2 text-muted-foreground">{description}</p>
                    </div>
                  </div>
                </div>
                <div
                  className={`experience-diagram hidden md:block ${index % 2 ? "md:left-1/4" : "md:left-3/4"}`}
                  aria-hidden="true"
                >
                  <span className="experience-diagram__track experience-diagram__track--outer">
                    {educationBadges.map(({ Icon, left, top }) => (
                      <span
                        key={`${left}-${top}`}
                        className="experience-diagram__badge"
                        style={{ left, top }}
                      >
                        <span>
                          <Icon />
                        </span>
                      </span>
                    ))}
                  </span>
                  <span className="experience-diagram__track experience-diagram__track--inner" />
                  <span className="experience-diagram__core">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-surface py-24">
        <Title t={copy.contact.title} sub={copy.contact.subtitle} big />
        <div className="page-rail grid max-w-6xl gap-10 md:grid-cols-2">
          <div className="card-soft p-9">
            <img src={handshake} alt="" className="h-32 w-32 rounded-full object-cover" />
            <h3 className="name-typeface mt-5 text-2xl font-bold">RASOLOFOSON Théophile</h3>
            <p className="font-medium text-brand">{copy.contact.role}</p>
            <p className="mt-4 text-muted-foreground">{copy.contact.availability}</p>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5" /> +261 14 348 63
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5" />{" "}
                <a href="mailto:rasolofosontheophile43@gmail.com">
                  {copy.contact.professionalEmail}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5" />
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer noopener">
                  {copy.contact.whatsapp}
                </a>
              </li>
            </ul>
            <p className="mt-8 font-medium">{copy.contact.follow}</p>
            <div className="mt-3 flex gap-3">
              {socialLinks.map(({ Icon, href }, index) => (
                <a
                  key={copy.socialLabels[index]}
                  href={href}
                  aria-label={copy.socialLabels[index]}
                  target={href.startsWith("https://") ? "_blank" : undefined}
                  rel={href.startsWith("https://") ? "noreferrer noopener" : undefined}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-brand hover:bg-brand-soft"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <form className="card-soft space-y-5 p-9" onSubmit={onSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">
                {copy.contact.form.name}
                <input name="name" required maxLength={100} className="field" />
              </label>
              <label className="text-sm font-medium">
                {copy.contact.form.phone}
                <input name="phone" maxLength={30} className="field" />
              </label>
            </div>
            <label className="block text-sm font-medium">
              {copy.contact.form.email}
              <input name="email" type="email" maxLength={255} required className="field" />
            </label>
            <label className="block text-sm font-medium">
              {copy.contact.form.subject}
              <input name="subject" maxLength={200} className="field" />
            </label>
            <label className="block text-sm font-medium">
              {copy.contact.form.message}
              <textarea name="message" required maxLength={5000} rows={6} className="field" />
            </label>
            <button
              disabled={status === "loading"}
              className="w-full disabled:opacity-60 rounded-lg bg-primary py-3 font-medium text-primary-foreground hover:opacity-90"
            >
              {status === "loading" ? copy.contact.form.sending : copy.contact.form.submit}
            </button>

            {status === "saved" && (
              <p className="text-center text-sm text-destructive">{copy.contact.form.saved}</p>
            )}
            {status === "error" && (
              <p className="text-center text-sm text-destructive">{copy.contact.form.error}</p>
            )}
          </form>
        </div>
      </section>

      <footer className="bg-footer py-14 text-footer-foreground">
        <div className="page-rail grid max-w-6xl gap-10 md:grid-cols-3">
          <div>
            <h4 className="text-xl font-medium">{copy.footer.about}</h4>
            <p className="mt-4 text-sm opacity-80">{copy.footer.aboutDescription}</p>
            <p className="mt-4 text-xs opacity-60">{copy.footer.availability}</p>
          </div>
          <div>
            <h4 className="text-xl font-medium">{copy.footer.networks}</h4>
            <div className="mt-4 flex gap-3">
              {socialLinks.map(({ Icon, href }, index) => (
                <a
                  key={copy.socialLabels[index]}
                  href={href}
                  aria-label={copy.socialLabels[index]}
                  target={href.startsWith("https://") ? "_blank" : undefined}
                  rel={href.startsWith("https://") ? "noreferrer noopener" : undefined}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-footer-foreground/20 bg-footer-foreground/5 hover:bg-footer-foreground/15"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs opacity-60">{copy.footer.socialDescription}</p>
          </div>
          <div>
            <h4 className="text-xl font-medium">{copy.footer.contact}</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5" /> +261 14 348 63
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5" /> rasolofosontheophile43@gmail.com
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5" /> {copy.footer.location}
              </li>
            </ul>
          </div>
        </div>
        <p className="page-rail mt-12 max-w-6xl border-t border-footer-foreground/10 pt-6 text-center text-sm opacity-50">
          {copy.footer.copyright}
        </p>
      </footer>
    </div>
  );
}
