"use client"

import Image from "next/image"
import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const habits = [
  { id: 1, label: "7 Habits Introduction", image: "/images/hero-bg.jpg" },
  { id: 2, label: "#1 Stop Labeling Your Feelings", image: "/images/habit-1.jpg" },
  { id: 3, label: "#2 Lean Into Your Discomfort", image: "/images/habit-2.jpg" },
  { id: 4, label: "#3 Know Your Triggers in Life", image: "/images/habit-3.jpg" },
  { id: 5, label: "#4 Your Thoughts are in You", image: "/images/habit-4.jpg" },
  { id: 6, label: "#5 The Art of Feedback", image: "/images/habit-5.jpg" },
  { id: 7, label: "#6 Accept but do not Expect", image: "/images/habit-6.jpg" },
  { id: 8, label: "#7 Live in the Present", image: "/images/guiding-light.jpg" },
  { id: 9, label: "7 Habits Conclusion", image: "/images/hero-meditation.jpg" },
]

export function Habits() {
  return (
    <section id="habits" className="relative py-32 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute inset-0 mesh-gradient opacity-10" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-up opacity-0">
          <p className="text-primary text-xs font-bold uppercase tracking-[0.3em] mb-4">The Curriculum</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1] mb-6">
            Invest in Your <span className="italic text-primary">Highest Self</span>
          </h2>
          <div className="flex flex-col items-center gap-6">
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full px-8 py-6 text-base group shadow-xl shadow-primary/20 transition-all hover:scale-105"
              asChild
            >
              <Link href="https://wakeup.life/make-payment">
                <Play className="w-5 h-5 mr-3 fill-current" />
                Begin Your Commitment
              </Link>
            </Button>
            <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Join the transformative 7-Habit Commitment Program and recalibrate your spiritual frequency.
            </p>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {habits.map((habit, index) => (
            <div
              key={habit.id}
              className={`group relative aspect-video rounded-2xl overflow-hidden cursor-pointer glass border-white/5 shadow-2xl animate-fade-up opacity-0`}
              style={{ animationDelay: `${(index + 1) * 150}ms` }}
            >
              <Image
                src={habit.image}
                alt={habit.label}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0"
              />
              
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity group-hover:opacity-60" />
              
              {/* REC Indicator */}
              <div className="absolute top-4 right-4 flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/40 backdrop-blur-md border border-white/10">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-blink" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">REC</span>
              </div>

              {/* Habit Number */}
              <div className="absolute top-4 left-4">
                <span className="font-serif italic text-2xl text-primary/80 group-hover:text-primary transition-colors">
                  {habit.id < 10 ? `0${habit.id}` : habit.id}
                </span>
              </div>

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100">
                <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-2xl backdrop-blur-sm">
                  <Play className="w-6 h-6 fill-primary-foreground text-primary-foreground ml-1" />
                </div>
              </div>

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                  {habit.id === 1 ? "Prologue" : habit.id === 9 ? "Epilogue" : `Habit ${habit.id - 1}`}
                </p>
                <p className="text-white text-lg font-medium leading-snug text-balance">
                  {habit.label.replace(/^#\d+\s/, "")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
