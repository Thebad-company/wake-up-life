"use client"

import { useEffect, useRef } from "react"

export function Manifesto() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5 // Slow motion for cinematic effect
    }
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video Holder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        {/* Replace the src with generated Veo video URL */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-110"
        >
          <source src="/Candle_Flame_Slow_Blow_Up_Video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <p className="text-primary text-xs font-bold uppercase tracking-[0.4em] mb-12 animate-fade-up opacity-0">
          The Philosophy of Being
        </p>
        
        <h2 className="font-serif text-4xl md:text-6xl lg:text-8xl text-white leading-[1.1] tracking-tighter animate-fade-up opacity-0 delay-100">
          Clarity is not found in <span className="italic text-primary">doing</span>. 
          It is revealed in the <span className="italic">stillness</span> of being.
        </h2>
        
        <div className="mt-16 w-px h-24 bg-gradient-to-b from-primary to-transparent mx-auto animate-mesh opacity-0 delay-500" />
        
        <p className="mt-12 text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed animate-fade-up opacity-0 delay-300">
          WakeUp Life is the bridge between the noise of scattered thoughts 
          and the silent clinical clarity of your highest potential.
        </p>
      </div>

      {/* Aesthetic Border Glows */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}
