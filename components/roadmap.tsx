"use client"

import { Check, Sparkles, MapPin, Zap, Mountain } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  {
    title: "The Diagnostic",
    description: "Discover your baseline through our Spiritual Intelligence assessment.",
    icon: Zap,
    status: "Step 01"
  },
  {
    title: "Strategic Alignment",
    description: "Receive a personalized roadmap targeting your lowest-scoring pillars.",
    icon: MapPin,
    status: "Step 02"
  },
  {
    title: "Daily Commitment",
    description: "Engage with the 7 Habits Commitment program to rewire reactive patterns.",
    icon: Check,
    status: "Step 03"
  },
  {
    title: "Transformation",
    description: "Observe the shift from mind fog to clinical clarity in your daily decisions.",
    icon: Sparkles,
    status: "Step 04"
  },
  {
    title: "Transcendence",
    description: "Achieve a state of 'Flow' where your external world reflects your internal peace.",
    icon: Mountain,
    status: "Step 05"
  }
]

export function Roadmap() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Background Blueprint - Clinical Grid */}
      <div className="absolute inset-0 grid-pattern z-0 opacity-40" />
      <div className="absolute inset-0 noise z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] radial-glow-light opacity-30 -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20 space-y-4 animate-fade-up opacity-0">
          <p className="text-primary text-xs font-bold uppercase tracking-[0.3em]">The Process</p>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tighter leading-tight">
            The Journey to <span className="text-primary italic">Awakening</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
            A structured path from scattered thoughts to conscious mastery.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/20 to-transparent -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={cn(
                  "relative flex flex-col md:flex-row items-center gap-8 md:gap-0",
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                )}
              >
                {/* Content */}
                <div className="flex-1 w-full md:w-1/2 flex justify-center md:justify-start px-8">
                  <div className={cn(
                    "glass p-8 rounded-[2rem] w-full max-w-md animate-fade-up opacity-0",
                    index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                  )} style={{ animationDelay: `${index * 150}ms` }}>
                    <span className="text-xs font-bold tracking-widest text-primary uppercase mb-3 block">
                      {step.status}
                    </span>
                    <h3 className="text-2xl font-serif mb-4">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center Circle */}
                <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 z-10">
                  <div className="w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-[0_0_20px_rgba(var(--primary),0.3)]">
                    <step.icon className="w-4 h-4 text-primary" />
                  </div>
                </div>

                {/* Spacer for MD screens */}
                <div className="hidden md:block flex-1 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
