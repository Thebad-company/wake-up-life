"use client"

import Image from "next/image"
import { CheckCircle } from "lucide-react"

const steps = [
  {
    color: "#8b5cf6",
    title: "Determine what you want to improve",
    description: "The aspect of your life, the relationship area or intelligence.",
  },
  {
    color: "#3b82f6",
    title: "Assess the aspect of your life you want to change",
    description: "Measure where you currently stand across all four pillars.",
  },
  {
    color: "#22c55e",
    title: "Powerful life-changing strategies",
    description: "Receive personalized guidance tailored to your unique profile.",
  },
  {
    color: "#f5a623",
    title: "Accelerated Personal Development",
    description: "Track your growth and celebrate breakthroughs on your journey.",
  },
]

export function AppPurpose() {
  return (
    <section id="awareness" className="py-32 relative overflow-hidden bg-white">
      {/* Background Polish */}
      <div className="absolute inset-0 radial-glow-light opacity-50 z-0" />
      <div className="absolute inset-0 noise z-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Steps */}
          <div className="animate-fade-up opacity-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 text-[10px] font-bold uppercase tracking-widest mb-12">
              The Methodology
            </div>
            
            <div className="space-y-10">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <div className="relative">
                    {/* Aura Glow */}
                    <div 
                      className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"
                      style={{ backgroundColor: step.color }}
                    />
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 relative glass border-white/40 shadow-sm transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundColor: `${step.color}15` }}
                    >
                      <CheckCircle
                        className="w-5 h-5"
                        style={{ color: step.color }}
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-foreground leading-snug group-hover:text-primary transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground mt-2 leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* App screenshot */}
          <div className="relative flex justify-center animate-fade-up opacity-0 delay-200">
            <div className="relative w-full max-w-sm">
              {/* Premium Decorative Halo */}
              <div className="absolute -inset-10 rounded-[4rem] bg-gradient-to-br from-[#8b5cf6]/10 via-[#3b82f6]/10 to-[#22c55e]/10 blur-[60px] opacity-60" />
              
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-8 border-white bg-white">
                <Image
                  src="/images/dashboard.png"
                  alt="WakeUp Life App Dashboard"
                  width={400}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Floating score badge - Premium upgrade */}
              <div className="absolute -bottom-6 -left-8 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 px-6 py-5 flex items-center gap-4 animate-subtle-float">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8b5cf6] to-[#7c3aed] flex items-center justify-center shadow-lg shadow-violet-500/30">
                  <span className="text-sm font-black text-white">87</span>
                </div>
                <div>
                  <p className="text-xs font-black text-foreground uppercase tracking-wider">WakeUp Score</p>
                  <p className="text-[10px] text-muted-foreground font-medium">Spirituality Dimension</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
