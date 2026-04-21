"use client"

import { useState } from "react"
import { ChevronDown, Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "What exactly is Spiritual Intelligence (SI)?",
    answer: "Spiritual Intelligence is the ability to access and use high-level meanings, visions, and values in order to live more creatively and purposefully. Unlike IQ or EQ, it addresses the 'why' of our existence and helps us align our external actions with our internal essence."
  },
  {
    question: "Is this linked to any specific religion?",
    answer: "No. WakeUp Life is a secular, science-informed platform. While we respect all spiritual lineages, our focus is on universal human psychology, neural awareness, and the practical application of consciousness in modern life."
  },
  {
    question: "How does the WakeUp Score work?",
    answer: "The WakeUp Score uses a proprietary diagnostic framework to measure your current alignment across four pillars: Prosperity, Awareness, Relationships, and Emotions. It provides a baseline to track your expansion over time."
  },
  {
    question: "How much time do I need to commit daily?",
    answer: "Transformation is not about hours, but about consistency. We recommend starting with 15 minutes of conscious practice daily through our '7 Habit Commitment' program to see measurable changes in your clarity and stress levels."
  },
  {
    question: "Can this help with professional burnout?",
    answer: "Absolutely. Most burnout comes from a lack of alignment and excessive 'Mind Fog.' By improving your Life Awareness and Emotional State, you learn to manage your energy rather than your time, leading to sustained high performance without the drain."
  }
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight">
            Common <span className="text-primary italic">Inquiries</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Answers to help you begin your journey with clarity.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={cn(
                "glass rounded-3xl overflow-hidden transition-all duration-500",
                openIndex === index ? "border-primary/30" : "hover:border-primary/20"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left group"
              >
                <span className="text-lg font-medium tracking-tight group-hover:text-primary transition-colors">
                  {faq.question}
                </span>
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500",
                  openIndex === index ? "bg-primary text-primary-foreground rotate-180" : "bg-secondary text-muted-foreground"
                )}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>
              
              <div className={cn(
                "px-8 overflow-hidden transition-all duration-500",
                openIndex === index ? "max-h-96 pb-8" : "max-h-0"
              )}>
                <p className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
