import { AnimatedBackground } from "@/components/animated-background"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ConsultancySection } from "@/components/consultancy-section"
import { BlogSection } from "@/components/blog-section"
import { YouTubeSection } from "@/components/youtube-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <Navigation />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ConsultancySection />
        <BlogSection />
        <YouTubeSection />
      </main>
      <Footer />
    </div>
  )
}
