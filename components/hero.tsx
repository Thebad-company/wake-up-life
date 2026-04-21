"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Premium Noise Overlay */}
      <div className="noise" />

      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 mesh-gradient opacity-40 animate-mesh" />
        <Image
          src="/images/hero-meditation.jpg"
          alt="Meditation and clarity"
          fill
          className="object-cover opacity-20 grayscale-[0.2]"
          priority
        />
        {/* Dynamic Atmospheric Glows */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[140px] mix-blend-soft-light animate-mesh" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-accent/15 rounded-full blur-[130px] mix-blend-soft-light animate-mesh delay-500" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-48 flex flex-col items-center text-center">
        {/* Floating Community Pill */}
        <div className="glass px-5 py-2.5 rounded-full mb-12 animate-subtle-float flex items-center gap-4 border-white/20 shadow-lg">
          <div className="flex -space-x-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-7 h-7 rounded-full border-2 border-background overflow-hidden shadow-sm">
                <Image src={`/images/insta-${i}.jpg`} alt="User" width={28} height={28} className="object-cover" />
              </div>
            ))}
          </div>
          <p className="text-[13px] font-semibold text-foreground/90 tracking-tight">
            Join <span className="text-primary font-bold">12,400+</span> seekers of truth
          </p>
        </div>

        {/* Tagline */}
        <div className="overflow-hidden mb-8">
          <p className="text-primary text-xs sm:text-sm tracking-[0.5em] uppercase animate-fade-up opacity-0 font-bold">
            The Science of Spiritual Intelligence
          </p>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-6xl md:text-8xl lg:text-[120px] tracking-tighter leading-[0.85] mb-12 animate-fade-up opacity-0 delay-100">
          <span className="block text-balance drop-shadow-md">Be Still. Awake.</span>
          <span className="block text-primary text-balance italic font-light">Let Go & Flow.</span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-lg md:text-2xl text-muted-foreground/80 leading-relaxed mb-16 animate-fade-up opacity-0 delay-200 text-balance font-light">
          Experience the clinical clarity of a mind at peace. 
          Your transformation begins with a single moment of absolute stillness.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 animate-fade-up opacity-0 delay-300">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-12 py-8 text-lg group ring-offset-background transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-primary/30"
          >
            Start Your Awakening
            <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="glass border-white/30 text-foreground hover:bg-white/10 rounded-full px-12 py-8 text-lg transition-all hover:scale-105"
          >
            Explore the Sanctuary
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-fade-up opacity-0 delay-500">
          <div className="flex flex-col items-center gap-4 text-muted-foreground/50 group cursor-pointer pt-20">
            <span className="text-[11px] tracking-[0.4em] uppercase font-black group-hover:text-primary transition-colors">Experience More</span>
            <div className="w-px h-24 bg-gradient-to-b from-primary via-primary/50 to-transparent animate-mesh" />
          </div>
        </div>
      </div>
    </section>
  )
}