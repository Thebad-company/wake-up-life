import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Roadmap } from "@/components/roadmap"
import { BentoFeatures } from "@/components/bento-features"
import { AppPurpose } from "@/components/app-purpose"
import { Habits } from "@/components/habits"
import { CommunityMap } from "@/components/community-map"
import { GuidingLight } from "@/components/guiding-light"
import { WakeUpScore } from "@/components/wakeup-score"
import { FAQ } from "@/components/faq"
import { CTASection } from "@/components/cta-section"
import { Connect } from "@/components/connect"
import { InstagramFeed } from "@/components/instagram-feed"
import { Footer } from "@/components/footer"
import { Manifesto } from "@/components/manifesto"
import { MentorGallery } from "@/components/mentor-gallery"

export default function WakeUpLifePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Manifesto />
      <Habits />
      <Roadmap />
      <BentoFeatures />
      <MentorGallery />
      <AppPurpose />
      <GuidingLight />
      <WakeUpScore />
      <FAQ />
      <CTASection />
      <CommunityMap />
      <Connect />
      <InstagramFeed />
      <Footer />
    </main>
  )
}
