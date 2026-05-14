"use client";

import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Star,
  ArrowRight,
  Shield,
  Zap,
  Mic,
  FileText,
  Calendar,
  BarChart,
  Brain,
  Users,
  Menu,
  X,
  Heart,
  Lock,
  Globe,
  Database,
  Server,
  Terminal,
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="relative font-sans text-slate-700 antialiased bg-white">
      {/* 11. Animated Navbar Blur on Scroll */}
      <header className="fixed top-0 z-50 w-full border-b border-slate-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
              <Brain className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-[#0a1128] tracking-tight">
              MindPractice
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-[#0a1128] transition-colors">Features</a>
            <a href="#dashboard" className="text-sm font-medium text-slate-600 hover:text-[#0a1128] transition-colors">Dashboard</a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-[#0a1128] transition-colors">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-[#0a1128] transition-colors">FAQ</a>
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <button className="text-sm font-medium text-slate-600 hover:text-[#0a1128] transition-colors">
              Log in
            </button>
            <button className="rounded-full bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 hover:-translate-y-0.5">
              Start Free Trial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-600 p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-b border-slate-100 bg-white p-6 md:hidden shadow-xl">
            <nav className="flex flex-col gap-4">
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#dashboard" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Dashboard</a>
              <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Pricing</a>
              <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">FAQ</a>
              <hr className="border-slate-100" />
              <button className="text-left text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Log in</button>
              <button className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors w-full shadow-lg shadow-blue-600/20">
                Start Free Trial
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="pt-16">
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white text-slate-900">
          {/* Background Gradients & Orbs */}
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-30"></div>
          <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl opacity-50"></div>
          <div className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-indigo-400/10 blur-3xl opacity-50"></div>
          
          <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16 grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="flex flex-col items-start gap-8 max-w-xl animate-slide-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-4 py-1.5 backdrop-blur-md">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">AI for Mental Health</span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-[#0a1128] leading-[1.1]">
                AI-Powered Clinical Documentation
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-md">
                Automate therapy notes, transcription, and workflows with secure AI. Focus on your patients, not paperwork.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <button className="rounded-full bg-blue-600 px-8 py-3.5 text-base font-semibold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                  Start Free Trial <ArrowRight className="h-4 w-4" />
                </button>
                <button className="rounded-full bg-transparent border border-[#0a1128]/20 px-8 py-3.5 text-base font-semibold text-[#0a1128] hover:bg-[#0a1128]/5 transition-all flex items-center justify-center gap-2">
                  Book Demo
                </button>
              </div>
            </div>

            {/* Dashboard Mockup */}
            <div className="relative lg:h-[500px] flex items-center justify-center animate-slide-up" style={{ animationDelay: '200ms' }}>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl opacity-20 blur-2xl"></div>
              
              {/* Wrapper for floating animation */}
              <div className="w-full max-w-xl animate-float">
                {/* Premium Glassmorphism Card with 3D Tilt */}
                <div className="relative border border-slate-200/60 rounded-2xl bg-white backdrop-blur-xl p-6 shadow-2xl w-full overflow-hidden" style={{ transform: 'perspective(1000px) rotateX(5deg) rotateY(-5deg)', transformStyle: 'preserve-3d' }}>
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
                  
                  {/* Mockup Header */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-500"></div>
                      <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                      <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-xs font-medium text-slate-600">Client Session: John Doe</span>
                    <div className="w-8"></div>
                  </div>

                  {/* Mockup Content */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="col-span-1 sm:col-span-2 space-y-4">
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 backdrop-blur-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></div>
                          <span className="text-xs font-medium text-slate-600">Live Transcript</span>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">"...and that's when I feel the most anxious, especially when I'm at work."</p>
                      </div>
                      
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 backdrop-blur-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <Brain className="h-4 w-4 text-blue-600" />
                          <span className="text-xs font-medium text-slate-600">AI Generated SOAP Note</span>
                        </div>
                        <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
                          <p><strong className="text-blue-600 font-medium">S:</strong> Client reports increased anxiety during work.</p>
                          <p><strong className="text-blue-600 font-medium">O:</strong> Client appeared visibly tense.</p>
                          <p><strong className="text-blue-600 font-medium">A:</strong> Social anxiety symptoms appearing.</p>
                          <p><strong className="text-blue-600 font-medium">P:</strong> Continue CBT techniques.</p>
                        </div>
                      </div>
                    </div>

                    <div className="col-span-1 space-y-4">
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center text-center backdrop-blur-sm h-[100px]">
                        <span className="text-xs text-slate-500 mb-1">Stress Level</span>
                        <span className="text-2xl font-bold text-red-600">High</span>
                      </div>
                      
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 backdrop-blur-sm flex-1">
                        <span className="text-xs font-medium text-slate-600 mb-2 block">Key Topics</span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">Work</span>
                          <span className="text-[10px] bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">Anxiety</span>
                          <span className="text-[10px] bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">CBT</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Trusted By Section */}
        <section className="bg-white py-12 border-b border-slate-100">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <p className="text-center text-sm font-medium uppercase tracking-wider text-slate-400 mb-8">
              Trusted by leading therapy practices and clinics
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale contrast-200">
              <div className="flex items-center gap-2 text-xl font-bold text-slate-600"><Heart className="h-6 w-6 text-slate-500" /> TherapyGroup</div>
              <div className="flex items-center gap-2 text-xl font-bold text-slate-600"><Brain className="h-6 w-6 text-slate-500" /> MindCenter</div>
              <div className="flex items-center gap-2 text-xl font-bold text-slate-600"><Zap className="h-6 w-6 text-slate-500" /> HealingAI</div>
              <div className="flex items-center gap-2 text-xl font-bold text-slate-600"><Shield className="h-6 w-6 text-slate-500" /> SecureCare</div>
            </div>
          </div>
        </section>

        {/* 3. Features Section */}
        <section id="features" className="py-24 bg-gradient-to-b from-white to-slate-50">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-bold uppercase tracking-wider text-blue-600">Features</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Everything You Need to Streamline Your Practice
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                MindPractice combines cutting-edge AI with a deep understanding of mental health workflows.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature Cards */}
              {[
                { icon: <Mic />, title: "Real-Time Transcription", desc: "Accurate, real-time audio transcription tailored for therapeutic terminology." },
                { icon: <FileText />, title: "SOAP & DAP Notes", desc: "Instantly generate structured SOAP or DAP clinical notes from your session audio." },
                { icon: <Zap />, title: "AI Session Summaries", desc: "Get concise summaries of key talking points, emotional shifts, and milestones." },
                { icon: <Calendar />, title: "Smart Scheduling", desc: "AI-driven reminders and scheduling that integrates with your existing calendar." },
                { icon: <BarChart />, title: "Therapist Dashboard", desc: "Track client progress, visualize session trends, and manage your entire practice." },
                { icon: <Lock />, title: "Secure & HIPAA-Ready", desc: "Bank-level encryption and full HIPAA compliance to ensure data remains private." },
              ].map((feature, index) => (
                <div key={index} className="group p-8 rounded-2xl bg-white border border-slate-100 hover:border-blue-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Dashboard Preview Section */}
        <section id="dashboard" className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-bold uppercase tracking-wider text-blue-600">Interface</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                The Most Beautiful Interface for Modern Therapists
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Designed to be calming, intuitive, and highly functional.
              </p>
            </div>

            <div className="relative border border-slate-200/60 rounded-2xl bg-white shadow-2xl overflow-hidden">
              <div className="grid lg:grid-cols-4 h-[600px]">
                {/* Sidebar Mock */}
                <div className="hidden lg:flex flex-col border-r border-slate-100 p-6 bg-slate-50">
                  <div className="flex items-center gap-2 mb-8">
                    <Brain className="h-6 w-6 text-blue-600" />
                    <span className="font-bold text-slate-900">MindPractice</span>
                  </div>
                  <nav className="space-y-1.5">
                    <div className="flex items-center gap-3 p-2.5 rounded-lg bg-blue-50 text-blue-600 font-medium text-sm">
                      <BarChart className="h-4 w-4" /> Dashboard
                    </div>
                    <div className="flex items-center gap-3 p-2.5 rounded-lg text-slate-600 hover:bg-slate-100 font-medium text-sm transition-colors cursor-pointer">
                      <Users className="h-4 w-4" /> Clients
                    </div>
                    <div className="flex items-center gap-3 p-2.5 rounded-lg text-slate-600 hover:bg-slate-100 font-medium text-sm transition-colors cursor-pointer">
                      <Calendar className="h-4 w-4" /> Schedule
                    </div>
                  </nav>
                </div>

                {/* Main Content Mock */}
                <div className="lg:col-span-3 p-8 flex flex-col overflow-auto bg-white">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Client Progress: Emily Smith</h1>
                      <p className="text-xs text-slate-500 mt-1">Session #12 (CBT for Anxiety)</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                      <span className="text-xs font-medium text-slate-500">Status: Active</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6 mb-6">
                    {/* Metrics Cards */}
                    <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="text-xs font-medium text-slate-500 block mb-1">Anxiety Level</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-blue-600">4.2</span>
                        <span className="text-xs text-slate-400">/ 10</span>
                      </div>
                      <span className="text-xs text-green-500 mt-1 block font-medium">↓ 1.5 from last week</span>
                    </div>
                    
                    <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="text-xs font-medium text-slate-500 block mb-1">Session Duration</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-slate-900">52</span>
                        <span className="text-xs text-slate-400">mins</span>
                      </div>
                      <span className="text-xs text-slate-500 mt-1 block">Full transcript saved</span>
                    </div>
                    
                    <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="text-xs font-medium text-slate-500 block mb-1">Notes Status</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-slate-900">Generated</span>
                      </div>
                      <span className="text-xs text-blue-600 mt-1 block hover:underline cursor-pointer font-medium">Review notes</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 flex-1">
                    <div className="p-5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                      <span className="text-sm font-semibold text-slate-900 mb-3">Live Transcript Snippet</span>
                      <div className="text-xs text-slate-600 space-y-3 overflow-auto flex-1 leading-relaxed">
                        <p><strong>Therapist:</strong> How have you been feeling since our last session?</p>
                        <p><strong>Emily:</strong> A bit better, actually. I tried that breathing exercise when I started to feel anxious at the supermarket.</p>
                        <p><strong>Therapist:</strong> That's great to hear! How did it feel to use the technique in that moment?</p>
                        <p><strong>Emily:</strong> It helped me ground myself. I didn't feel the need to leave immediately like I usually do.</p>
                      </div>
                    </div>
                    
                    <div className="p-5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                      <span className="text-sm font-semibold text-slate-900 mb-3">Client Progress Tracking</span>
                      <div className="flex-1 flex items-center justify-center">
                        <div className="text-center text-slate-400 text-xs">
                          <div className="flex items-end gap-3 h-24 mb-3">
                            <div className="w-6 bg-blue-100 h-[80%] rounded-t"></div>
                            <div className="w-6 bg-blue-200 h-[70%] rounded-t"></div>
                            <div className="w-6 bg-blue-300 h-[50%] rounded-t"></div>
                            <div className="w-6 bg-blue-600 h-[30%] rounded-t"></div>
                          </div>
                          <span className="font-medium text-slate-500">Anxiety Score Over Time</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Why MindPractice Section */}
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="mx-auto max-w-7xl px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-blue-600">Why MindPractice</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Designed to Let You Focus on What Matters Most
              </h2>
              <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                Therapists spend up to 40% of their time on administrative tasks. MindPractice reduces that burden, allowing you to give your full attention to your clients.
              </p>
              
              <div className="mt-8 space-y-5">
                {[
                  { title: "Reduce admin work", desc: "No more typing out long SOAP notes after a tiring day of sessions." },
                  { title: "Save therapist time", desc: "Save up to 10 hours per week on documentation and admin tasks." },
                  { title: "Improve workflow efficiency", desc: "Everything is in one place, from scheduling to session summaries." },
                  { title: "Focus more on patients", desc: "Enter every session fully present, knowing the AI is handling the notes." },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1 h-5 w-5 text-blue-600 flex-shrink-0 bg-blue-50 rounded-full flex items-center justify-center p-0.5">
                      <Check className="h-3 w-3" />
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      <strong className="text-slate-900 font-semibold">{item.title}:</strong> {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-6 relative">
              <div className="absolute -inset-4 bg-blue-500/5 rounded-2xl blur-2xl"></div>
              
              {[
                { val: "10+", label: "Hours saved per week" },
                { val: "99%", label: "Transcription Accuracy" },
                { val: "0", label: "Admin headaches" },
                { val: "100%", label: "HIPAA Compliant" },
              ].map((stat, index) => (
                <div key={index} className={`p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center justify-center relative ${index % 2 !== 0 ? 'mt-6' : ''}`}>
                  <span className="text-4xl font-extrabold text-blue-600 mb-2">{stat.val}</span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. AI Insights Section */}
        <section className="py-24 bg-gradient-to-b from-white to-blue-50">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-bold uppercase tracking-wider text-blue-600">AI Insights</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Futuristic Analytics for Deeper Understanding
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Unlock insights that are impossible to spot manually.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Stress Analysis", val: "Elevated", desc: "Spikes detected during minutes 12-15 when discussing work.", color: "border-t-red-500", icon: <Zap className="text-red-500" /> },
                { title: "Session Progress", val: "+15%", desc: "Increase in positive coping mechanism references.", color: "border-t-green-500", icon: <BarChart className="text-green-500" /> },
                { title: "Emotional Trends", val: "Stable", desc: "Overall mood has stabilized over the last 3 sessions.", color: "border-t-blue-500", icon: <Heart className="text-blue-500" /> },
                { title: "Therapist Insights", val: "Focused", desc: "Therapist speech was focused on active listening & CBT.", color: "border-t-purple-500", icon: <Brain className="text-purple-500" /> },
              ].map((insight, index) => (
                <div key={index} className={`p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border-t-4 ${insight.color}`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{insight.title}</span>
                    <div className="h-5 w-5">{insight.icon}</div>
                  </div>
                  <span className="text-3xl font-bold text-slate-900">{insight.val}</span>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{insight.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BMN Connect Ecosystem Section */}
        <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-sm font-bold uppercase tracking-wider text-blue-600">Ecosystem</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Part of the BMN Connect Ecosystem
              </h2>
              <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                MindPractice is the clinical provider portal of BMN Connect, a comprehensive, enterprise-grade healthcare management ecosystem designed to unify clinical operations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: <Brain />, title: "Multi-Tenant System", desc: "Supports multiple independent clinics simultaneously while keeping data strictly isolated." },
                { icon: <Shield />, title: "Clinic Management", desc: "Handles billing, HR, payroll, inventory tracking, and organizational analytics seamlessly." },
                { icon: <Heart />, title: "Patient Portal", desc: "Allows patients to view progress, communicate with providers, and attend video consultations." },
                { icon: <Lock />, title: "HIPAA Compliance", desc: "PHI encryption at rest, E2EE messaging, and full audit logs for every action taken." },
              ].map((module, index) => (
                <div key={index} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    {module.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{module.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {module.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Security & Architecture Section */}
        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-sm font-bold uppercase tracking-wider text-blue-600">Architecture</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Enterprise-Grade Security & Architecture
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Built as a distributed clinical system with a clear separation between the behavioral logic engine and the clinician interface.
              </p>
            </div>
 
            {/* Visual Flowchart */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 mb-12 overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-5"></div>
              <h3 className="text-sm font-semibold text-slate-500 mb-8 text-center uppercase tracking-wider">System Data Flow</h3>
              
              <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-4 relative z-10">
                {/* Clinician */}
                <div className="flex flex-col items-center p-4 rounded-xl bg-white border border-slate-200 shadow-sm w-44 hover:border-blue-300 transition-colors">
                  <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
                    <Users className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900">Clinician</span>
                  <span className="text-xs text-slate-500 mt-0.5">End User</span>
                </div>
                
                <div className="flex flex-col items-center justify-center text-slate-400">
                  <ArrowRight className="hidden lg:block h-5 w-5" />
                  <ChevronDown className="lg:hidden h-5 w-5" />
                  <span className="text-[10px] font-medium uppercase mt-1">HTTPS</span>
                </div>

                {/* Frontend */}
                <div className="flex flex-col items-center p-4 rounded-xl bg-white border border-slate-200 shadow-sm w-48 hover:border-blue-300 transition-colors">
                  <div className="h-10 w-10 rounded-full bg-slate-50 text-slate-600 flex items-center justify-center mb-2">
                    <Globe className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900 text-center">Dashboard</span>
                  <span className="text-xs text-blue-600 font-medium mt-0.5">Next.js App</span>
                </div>

                <div className="flex flex-col items-center justify-center text-slate-400">
                  <ArrowRight className="hidden lg:block h-5 w-5" />
                  <ChevronDown className="lg:hidden h-5 w-5" />
                  <span className="text-[10px] font-medium uppercase mt-1">REST / WSS</span>
                </div>

                {/* Backend */}
                <div className="flex flex-col items-center p-4 rounded-xl bg-white border border-slate-200 shadow-sm w-48 hover:border-blue-300 transition-colors">
                  <div className="h-10 w-10 rounded-full bg-slate-50 text-slate-600 flex items-center justify-center mb-2">
                    <Server className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900 text-center">Clinical API</span>
                  <span className="text-xs text-green-600 font-medium mt-0.5">Node / Express</span>
                </div>

                <div className="flex flex-col items-center justify-center text-slate-400">
                  <ArrowRight className="hidden lg:block h-5 w-5" />
                  <ChevronDown className="lg:hidden h-5 w-5" />
                  <span className="text-[10px] font-medium uppercase mt-1">AES-256</span>
                </div>

                {/* Database */}
                <div className="flex flex-col items-center p-4 rounded-xl bg-[#0B1528] text-white border border-white/10 shadow-lg w-48 hover:border-blue-500 transition-colors">
                  <div className="h-10 w-10 rounded-full bg-white/10 text-white flex items-center justify-center mb-2">
                    <Database className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-center">PostgreSQL</span>
                  <span className="text-xs text-emerald-400 font-medium mt-0.5">Encrypted PHI</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: <Lock className="text-blue-600" />, title: "PHI Encryption", desc: "Patient data is never stored in plaintext. It is logically partitioned by organization and physically encrypted using AES-256-GCM before storage." },
                { icon: <Zap className="text-blue-600" />, title: "Clinical Behavioral Loop", desc: "The behavioral engine processes clinical sessions asynchronously to identify risks and trigger automated workflows via Socket.io alerts." },
                { icon: <Shield className="text-blue-600" />, title: "Compliance Protocol", desc: "Guaranteed multitenancy, master key rotation support, and permanent audit trailing for every critical clinical action." },
              ].map((card, index) => (
                <div key={index} className="p-6 rounded-xl bg-slate-50 border border-slate-100 hover:shadow-md transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center">{card.icon}</div>
                    <h3 className="font-semibold text-slate-900 text-sm">{card.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Testimonials Section */}
        <section className="py-24 bg-gradient-to-b from-white to-slate-50">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-bold uppercase tracking-wider text-blue-600">Social Proof</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                What Therapists Are Saying
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                MindPractice is changing the game for mental health professionals.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Dr. Rachel Adams", role: "Clinical Psychologist", initial: "DR", text: "\"MindPractice has literally saved me hours every week. I used to spend my evenings catching up on notes, and now they are generated instantly.\"" },
                { name: "John Miller", role: "Licensed Family Therapist", initial: "JM", text: "\"The accuracy of the transcription is amazing, and the SOAP notes are structured perfectly. It captures things I sometimes miss in the moment.\"" },
                { name: "Sarah Chen", role: "Mental Health Counselor", initial: "SC", text: "\"Highly recommended for any modern practice. The AI insights help me see patterns over multiple sessions that I might not have noticed.\"" },
              ].map((testimonial, index) => (
                <div key={index} className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                  <div>
                    <div className="flex gap-0.5 mb-4 text-amber-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">
                      {testimonial.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                      {testimonial.initial}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 text-sm">{testimonial.name}</h4>
                      <p className="text-[11px] text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Pricing Section */}
        <section id="pricing" className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-bold uppercase tracking-wider text-blue-600">Pricing</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Simple, Transparent Pricing
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Choose the plan that fits your practice.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Starter */}
              <div className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">Starter</h3>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-4xl font-bold text-slate-900">$29</span>
                    <span className="text-slate-500 text-sm">/month</span>
                  </div>
                  <p className="text-slate-600 text-xs mb-5">Perfect for individual therapists getting started.</p>
                  <ul className="space-y-2.5 text-xs text-slate-600">
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> up to 20 sessions / month</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> Real-time transcription</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> AI-generated SOAP notes</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> HIPAA Compliant</li>
                  </ul>
                </div>
                <button className="mt-8 w-full rounded-full border border-slate-200 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors">
                  Get Started
                </button>
              </div>

              {/* Professional (Highlighted) */}
              <div className="p-8 rounded-2xl bg-white border-2 border-blue-600 shadow-xl flex flex-col justify-between relative hover:shadow-2xl transition-all">
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold uppercase py-1 px-3 rounded-bl-lg rounded-tr-lg">
                  Popular
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">Professional</h3>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-4xl font-bold text-slate-900">$79</span>
                    <span className="text-slate-500 text-sm">/month</span>
                  </div>
                  <p className="text-slate-600 text-xs mb-5">Ideal for busy practitioners who need more volume.</p>
                  <ul className="space-y-2.5 text-xs text-slate-600">
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> Unlimited sessions</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> Everything in Starter</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> AI session summaries</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> Advanced AI insights</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> Smart scheduling</li>
                  </ul>
                </div>
                <button className="mt-8 w-full rounded-full bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30">
                  Start Free Trial
                </button>
              </div>

              {/* Clinic */}
              <div className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">Clinic</h3>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-4xl font-bold text-slate-900">$199</span>
                    <span className="text-slate-500 text-sm">/month</span>
                  </div>
                  <p className="text-slate-600 text-xs mb-5">For groups and clinics with multiple therapists.</p>
                  <ul className="space-y-2.5 text-xs text-slate-600">
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> Up to 5 therapists</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> Everything in Professional</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> Clinic dashboard</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> Team collaboration</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-600" /> Dedicated account manager</li>
                  </ul>
                </div>
                <button className="mt-8 w-full rounded-full border border-slate-200 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ Section */}
        <section id="faq" className="py-24 bg-gradient-to-b from-white to-slate-50">
          <div className="mx-auto max-w-4xl px-6 md:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-bold uppercase tracking-wider text-blue-600">Support</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {[
                { q: "Is MindPractice HIPAA compliant?", a: "Yes, absolutely. We take data privacy and security extremely seriously. MindPractice is fully HIPAA compliant, and all patient data is encrypted in transit and at rest. We also sign Business Associate Agreements (BAA) with our clinic clients." },
                { q: "How accurate is the transcription?", a: "Our AI models are specifically trained on medical and psychological terminology, achieving up to 99% accuracy in clear audio conditions." },
                { q: "Can I edit the generated notes?", a: "Yes, of course. The AI acts as your assistant. It generates the notes, and you have full control to review, edit, add, or delete any part before finalizing them." },
                { q: "Does it integrate with my existing EHR?", a: "We currently support direct copy-pasting to any EHR system with a simple 'Copy formatted' button. Direct API integrations are coming later this year." },
              ].map((item, index) => (
                <div key={index} className="border border-slate-100 rounded-xl overflow-hidden bg-white">
                  <button 
                    className="w-full flex items-center justify-between p-5 text-left text-slate-900 font-medium text-sm"
                    onClick={() => toggleFaq(index)}
                  >
                    {item.q}
                    {openFaq === index ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </button>
                  {openFaq === index && (
                    <div className="p-5 pt-0 text-xs text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Final CTA Section */}
        <section className="relative py-24 overflow-hidden bg-gradient-to-b from-slate-50 to-white text-slate-900 border-t border-slate-100">
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-30"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl"></div>
          
          <div className="mx-auto max-w-4xl px-6 md:px-12 text-center relative z-10">
            <h2 className="text-3xl font-bold tracking-tight text-[#0a1128] sm:text-4xl mb-4 leading-tight">
              Transform Your Therapy Practice with AI
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Join hundreds of modern therapists who are saving hours every week.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="rounded-full bg-blue-600 px-8 py-3.5 text-base font-semibold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                Get Started
              </button>
              <button className="rounded-full bg-transparent border border-[#0a1128]/20 px-8 py-3.5 text-base font-semibold text-[#0a1128] hover:bg-[#0a1128]/5 transition-all flex items-center justify-center gap-2">
                Schedule Demo
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="bg-white text-slate-500 py-12 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4 text-[#0a1128]">
              <div className="h-7 w-7 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Brain className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold tracking-tight">MindPractice</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Automate clinical documentation and operations for modern mental health professionals.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-semibold text-[#0a1128] uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Dashboard</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">EHR Integration</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#0a1128] uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">HIPAA & Security</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">BAA</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#0a1128] uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="mailto:support@mindmindpractice.in" className="hover:text-blue-600 transition-colors" suppressHydrationWarning>support@mindmindpractice.in</a></li>
              <li className="text-slate-500">3h landmark centrio Ram Mohan Rd,<br />Chindhavalappu, Palayam,<br />Kozhikode, Kerala 673004</li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Book a Demo</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mx-auto max-w-7xl px-6 md:px-12 mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>&copy; 2026 MindPractice. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-600 transition-colors">Twitter</a>
            <a href="#" className="hover:text-slate-600 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-slate-600 transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
