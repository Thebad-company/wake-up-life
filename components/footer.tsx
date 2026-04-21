import Image from "next/image"
import Link from "next/link"
import { Instagram, Youtube, Twitter, Facebook } from "lucide-react"

const footerLinks = {
  guidance: [
    { label: "About", href: "https://wakeup.life/about" },
    { label: "Founders", href: "https://wakeup.life/founders" },
    { label: "Careers", href: "https://wakeup.life/careers" },
    { label: "Contact Us", href: "https://wakeup.life/contact-us" },
  ],
  explore: [
    { label: "WakeUp Score", href: "https://wakeup.life/make-payment" },
    { label: "Community", href: "https://hello.wakeup.life/discovery" },
    { label: "Life@2023", href: "https://wakeup.life/life-2022" },
    { label: "Login", href: "https://app.wakeup.life" },
  ],
  yesAndLife: [
    { label: "Prosperity Flow", href: "#" },
    { label: "Life Awareness", href: "#" },
    { label: "Relationship Quality", href: "#" },
    { label: "Emotional State", href: "#" },
  ],
}

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/wakeuplifeofficial", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <Image
                src="/images/wakeup-logo.png"
                alt="WakeUp Life"
                width={130}
                height={52}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-background/60 leading-relaxed mb-5 max-w-xs">
              Be Still, Awake, Let Go &amp; Flow. Your Spiritual Intelligence Portal
              for transforming life through clarity and purpose.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                >
                  <s.icon className="w-4 h-4 text-background/80" />
                </Link>
              ))}
            </div>
          </div>

          {/* Guidance */}
          <div>
            <h4 className="text-sm font-semibold text-background uppercase tracking-widest mb-5">
              Guidance
            </h4>
            <ul className="space-y-3">
              {footerLinks.guidance.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold text-background uppercase tracking-widest mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Yes & Life */}
          <div>
            <h4 className="text-sm font-semibold text-background uppercase tracking-widest mb-5">
              Yes &amp; Life
            </h4>
            <ul className="space-y-3">
              {footerLinks.yesAndLife.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/40">
            &copy; {new Date().getFullYear()} WakeUp Life. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-background/40">
            <Link href="/privacy" className="hover:text-background/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-background/60 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
