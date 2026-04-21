"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const pillars = [
  { label: "Prosperity Flow", score: 82, color: "#f5a623" },
  { label: "Life Awareness", score: 91, color: "#8b5cf6" },
  { label: "Relationship Quality", score: 74, color: "#3b82f6" },
  { label: "Emotional State", score: 88, color: "#22c55e" },
]

export function WakeUpScore() {
  return (
    <section id="wakeup-score" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-5">
              Know, Manage{" "}
              <span className="text-[#8b5cf6]">&amp; Improve</span> your
            </h2>
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-[#f5a623] mb-6">
              WakeUp Score!
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              WakeUp Score is a potential measurement of one&apos;s Spiritual
              Intelligence that reckons four important pillars of human life i.e.,
              prosperity flow, life awareness, relationship quality &amp; emotional
              state. Just answer a few simple questions and we will tell you how
              awake you are about your life.
            </p>

            {/* Pillar scores */}
            <div className="space-y-3 mb-8">
              {pillars.map((p) => (
                <div key={p.label}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{p.label}</span>
                    <span className="text-sm font-bold" style={{ color: p.color }}>
                      {p.score}/100
                    </span>
                  </div>
                  <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${p.score}%`, backgroundColor: p.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              className="border-foreground/20 text-foreground hover:bg-secondary rounded-full px-6 py-5 text-sm group"
              asChild
            >
              <Link href="https://wakeup.life/make-payment">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          {/* Dashboard image */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#8b5cf6]/8 via-[#3b82f6]/8 to-[#f5a623]/8 blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-border">
                <Image
                  src="/images/wake-up-score.webp"
                  alt="WakeUp Score Dashboard"
                  width={500}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Score badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg border border-border p-4 text-center">
                <p className="text-3xl font-bold text-[#8b5cf6]">87</p>
                <p className="text-xs text-muted-foreground font-medium">WakeUp Score</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
