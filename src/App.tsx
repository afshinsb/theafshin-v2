import React, { useState, useRef, useEffect } from "react";
import {
  Shield,
  Server,
  Terminal,
  ArrowDown,
  Mail,
  MapPin,
  Github,
  Linkedin,
  Send,
  CheckCircle,
  AlertCircle,
  Code,
  GraduationCap,
  Sparkles,
  RefreshCw,
  Sun,
  Moon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";


import { ProjectGallery, ProjectShowcase } from "./components/ProjectShowcase";
import { EDUCATION, PERSONAL_INFO, WORK_EXPERIENCE, SKILL_CATEGORIES, SUGGESTED_QUESTIONS } from "./data";
import type { ChatMessage } from "./types";

const Markdown = React.lazy(() => import("react-markdown"));
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "";
const PUBLIC_EMAIL_LINK = `mailto:${PERSONAL_INFO.email}`;
const CHAT_WELCOME = "Ask about Afshin’s projects, engineering decisions, work history or education. I can share only reviewed professional information.";
const SKILL_ICONS = [Sparkles, Code, Shield, Server];

function TurnstileWidget({
  onVerify,
  enabled,
}: {
  onVerify: (token: string) => void;
  enabled: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || !containerRef.current) return;

    let widgetId = "";
    const interval = window.setInterval(() => {
      if (!containerRef.current || !window.turnstile || widgetId) return;
      widgetId = window.turnstile.render(containerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        size: containerRef.current.clientWidth < 300 ? "compact" : "flexible",
        callback: onVerify,
        theme: "auto",
      });
      window.clearInterval(interval);
    }, 250);

    return () => {
      window.clearInterval(interval);
      if (widgetId) window.turnstile?.remove(widgetId);
    };
  }, [enabled, onVerify]);

  if (!enabled) {
    return <div className="text-sm text-[var(--secondary)]">The form is unavailable. Please use the email link above.</div>;
  }

  return <div ref={containerRef} className="min-h-[65px]" />;
}

function safeMarkdownUrl(url: string) {
  const trimmed = url.trim();
  const protocolMatch = /^([a-z][a-z0-9+.-]*):/i.exec(trimmed);
  if (!protocolMatch) return trimmed;

  const protocol = protocolMatch[1].toLowerCase();
  return ["http", "https"].includes(protocol) || trimmed === PUBLIC_EMAIL_LINK ? trimmed : "";
}

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<"overview" | "chat" | "experience">("overview");

  // Theme Management
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return saved !== null ? saved === "dark" : true;
  });

  const toggleTheme = () => {
    setIsDarkMode(prev => {
      const next = !prev;
      localStorage.setItem("portfolio-theme", next ? "dark" : "light");
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? "dark" : "light";
    document.documentElement.style.colorScheme = isDarkMode ? "dark" : "light";
  }, [isDarkMode]);

  const t = {
    bg: isDarkMode ? "min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-400 transition-colors duration-200" : "min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-sky-100 selection:text-sky-900 transition-colors duration-200",
    header: isDarkMode ? "border-b border-zinc-800 bg-zinc-900/50 sticky top-0 z-50 backdrop-blur-md" : "border-b border-zinc-200 bg-white/90 sticky top-0 z-50 backdrop-blur-md shadow-xs",
    card: isDarkMode ? "border border-zinc-800 bg-linear-to-b from-zinc-900 to-zinc-950" : "border border-zinc-200 bg-linear-to-b from-white to-zinc-100/70 shadow-xs",
    smallCard: isDarkMode ? "bg-zinc-900/50 border border-zinc-800" : "bg-white border border-zinc-200/60 shadow-2xs",
    subCardOverlay: isDarkMode ? "bg-zinc-950/95 border-emerald-500/30" : "bg-white/98 border-sky-300/30 shadow-md",
    textMuted: isDarkMode ? "text-zinc-400" : "text-zinc-600",
    textTitle: isDarkMode ? "text-white" : "text-zinc-900",
    badge: isDarkMode ? "bg-zinc-800 text-zinc-300 border border-zinc-700/60" : "bg-zinc-100 text-zinc-800 border border-zinc-300/75",
    tabBg: isDarkMode ? "bg-zinc-950 p-1 border border-zinc-800" : "bg-zinc-200/90 p-1 border border-zinc-300/85",
    input: isDarkMode ? "bg-zinc-950 border border-zinc-800 focus:border-zinc-700 text-zinc-200" : "bg-white border border-zinc-300 focus:border-sky-500 text-zinc-900 focus:ring-1 focus:ring-sky-500",
    bullet: isDarkMode ? "text-emerald-500" : "text-[#0284c7]",
    divider: isDarkMode ? "bg-zinc-800" : "bg-zinc-200",
    btnSec: isDarkMode ? "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800" : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-300",
    tabAct: isDarkMode ? "bg-zinc-800 text-white border-zinc-700" : "bg-white text-zinc-900 border-zinc-300/80 shadow-xs",
    tabInact: isDarkMode ? "text-zinc-400 hover:text-zinc-200" : "text-zinc-500 hover:text-zinc-900",

    // Responsive Accents
    iconAccent: isDarkMode ? "text-emerald-500" : "text-[#0284c7]",
    subTextAccent: isDarkMode ? "text-emerald-400" : "text-[#0284c7] font-semibold",
    textLinkHover: isDarkMode ? "hover:text-emerald-400" : "hover:text-sky-700",
    pinger: isDarkMode ? "bg-emerald-500" : "bg-[#0284c7]",
  };

  // AI Chat States
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      text: CHAT_WELCOME,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const chatInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [contactForm, setContactForm] = useState({ name: "", email: "", company: "", message: "", website: "" });
  const [contactStatus, setContactStatus] = useState<"idle" | "success" | "error">("idle");
  const [contactError, setContactError] = useState("");
  const [isContactSubmitting, setIsContactSubmitting] = useState(false);
  const [contactTurnstileToken, setContactTurnstileToken] = useState("");

  useEffect(() => {
    if (TURNSTILE_SITE_KEY && !document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  }, []);

  // Autoscroll Chat
  useEffect(() => {
    const list = chatEndRef.current?.parentElement;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isAiTyping]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (activeTab !== "overview") setContactTurnstileToken("");
  }, [activeTab]);

  const openChat = () => {
    setActiveTab("chat");
    chatInputRef.current?.focus();
  };

  // Handle Send Chat
  const handleSendChat = async (textToSend?: string) => {
    if (isAiTyping) return;

    const rawMsg = textToSend || inputText;
    if (!rawMsg.trim()) return;

    if (textToSend) {
      chatInputRef.current?.scrollIntoView({ block: "nearest" });
    } else {
      chatInputRef.current?.focus();
    }

    if (rawMsg.trim().length > 700) {
      const validationMessage: ChatMessage = {
        id: Math.random().toString(),
        sender: "ai",
        text: "Please keep questions under 700 characters.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, validationMessage]);
      return;
    }

    if (!textToSend) setInputText("");

    const userMessage: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: rawMsg,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsAiTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: rawMsg
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "The AI chat is temporarily unavailable.");
      }
      
      const botMessage: ChatMessage = {
        id: Math.random().toString(),
        sender: "ai",
        text: data.text || `You can reach Afshin through the contact form or at [${PERSONAL_INFO.email}](${PUBLIC_EMAIL_LINK}).`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages((prev) => [...prev, botMessage]);
    } catch (err: any) {
      const errorMessage: ChatMessage = {
        id: Math.random().toString(),
        sender: "ai",
        text: `${err?.message || "The AI chat is temporarily unavailable."}\n\nFor professional inquiries, email [${PERSONAL_INFO.email}](${PUBLIC_EMAIL_LINK}).`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsAiTyping(false);
    }
  };

  // Send contact form through the server-side email endpoint.
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsContactSubmitting(true);
    setContactStatus("idle");
    setContactError("");

    if (!contactTurnstileToken) {
      setContactStatus("error");
      setContactError("Please complete the verification before sending.");
      setIsContactSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...contactForm, turnstileToken: contactTurnstileToken }),
      });
      const responseText = await response.text();
      let data: { error?: string; ok?: boolean } = {};
      const contentType = response.headers.get("content-type") || "";

      if (responseText.trim()) {
        try {
          data = JSON.parse(responseText);
        } catch {
          const isHtmlFallback = responseText.trimStart().toLowerCase().startsWith("<!doctype")
            || contentType.toLowerCase().includes("text/html");
          console.warn("contact_api_unreadable_response", {
            status: response.status,
            contentType,
            htmlFallback: isHtmlFallback,
          });
          throw new Error(isHtmlFallback
            ? "Contact API route is not available in this deployment."
            : "Contact API returned an unreadable response.");
        }
      }

      if (!response.ok) {
        console.warn("contact_api_error_response", {
          status: response.status,
          contentType,
          body: data,
        });
        throw new Error(data.error || "Unable to send the message.");
      }

      setContactStatus("success");
      setContactForm({ name: "", email: "", company: "", message: "", website: "" });
    } catch (err: any) {
      setContactStatus("error");
      setContactError(err.message || "Unable to send the message.");
    } finally {
      setContactTurnstileToken("");
      window.turnstile?.reset();
      setIsContactSubmitting(false);
    }
  };

  return (
    <div className={t.bg + " flex flex-col"}>
      
      {/* Structural Minimal Top Navbar */}
      <header className={t.header}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          <div className="flex min-w-0 items-center space-x-3">
            <div className={"h-10 w-10 shrink-0 rounded-lg border flex items-center justify-center font-mono " + 
              (isDarkMode 
                ? "bg-emerald-950/80 border-emerald-800/60 text-emerald-400" 
                : "bg-cyan-50 border border-cyan-200 text-[#0284c7] font-semibold text-base")}>
              <Terminal className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className={"truncate whitespace-nowrap text-sm sm:text-lg font-semibold tracking-tight font-sans " + t.textTitle}>{PERSONAL_INFO.name.toUpperCase()}</div>
              <span className="hidden text-xs text-[var(--secondary)] font-mono sm:flex min-w-0 items-center gap-1.5 leading-none">
                <span className={"h-2 w-2 shrink-0 rounded-full inline-block animate-pulse " + (isDarkMode ? "bg-emerald-500" : "bg-[#0284c7]")}></span>
                <span>Software Developer</span>
              </span>
            </div>
          </div>

          {/* Desktop Tabs */}
          <nav className={"hidden lg:flex space-x-1 p-1 rounded-lg " + t.tabBg}>
            <button 
              id="tab-overview"
              onClick={() => setActiveTab("overview")} 
              className={"px-4 py-1.5 text-xs font-medium rounded-md transition " + (activeTab === "overview" ? t.tabAct : t.tabInact)}
            >
              Overview
            </button>
            <button 
              id="tab-experience"
              onClick={() => setActiveTab("experience")} 
              className={"px-4 py-1.5 text-xs font-medium rounded-md transition " + (activeTab === "experience" ? t.tabAct : t.tabInact)}
            >
              Experience
            </button>
            <button 
              id="tab-chat"
              onClick={openChat}
              className={"px-4 py-1.5 text-xs font-medium rounded-md transition flex items-center gap-1.5 " + (activeTab === "chat" ? t.tabAct : t.tabInact)}
            >
              <Sparkles className={"h-3 w-3 " + t.iconAccent} /> Recruiter Q&A
            </button>
          </nav>

          {/* Contact Fast-link panel & Theme Toggle */}
          <div className="flex shrink-0 items-center space-x-1.5 sm:space-x-2">
            <button 
              id="theme-toggle"
              onClick={toggleTheme}
              className={"p-1.5 sm:p-2 rounded-lg border transition cursor-pointer " + (isDarkMode ? "text-zinc-400 border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 hover:text-zinc-200" : "text-zinc-500 border-zinc-300 bg-zinc-100 hover:bg-zinc-200 hover:text-zinc-800")}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a 
              id="link-email"
              href={PUBLIC_EMAIL_LINK}
              className={"p-1.5 sm:p-2 rounded-lg border transition " + (isDarkMode ? "text-zinc-400 border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 hover:text-white" : "text-zinc-600 border-zinc-300 bg-zinc-100/80 hover:bg-zinc-200 hover:text-zinc-950")} 
              title={`Email ${PERSONAL_INFO.email}`}
            >
              <Mail className="h-4 w-4" />
            </a>
            <a 
              id="link-github"
              href={PERSONAL_INFO.github} 
              target="_blank" 
              referrerPolicy="no-referrer" 
              className={"p-1.5 sm:p-2 rounded-lg border transition " + (isDarkMode ? "text-zinc-400 border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 hover:text-white" : "text-zinc-600 border-zinc-300 bg-zinc-100/80 hover:bg-zinc-200 hover:text-zinc-950")}
              title="GitHub Profile"
            >
              <Github className="h-4 w-4" />
            </a>
            <a 
              id="link-linkedin"
              href={PERSONAL_INFO.linkedin} 
              target="_blank" 
              referrerPolicy="no-referrer" 
              className={"p-1.5 sm:p-2 rounded-lg border transition " + (isDarkMode ? "text-zinc-400 border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 hover:text-white" : "text-zinc-600 border-zinc-300 bg-zinc-100/80 hover:bg-zinc-200 hover:text-zinc-950")}
              title="LinkedIn Profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>

        </div>

        {/* Mobile Navigation Bar */}
        <div className={"lg:hidden flex space-x-1 justify-around px-2 py-2 border-t border-b " + (isDarkMode ? "bg-zinc-900 border-zinc-800 text-zinc-300" : "bg-zinc-200 border-zinc-300 text-zinc-800")}>
          <button onClick={() => setActiveTab("overview")} className={"flex-1 py-1 text-center text-[10px] uppercase font-mono tracking-wider " + (activeTab === "overview" ? t.tabAct + " rounded" : t.tabInact)}>
            Overview
          </button>
          <button onClick={() => setActiveTab("experience")} className={"flex-1 py-1 text-center text-[10px] uppercase font-mono tracking-wider " + (activeTab === "experience" ? t.tabAct + " rounded" : t.tabInact)}>
            Experience
          </button>
          <button onClick={openChat} className={"flex-1 py-1 text-center text-[10px] uppercase font-mono tracking-wider flex justify-center items-center gap-0.5 " + (activeTab === "chat" ? t.tabAct + " rounded" : t.tabInact)}>
            <Sparkles className={"h-2 w-2 " + t.iconAccent} /> Q&A
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        
        {activeTab === "overview" && (
          <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 pt-2 sm:pt-7 pb-10 sm:pb-14">
            <div>
              <p className="eyebrow mb-3">{PERSONAL_INFO.title}</p>
              <h1 className={"text-5xl sm:text-6xl xl:text-7xl font-semibold tracking-tight " + t.textTitle}>{PERSONAL_INFO.name}</h1>
              <p className="mt-4 text-lg sm:text-xl leading-snug font-medium">Applied AI, backend engineering, security and infrastructure</p>
              <p className={"mt-4 max-w-xl leading-relaxed " + t.textMuted}>{PERSONAL_INFO.summary}</p>
              <p className={"mt-4 flex items-center gap-2 text-sm " + t.textMuted}><MapPin size={15} />{PERSONAL_INFO.market}</p>
              <div className="flex flex-wrap items-center gap-3 mt-7 text-sm">
                <a href="#projects" className="primary-action flex items-center gap-2">View projects <ArrowDown size={15}/></a>
                <button onClick={openChat} className={"px-3 py-2 rounded-lg flex items-center gap-2 " + t.btnSec}><Sparkles size={15} /> <span><span className="hidden min-[370px]:inline">Recruiter </span>Q&amp;A</span></button>
                <a href="#contact" className="hidden sm:inline underline underline-offset-4">Contact</a>
              </div>
            </div>
            <ProjectShowcase />
          </section>
        )}

        <AnimatePresence mode="wait">
          {/* Overview Content */}
          {activeTab === "overview" && (
            <motion.div 
              id="content-overview"
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <ProjectGallery />

              {/* Skill Matrix Segment */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold tracking-tight">Technical skills</h2>
                  <div className={"h-px flex-1 ml-4 " + t.divider}></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                  {SKILL_CATEGORIES.map((cat, idx) => {
                    const Icon = SKILL_ICONS[idx];
                    return (
                    <div key={cat.title} className={t.smallCard + " p-5 rounded-xl transition duration-200 " + (isDarkMode ? "hover:border-emerald-500/50" : "hover:border-[#0284c7]/40")}>
                      <div className="flex items-center gap-2 mb-3">
                        <Icon className={"h-4 w-4 " + t.iconAccent} />
                        <h3 className={"text-sm font-semibold " + t.textTitle}>{cat.title}</h3>
                      </div>
                      <ul className="space-y-1.5 text-xs">
                        {cat.skills.map((skill, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-1.5">
                            <span className={t.bullet + " mt-0.5"}>•</span>
                            <span className={t.textMuted}>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    );
                  })}
                </div>
              </div>

              <section id="contact" className="scroll-mt-32 grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 space-y-4">
                  <h2 className="text-2xl font-semibold tracking-tight">Get in touch</h2>
                  <p className={"max-w-sm text-sm leading-relaxed " + t.textMuted}>
                    I’m interested in roles building AI tools, integrating services, improving security or automating infrastructure.
                    Send a short note about your team and the problem you’re working on.
                  </p>
                  <button className={"text-sm font-semibold hover:underline " + t.subTextAccent} onClick={() => setActiveTab("experience")}>
                    View experience and education →
                  </button>
                </div>
                <div className="lg:col-span-7 min-w-0">
                  <div className={"p-5 rounded-xl space-y-4 relative " + t.smallCard}>
                    <h4 className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                      <span className={"h-1.5 w-1.5 rounded-full inline-block animate-ping " + t.pinger}></span>
                      Send Hiring Inquiry
                    </h4>
                    <a href={PUBLIC_EMAIL_LINK} className={"inline-block text-sm hover:underline " + t.subTextAccent}>{PERSONAL_INFO.email}</a>
                    
                    <form onSubmit={handleContactSubmit} className="space-y-3.5">
                      <div>
                        <label htmlFor="contact-name" className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Name</label>
                        <input 
                          id="contact-name"
                          type="text" 
                          required
                          maxLength={80}
                          value={contactForm.name}
                          onChange={(e) => {
                            setContactStatus("idle");
                            setContactForm({ ...contactForm, name: e.target.value });
                          }}
                          className={"w-full border rounded px-3 py-2 text-xs transition " + t.input} 
                          placeholder="Your name"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="contact-email" className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Email</label>
                          <input 
                            id="contact-email"
                            type="email" 
                            required
                            maxLength={120}
                            value={contactForm.email}
                            onChange={(e) => {
                              setContactStatus("idle");
                              setContactForm({ ...contactForm, email: e.target.value });
                            }}
                            className={"w-full border rounded px-3 py-2 text-xs transition " + t.input} 
                            placeholder="Your work email"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-company" className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Company</label>
                          <input 
                            id="contact-company"
                            type="text" 
                            maxLength={120}
                            value={contactForm.company}
                            onChange={(e) => {
                              setContactStatus("idle");
                              setContactForm({ ...contactForm, company: e.target.value });
                            }}
                            className={"w-full border rounded px-3 py-2 text-xs transition " + t.input} 
                            placeholder="Company name"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="block text-[10px] font-mono text-zinc-500 uppercase mb-1">Message</label>
                        <textarea 
                          id="contact-message"
                          rows={3}
                          required
                          maxLength={1500}
                          value={contactForm.message}
                          onChange={(e) => {
                            setContactStatus("idle");
                            setContactForm({ ...contactForm, message: e.target.value });
                          }}
                          className={"w-full border rounded px-3 py-2 text-xs transition resize-none " + t.input} 
                          placeholder="Tell me about the role or what you would like to discuss..."
                        ></textarea>
                      </div>

                      <div className="hidden" aria-hidden="true">
                        <label>
                          Website
                          <input
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            value={contactForm.website}
                            onChange={(e) => setContactForm({ ...contactForm, website: e.target.value })}
                          />
                        </label>
                      </div>

                      <TurnstileWidget onVerify={setContactTurnstileToken} enabled={Boolean(TURNSTILE_SITE_KEY)} />

                      <p className={"text-[10px] leading-relaxed " + t.textMuted}>
                        To prevent abuse, this form may use basic technical metadata such as IP address, request timing, and verification status.
                      </p>

                      <button 
                        type="submit" 
                        disabled={isContactSubmitting || !contactTurnstileToken}
                        className={"w-full py-2.5 rounded text-xs font-mono transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 " + (isDarkMode ? "bg-zinc-800 hover:bg-zinc-800 text-white border border-zinc-700/60" : "bg-[#0284c7] hover:bg-[#0369a1] text-white shadow-xs")}
                      >
                        {isContactSubmitting ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                        {isContactSubmitting ? "Sending..." : "Send Hiring Inquiry"}
                      </button>
                    </form>

                    <AnimatePresence>
                      {contactStatus === "success" && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className={"absolute inset-0 flex flex-col items-center justify-center p-4 rounded-xl text-center space-y-2 border " + t.subCardOverlay}
                        >
                          <CheckCircle className={"h-8 w-8 " + t.iconAccent} />
                          <h5 className={"text-sm font-semibold " + t.textTitle}>Message Sent</h5>
                          <p className={"text-xs max-w-xs leading-relaxed " + t.textMuted}>
                            Your inquiry has been sent. You can also reach Afshin at <a href={PUBLIC_EMAIL_LINK} className="underline">{PERSONAL_INFO.email}</a>.
                          </p>
                          <button
                            type="button"
                            onClick={() => setContactStatus("idle")}
                            className={"px-3 py-1.5 rounded text-[10px] font-mono border " + t.btnSec}
                          >
                            Close
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {contactStatus === "error" && (
                      <div className={"p-3 rounded border text-xs leading-relaxed " + (isDarkMode ? "bg-rose-950/20 border-rose-900/50 text-rose-300" : "bg-rose-50 border-rose-200 text-rose-700")}>
                        {contactError}
                      </div>
                    )}
                  </div>
                </div>

              </section>

            </motion.div>
          )}

           {/* AI Chat View */}
          {activeTab === "chat" && (
            <motion.div 
              id="content-chat"
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:h-[calc(100dvh-12rem)] lg:min-h-[560px]"
            >
              {/* Suggestion Sidebar panel */}
              <div className={"order-2 lg:order-1 lg:col-span-4 lg:overflow-y-auto p-5 rounded-xl flex flex-col justify-between space-y-4 " + t.smallCard}>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className={"h-4.5 w-4.5 " + t.iconAccent} />
                    <h3 className={"text-sm font-semibold " + t.textTitle}>Ask About Afshin</h3>
                  </div>
                  <p className={"text-xs leading-relaxed mb-6 " + t.textMuted}>
                    Each question stands alone. Please leave out personal details. Custom questions may be sent to OpenAI for topic selection.
                  </p>

                    <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-2">Suggested Questions</h4>
                  <div className="space-y-2">
                    {Object.values(SUGGESTED_QUESTIONS).map((q, qidx) => (
                      <button
                        key={qidx}
                        onClick={() => handleSendChat(q)}
                        disabled={isAiTyping}
                        className={"w-full text-left p-2.5 text-xs font-sans border rounded-lg transition duration-150 flex items-center justify-between cursor-pointer disabled:opacity-50 " + t.input}
                      >
                        <span>{q}</span>
                        <Send className={"h-2.5 w-2.5 text-zinc-500 transition " + t.textLinkHover} />
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Central Chat Node */}
              <div className={"order-1 lg:order-2 lg:col-span-8 flex h-[65dvh] min-h-[390px] flex-col rounded-xl overflow-hidden border lg:h-auto lg:min-h-0 " + (isDarkMode ? "bg-zinc-900/20 border-zinc-800" : "bg-white border-zinc-200 shadow-sm")}>
                
                {/* Chat Panel Header */}
                <div className={"px-4 py-3 border-b flex items-center justify-between " + (isDarkMode ? "bg-zinc-900/50 border-zinc-800/60" : "bg-zinc-100 border-zinc-200")}>
                  <div className="flex items-center space-x-2.5">
                    <div className={"h-2.5 w-2.5 rounded-full animate-pulse " + (isDarkMode ? "bg-emerald-500" : "bg-[#0284c7]")}></div>
                    <span className={"text-xs font-mono uppercase tracking-wider " + (isDarkMode ? "text-zinc-300" : "text-zinc-700")}>Recruiter Q&A</span>
                  </div>
                  <button 
                    onClick={() => setMessages([
                      {
                        id: "welcome",
                        sender: "ai",
                        text: CHAT_WELCOME,
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      }
                    ])}
                    className={"p-1 px-2 text-[10px] uppercase font-mono rounded border transition cursor-pointer " + t.btnSec}
                  >
                    Clear Chat
                  </button>
                </div>

                {/* Messages Hub */}
                <div role="log" aria-label="Conversation" className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((m) => (
                    <div 
                      key={m.id} 
                      className={"flex " + (m.sender === "user" ? "justify-end" : "justify-start")}
                    >
                      <div className={"max-w-[85%] rounded-xl px-4 py-3 text-xs leading-relaxed " + (
                        m.sender === "user" 
                          ? (isDarkMode ? "bg-zinc-800 text-white" : "bg-[#0284c7] text-white") 
                          : (isDarkMode ? "bg-zinc-900/60 text-zinc-300 border border-zinc-800" : "bg-zinc-100/90 text-zinc-900 border border-zinc-200") + " select-text"
                      )}>
                        
                        <div className={"font-mono text-[9px] mb-1 leading-none uppercase tracking-wider " + (m.sender === "user" ? (isDarkMode ? "text-zinc-400" : "text-sky-100") : "text-zinc-500")}>
                          {m.sender === "user" ? "You" : "Portfolio Assistant"} • {m.timestamp}
                        </div>
                        
                        {m.sender === "user" ? (
                          <p className="whitespace-pre-wrap break-words">{m.text}</p>
                        ) : (
                          <div className="markdown-body select-text">
                            <React.Suspense fallback={<p>{m.text}</p>}>
                              <Markdown urlTransform={safeMarkdownUrl}>{m.text}</Markdown>
                            </React.Suspense>
                          </div>
                        )}

                      </div>
                    </div>
                  ))}

                  {isAiTyping && (
                    <div className="flex justify-start">
                      <div className={"rounded-xl px-4 py-3 text-xs border flex items-center space-x-2 " + (isDarkMode ? "bg-zinc-900/30 text-zinc-400 border-zinc-800/60" : "bg-zinc-100 text-zinc-700 border-zinc-200")}>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase">Finding an answer</span>
                        <span className="flex space-x-1">
                          <span className={"h-1.5 w-1.5 rounded-full animate-bounce " + t.pinger} style={{ animationDelay: '0ms' }}></span>
                          <span className={"h-1.5 w-1.5 rounded-full animate-bounce " + t.pinger} style={{ animationDelay: '150ms' }}></span>
                          <span className={"h-1.5 w-1.5 rounded-full animate-bounce " + t.pinger} style={{ animationDelay: '300ms' }}></span>
                        </span>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Bottom Input Area */}
                <div className={"p-3.5 border-t " + (isDarkMode ? "bg-zinc-900/40 border-zinc-800" : "bg-zinc-100/90 border-zinc-200")}>
                  <form
                    className="flex space-x-2"
                    onSubmit={(event) => {
                      event.preventDefault();
                      void handleSendChat();
                    }}
                  >
                    <input 
                      ref={chatInputRef}
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      enterKeyHint="send"
                      maxLength={700}
                      className={"chat-question min-w-0 flex-1 border rounded px-3 py-2 text-xs transition focus:outline-hidden " + t.input}
                      aria-label="Question"
                      placeholder="Ask about projects, skills or experience"
                    />
                    <button 
                      type="submit"
                      disabled={isAiTyping || !inputText.trim()}
                      aria-label="Send question"
                      className={"p-2 px-3.5 rounded text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50 " + 
                        (isDarkMode 
                          ? "bg-emerald-500 hover:bg-emerald-400 text-zinc-950" 
                          : "bg-[#0284c7] hover:bg-[#0369a1] text-white")}
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                </div>

              </div>
            </motion.div>
          )}

          {/* Career Path Timeline */}
          {activeTab === "experience" && (
            <motion.div 
              id="content-experience"
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <aside className="lg:col-span-4 space-y-5 order-last lg:order-first">
                <h2 className="text-lg font-semibold">Education</h2>
                {EDUCATION.map(({degree,institution,period,focus}) => (
                  <article className={"p-5 rounded-xl space-y-2 " + t.smallCard} key={degree}>
                    <GraduationCap className={t.iconAccent} size={21}/>
                    <h3 className="font-semibold text-base">{degree}</h3>
                    <p className="text-sm text-[var(--accent)]">{institution} · {period}</p>
                    {focus && <p className={"text-sm leading-relaxed " + t.textMuted}>{focus}</p>}
                  </article>
                ))}
                <button onClick={openChat} className="primary-action text-sm">Ask about experience</button>
              </aside>

              {/* Dynamic work history timelining */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Professional experience</h2>
                </div>

                <div className={"space-y-8 relative before:absolute before:inset-y-0 before:left-3.5 before:w-px " + (isDarkMode ? "before:bg-zinc-800" : "before:bg-zinc-400")}>
                  {WORK_EXPERIENCE.map((job) => (
                    <div key={job.id} className="relative pl-10 group">
                      
                      {/* Timeline Node Selector */}
                      <span className={"absolute left-1.5 top-1.5 h-4 w-4 rounded-full border flex items-center justify-center transition group-hover:scale-110 duration-200 " + (isDarkMode ? "bg-zinc-950 border-emerald-500 group-hover:bg-emerald-500" : "bg-white border-sky-500 group-hover:bg-[#0284c7]")}>
                        <span className={"h-1.5 w-1.5 rounded-full transition " + (isDarkMode ? "bg-emerald-500 group-hover:bg-zinc-950" : "bg-[#0284c7] group-hover:bg-white")}></span>
                      </span>

                      <div className={t.smallCard + " p-5 rounded-xl space-y-3 transition " + (isDarkMode ? "hover:border-emerald-500/50" : "hover:border-sky-500/40")}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h4 className={"text-base font-semibold " + t.textTitle}>{job.role}</h4>
                            <p className={"text-xs font-mono " + t.subTextAccent}>{job.company}</p>
                          </div>
                          <span className={"px-2.5 py-1 text-xs font-mono font-medium rounded-md border " + t.badge}>
                            {job.period}
                          </span>
                        </div>

                        <ul className="space-y-2 text-sm">
                          {job.bullets.map((bullet, bidx) => (
                            <li key={bidx} className="flex items-start gap-1.5">
                              <span className={t.bullet + " font-mono leading-none mt-1"}>•</span>
                              <span className={"leading-relaxed " + t.textMuted}>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* Modern Professional Footer */}
      <footer className={"mt-auto border-t " + (isDarkMode ? "bg-zinc-950 border-zinc-900 text-zinc-500" : "bg-zinc-100 border-zinc-200 text-zinc-600")}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-xs">
          <div className="flex flex-col gap-2 text-center text-[11px] font-mono sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</span>
            <a href={PUBLIC_EMAIL_LINK} className="hover:underline">{PERSONAL_INFO.email}</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

