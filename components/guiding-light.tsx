"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function GuidingLight() {
  return (
    <section className="py-32 relative overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fafafa] via-white to-[#fff7ed]/30" />
      <div className="absolute inset-0 noise z-0" />
      
      {/* Light Beam */}
      <div className="absolute top-0 left-1/4 h-full z-10 opacity-40">
        <div className="beam" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <div className="animate-fade-up opacity-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 text-[10px] font-bold uppercase tracking-widest mb-8">
              The Guiding Light
            </div>
            <h2 className="font-serif text-4xl md:text-6xl tracking-tighter leading-tight mb-8">
              WakeUp Life is the <span className="text-primary italic">guiding light</span> for your soul.
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-6">
              Lost a sense of your fullest self? Explore it with us. Alignment or
              balance is a very important aspect of life. Improve the quality of
              your life by creating that balance within yourself.
            </p>
            <p className="text-lg text-muted-foreground font-light leading-relaxed mb-10">
              Make your life more clear. Feel your awakening through your life.
              Tired of living in the darkness of your thoughts? Discover your 
              fullest potential with WakeUp Life.
            </p>

            {/* Four pillars with glass indicators */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { label: "Prosperity Flow", color: "#f5a623" },
                { label: "Life Awareness", color: "#8b5cf6" },
                { label: "Relationship Quality", color: "#3b82f6" },
                { label: "Emotional State", color: "#22c55e" },
              ].map((p) => (
                <div
                  key={p.label}
                  className="flex items-center gap-3 rounded-2xl p-4 glass border border-white/50"
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.1)]"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="text-xs font-bold text-foreground/70 uppercase tracking-tighter">{p.label}</span>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              className="bg-primary text-white hover:bg-primary/90 rounded-full px-10 py-8 text-md group shadow-xl shadow-primary/10"
              asChild
            >
              <Link href="https://wakeup.life/make-payment">
                Get Started Now
                <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          {/* Image */}
          <div className="relative animate-fade-up opacity-0 delay-200">
            {/* Halo behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] halo -z-10" />
            
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white aspect-[4/5] md:aspect-[4/3]">
              <Image
                src="/images/guiding-light.jpg"
                alt="WakeUp Life guiding light"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>

            {/* Floating app UI card - Premium upgrade */}
            <div className="absolute -bottom-10 -right-6 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-6 w-56 animate-subtle-float">
              <p className="text-[10px] font-black text-foreground uppercase tracking-[0.2em] mb-4">Mastery Dashboard</p>
              <div className="space-y-4">
                {[
                  { label: "Prosperity", pct: 82, color: "#f5a623" },
                  { label: "Awareness", pct: 91, color: "#8b5cf6" },
                  { label: "Relations", pct: 74, color: "#3b82f6" },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[10px] text-muted-foreground font-medium">{row.label}</span>
                      <span className="text-[10px] font-black" style={{ color: row.color }}>{row.pct}%</span>
                    </div>
                    <div className="h-2 w-full bg-black/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full shadow-[0_0_8px_rgba(0,0,0,0.1)] transition-all duration-1000"
                        style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
