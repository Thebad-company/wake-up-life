"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function Connect() {
  return (
    <section id="community" className="py-20 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-5">
              Connect with{" "}
              <span className="text-[#f5a623]">WakeUp Life</span>
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              Join a movement of conscious individuals discovering their true
              potential. Speak with our mentors, find out more about yourself
              and connect with like-minded community members at WakeUp Life.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-8 italic font-medium text-foreground/70">
              &quot;Be Still, Awake, Let Go &amp; Flow&quot;
            </p>

            {/* Stats row */}
            <div className="flex gap-8 mb-8 pb-8 border-b border-border">
              {[
                { value: "10K+", label: "Members" },
                { value: "50+", label: "Mentors" },
                { value: "4", label: "Life Pillars" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-bold text-[#f5a623]">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            <Button
              className="bg-[#f5a623] hover:bg-[#e09520] text-white font-semibold rounded-full px-6 py-5 text-sm group"
              asChild
            >
              <Link href="https://hello.wakeup.life/discovery">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          {/* App screenshot */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#f5a623]/10 via-[#22c55e]/10 to-[#3b82f6]/10 blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-border">
                <Image
                  src="/images/app-dashboard.jpg"
                  alt="WakeUp Life App"
                  width={500}
                  height={380}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
