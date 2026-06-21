"use client";

import { useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">

      {/* Video Background */}
      <div className="absolute inset-0 pointer-events-none">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-background/60" />
        {/* Purple tint + bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-background" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#6C47FF 1px, transparent 1px), linear-gradient(90deg, #6C47FF 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-8">
        <div style={{ animationDelay: "0.1s", opacity: 0 }} className="animate-fade-up">
          <Badge variant="primary">
            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
            Now in public beta — free for 30 days
          </Badge>
        </div>

        <h1
          className="animate-fade-up text-5xl md:text-7xl font-black leading-[1.05] tracking-tight"
          style={{ animationDelay: "0.2s", opacity: 0 }}
        >
          Automate the work
          <br />
          <span className="text-gradient">your team hates</span>
          <br />
          doing manually.
        </h1>

        <p
          className="animate-fade-up text-lg md:text-xl text-muted max-w-2xl leading-relaxed"
          style={{ animationDelay: "0.35s", opacity: 0 }}
        >
          Flowmatic connects your tools, eliminates repetitive tasks, and gives
          your team back the hours they spend on busywork — without writing a
          single line of code.
        </p>

        <div
          className="animate-fade-up flex flex-col sm:flex-row items-center gap-4"
          style={{ animationDelay: "0.5s", opacity: 0 }}
        >
          <Button size="lg" variant="primary" className="w-full sm:w-auto">
            Start for free <ArrowRight size={18} className="ml-2" />
          </Button>
          <Button size="lg" variant="ghost" className="w-full sm:w-auto gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/20">
              <Play size={12} className="ml-0.5" />
            </span>
            Watch demo
          </Button>
        </div>

        <p
          className="animate-fade-up text-sm text-muted"
          style={{ animationDelay: "0.65s", opacity: 0 }}
        >
          Trusted by{" "}
          <span className="text-foreground font-semibold">2,400+</span> teams
          across 40 countries
        </p>

        {/* Hero image placeholder */}
        <div
          className="animate-fade-up w-full max-w-4xl mt-4 rounded-2xl border border-white/10 bg-surface/50 backdrop-blur overflow-hidden glow-primary"
          style={{ animationDelay: "0.75s", opacity: 0 }}
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
            <div className="w-3 h-3 rounded-full bg-coral/70" />
            <div className="w-3 h-3 rounded-full bg-primary/70" />
            <div className="w-3 h-3 rounded-full bg-white/20" />
            <span className="ml-2 text-xs text-muted">flowmatic.app/dashboard</span>
          </div>
          <div className="h-64 md:h-96 flex items-center justify-center text-muted text-sm">
            [ Dashboard screenshot / product UI goes here ]
          </div>
        </div>
      </div>
    </section>
  );
}