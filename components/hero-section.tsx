"use client"

import { Button } from "@/components/ui/button"
import { Heart, Users, Award } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  const scrollToConsultancy = () => {
    const element = document.getElementById("consultancy")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative w-40 h-40 md:w-48 md:h-48">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse-glow" />
              <Image
                src="/professional-doctor-portrait-in-white-coat.png"
                alt="Dr. SN Verma"
                width={200}
                height={200}
                className="relative rounded-full border-4 border-primary/30 shadow-2xl object-cover"
              />
            </div>
          </div>
          {/* End of added doctor's profile picture */}

          <div className="inline-block mb-6">
            <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-medium">Heal with Homeopathy</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">Dr. SN Verma</h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-4">Homeopathic Physician & Health Coach</p>

          <p className="text-lg md:text-xl text-foreground/80 mb-12 max-w-2xl mx-auto text-pretty">
            Experience natural healing through personalized homeopathic treatment. Your journey to holistic wellness
            starts here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              onClick={scrollToConsultancy}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
            >
              Book Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-border hover:bg-secondary bg-transparent"
              onClick={() => {
                const element = document.getElementById("about")
                if (element) element.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Learn More
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-6 animate-float">
              <Users className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">100,000+</div>
              <div className="text-muted-foreground">Patients Treated</div>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 animate-float-delayed">
              <Award className="w-8 h-8 text-accent mx-auto mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">20+ Years</div>
              <div className="text-muted-foreground">Experience</div>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 animate-float">
              <Heart className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">100%</div>
              <div className="text-muted-foreground">Natural Healing</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" />
    </section>
  )
}
