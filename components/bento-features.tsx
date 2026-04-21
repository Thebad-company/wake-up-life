"use client"

import { Wallet, Eye, Users, Heart, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const pillars = [
  {
    title: "Prosperity Flow",
    description: "Align your financial state with your spiritual purpose to unlock effortless abundance.",
    icon: Wallet,
    color: "from-amber-400 to-orange-600",
    bg: "bg-orange-500/10",
    size: "lg",
  },
  {
    title: "Life Awareness",
    description: "Deepen your conscious presence and eliminate the fog of reactive living.",
    icon: Eye,
    color: "from-violet-400 to-purple-600",
    bg: "bg-purple-500/10",
    size: "md",
  },
  {
    title: "Relationship Quality",
    description: "Foster authentic connections built on clarity and spiritual intelligence.",
    icon: Users,
    color: "from-blue-400 to-blue-600",
    bg: "bg-blue-500/10",
    size: "md",
  },
  {
    title: "Emotional State",
    description: "Master your internal landscape and transform triggers into fuel for growth.",
    icon: Heart,
    color: "from-emerald-400 to-green-600",
    bg: "bg-green-500/10",
    size: "lg",
  },
]

export function BentoFeatures() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight text-balance">
            The Dimensions of <span className="text-primary italic">Awakening</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Spiritual intelligence isn't abstract. It tracks across the four fundamental 
            pillars of your human experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 h-full md:h-[600px]">
          {/* Card 1: Prosperity */}
          <div className="md:col-span-3 glass rounded-[2rem] p-10 flex flex-col justify-between group hover:border-primary/50 transition-all duration-500 animate-fade-up opacity-0">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Wallet className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-3xl font-serif">Prosperity Flow</h3>
              <p className="text-muted-foreground leading-relaxed text-balance">
                Moving beyond survival mode. When your purpose aligns with your output, abundance becomes a natural byproduct, not a stressful pursuit.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold tracking-widest uppercase text-orange-500">Dimension 01</span>
              <Sparkles className="w-4 h-4 text-orange-500/40" />
            </div>
          </div>

          {/* Card 2: Awareness */}
          <div className="md:col-span-3 glass rounded-[2rem] p-10 flex flex-col justify-between group hover:border-primary/50 transition-all duration-500 animate-fade-up opacity-0 delay-100">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Eye className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-3xl font-serif">Life Awareness</h3>
              <p className="text-muted-foreground leading-relaxed text-balance">
                Eliminating the "automatic" lifestyle. High SI means living with a clinical clarity that allows you to see the roots of your actions.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold tracking-widest uppercase text-purple-500">Dimension 02</span>
              <Sparkles className="w-4 h-4 text-purple-500/40" />
            </div>
          </div>

          {/* Card 3: Relationships */}
          <div className="md:col-span-3 glass rounded-[2rem] p-10 flex flex-col justify-between group hover:border-primary/50 transition-all duration-500 animate-fade-up opacity-0 delay-200">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Users className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-3xl font-serif">Relationship Quality</h3>
              <p className="text-muted-foreground leading-relaxed text-balance">
                Authenticity over obligation. Learn to cultivate connections where both parties move toward their highest potential.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold tracking-widest uppercase text-blue-500">Dimension 03</span>
              <Sparkles className="w-4 h-4 text-blue-500/40" />
            </div>
          </div>

          {/* Card 4: Emotions */}
          <div className="md:col-span-3 glass rounded-[2rem] p-10 flex flex-col justify-between group hover:border-primary/50 transition-all duration-500 animate-fade-up opacity-0 delay-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Heart className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-3xl font-serif">Emotional State</h3>
              <p className="text-muted-foreground leading-relaxed text-balance">
                Equanimity as a superpower. Not the absence of feeling, but the presence of consciousness within every feeling.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold tracking-widest uppercase text-green-500">Dimension 04</span>
              <Sparkles className="w-4 h-4 text-green-500/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
