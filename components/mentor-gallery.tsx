"use client"

import Image from "next/image"
import { Sparkles } from "lucide-react"

const mentors = [
  {
    id: 1,
    name: "Dr. Aris Thorne",
    role: "Spiritual Intelligence Lead",
    bio: "Pioneer in clinical clarity and meditative therapy with over 20 years of experience.",
    image: "/images/insta-1.jpg",
  },
  {
    id: 2,
    name: "Elena Vance",
    role: "Mindfulness Architect",
    bio: "Specializing in the intersection of high-performance flow and deep awareness.",
    image: "/images/insta-2.jpg",
  },
  {
    id: 3,
    name: "Marcus Sol",
    role: "Prosperity Flow Mentor",
    bio: "Helping leaders align their financial output with their spiritual core.",
    image: "/images/insta-3.jpg",
  },
]

export function MentorGallery() {
  return (
    <section id="mentors" className="py-32 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20 animate-fade-up opacity-0">
          <p className="text-primary text-xs font-bold uppercase tracking-[0.3em] mb-4">The Faculty</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl text-foreground leading-[1.1] mb-6">
            Guided by <span className="italic text-primary">Mastery</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Our mentors are not just teachers; they are clinical practitioners of the 
            stillness they preach.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {mentors.map((mentor, index) => (
            <div
              key={mentor.id}
              className="group relative flex flex-col items-center text-center animate-fade-up opacity-0 shadow-2xl rounded-3xl p-8 glass"
              style={{ animationDelay: `${(index + 1) * 200}ms` }}
            >
              {/* Image Circle */}
              <div className="relative w-48 h-48 mb-8 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary transition-colors duration-500">
                <Image
                  src={mentor.image}
                  alt={mentor.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-primary/10 group-hover:opacity-0 transition-opacity" />
              </div>

              {/* REC Indicator Style */}
              <div className="absolute top-6 right-6 flex items-center gap-2 px-2 py-1 rounded-md bg-white/5 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-blink" />
                <span className="text-[8px] font-bold text-white uppercase tracking-widest">LIVE</span>
              </div>

              {/* Info */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-primary">
                  <Sparkles className="w-3 h-3" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">{mentor.role}</span>
                </div>
                <h3 className="text-2xl font-serif text-foreground leading-tight">{mentor.name}</h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed px-4 opacity-80 group-hover:opacity-100 transition-opacity">
                  "{mentor.bio}"
                </p>
              </div>

              {/* Bottom Decoration */}
              <div className="mt-8 w-12 h-px bg-primary/30 group-hover:w-24 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>

      {/* Atmospheric Mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[160px] -z-10 animate-mesh" />
    </section>
  )
}
