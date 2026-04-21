"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-primary/5 -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="space-y-8 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-primary text-sm font-medium animate-subtle-float">
            <Sparkles className="w-4 h-4" />
            <span>Ready to Transcend?</span>
          </div>
          
          <h2 className="font-serif text-5xl md:text-7xl tracking-tighter leading-tight drop-shadow-sm">
            Begin Your <span className="text-primary italic">Awakening</span> Today.
          </h2>
          
          <p className="text-xl text-muted-foreground font-light leading-relaxed text-balance">
            Stop living in the shadows of your thoughts. Join thousands who have already 
            measured and improved their Spiritual Intelligence.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-12 py-8 text-lg group shadow-2xl shadow-primary/30"
              asChild
            >
              <Link href="https://wakeup.life/make-payment">
                Calculate Your WakeUp Score
                <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <p className="text-sm text-muted-foreground md:max-w-xs text-left">
              * Join 12,000+ members who have transformed their life awareness in less than 30 days.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
