"use client"

import Image from "next/image"
import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const posts = [
  {
    image: "/images/insta-1.jpg",
    likes: "1.2K",
    caption: "Every morning is a new chance to wake up to your fullest self. #WakeUpLife",
  },
  {
    image: "/images/insta-2.jpg",
    likes: "987",
    caption: "Your spiritual intelligence is the compass that guides your life. #SpiritualIntel",
  },
  {
    image: "/images/insta-3.jpg",
    likes: "2.1K",
    caption: "Nature teaches us to be still, awake, and present. #BeStill",
  },
  {
    image: "/images/insta-4.jpg",
    likes: "3.4K",
    caption: "Community is everything. Growing together, rising together. #WakeUpCommunity",
  },
  {
    image: "/images/insta-5.jpg",
    likes: "1.8K",
    caption: "Sacred geometry — a reminder of life's infinite patterns. #SacredLife",
  },
  {
    image: "/images/insta-6.jpg",
    likes: "4.2K",
    caption: "The summit is not the destination. The journey is. #LetGoAndFlow",
  },
]

export function InstagramFeed() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f5a623] via-[#e1306c] to-[#8b5cf6] flex items-center justify-center">
              <Instagram className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">Follow us on Instagram</p>
              <p className="text-xs text-muted-foreground">@wakeuplifeofficial</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-foreground/20 text-sm hidden sm:flex"
            asChild
          >
            <Link href="https://instagram.com/wakeuplifeofficial" target="_blank">
              Follow Us
            </Link>
          </Button>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {posts.map((post, i) => (
            <Link
              key={i}
              href="https://instagram.com/wakeuplifeofficial"
              target="_blank"
              className="group relative aspect-square rounded-xl overflow-hidden block"
            >
              <Image
                src={post.image}
                alt={`WakeUp Life Instagram post ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-center px-2">
                  <p className="text-white text-xs font-semibold leading-snug line-clamp-3">
                    {post.caption}
                  </p>
                  <p className="text-white/80 text-xs mt-1">
                    {post.likes} likes
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Follow CTA */}
        <div className="text-center mt-8">
          <Button
            className="bg-gradient-to-r from-[#f5a623] via-[#e1306c] to-[#8b5cf6] text-white font-semibold rounded-full px-8 py-5 text-sm hover:opacity-90"
            asChild
          >
            <Link href="https://instagram.com/wakeuplifeofficial" target="_blank">
              View All Posts on Instagram
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
