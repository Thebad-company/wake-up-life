"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CommunityMap() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Map / visual */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-border aspect-[4/3]">
              <Image
                src="/images/community-global.jpg"
                alt="Global WakeUp Life community"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating member count card */}
            <div className="absolute top-4 right-4 bg-white rounded-xl shadow-md border border-border px-4 py-3 text-center">
              <p className="text-xl font-bold text-[#8b5cf6]">10,000+</p>
              <p className="text-xs text-muted-foreground">Members Worldwide</p>
            </div>

            {/* Floating location pins */}
            {[
              { top: "30%", left: "20%", color: "#8b5cf6" },
              { top: "55%", left: "45%", color: "#f5a623" },
              { top: "25%", left: "65%", color: "#22c55e" },
              { top: "65%", left: "70%", color: "#3b82f6" },
            ].map((pin, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 rounded-full border-2 border-white shadow-md animate-pulse"
                style={{
                  top: pin.top,
                  left: pin.left,
                  backgroundColor: pin.color,
                }}
              />
            ))}
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#f5a623] mb-3">
              Global Community
            </p>
            <h2 className="font-bold text-3xl md:text-4xl leading-tight text-foreground mb-5">
              Connect with a community that{" "}
              <span className="text-[#8b5cf6]">understands your journey</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5 text-base">
              Speak with our mentor to find out more about yourself at WakeUp Life.
              &quot;Be Still, Awake, Let Go &amp; Flow&quot;
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-base">
              Join thousands of individuals across the globe who are actively
              transforming their lives through spiritual intelligence and conscious
              living. You are never alone on this journey.
            </p>

            {/* Pillar tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {[
                { label: "Prosperity Flow", color: "#f5a623" },
                { label: "Life Awareness", color: "#8b5cf6" },
                { label: "Relationship Quality", color: "#3b82f6" },
                { label: "Emotional State", color: "#22c55e" },
              ].map((tag) => (
                <span
                  key={tag.label}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border"
                  style={{ color: tag.color, borderColor: `${tag.color}40`, backgroundColor: `${tag.color}10` }}
                >
                  {tag.label}
                </span>
              ))}
            </div>

            <Button
              className="bg-[#f5a623] hover:bg-[#e09520] text-white font-semibold rounded-full px-6 py-5 text-sm group"
              asChild
            >
              <Link href="https://hello.wakeup.life/discovery">
                Join the Community
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
