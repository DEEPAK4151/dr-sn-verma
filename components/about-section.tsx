import { Card } from "@/components/ui/card"
import { GraduationCap, Stethoscope, Target, HeartPulse } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About Dr. SN Verma</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              A dedicated practitioner committed to natural healing and holistic wellness
            </p>
          </div>

          <div className="flex justify-center mb-12">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-2xl" />
              <Card className="relative p-8 bg-card border-border flex flex-col md:flex-row items-center gap-8">
                <div className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl" />
                  <Image
                    src="/experienced-homeopathic-doctor-portrait.png"
                    alt="Dr. SN Verma"
                    width={160}
                    height={160}
                    className="relative rounded-full border-4 border-primary/30 shadow-xl object-cover"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">Dr. SN Verma</h3>
                  <p className="text-primary font-medium mb-3">Homeopathic Physician & Health Coach</p>
                  <p className="text-muted-foreground leading-relaxed">
                    With over two decades of experience in classical homeopathy, Dr. Verma has dedicated his life to
                    helping patients achieve optimal health through natural healing methods.
                  </p>
                </div>
              </Card>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300">
              <GraduationCap className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3 text-foreground">Qualified Expert</h3>
              <p className="text-muted-foreground leading-relaxed">
                Certified homeopathic physician with extensive training in classical homeopathy and modern health
                coaching techniques.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300">
              <Stethoscope className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-2xl font-bold mb-3 text-foreground">Health Coach</h3>
              <p className="text-muted-foreground leading-relaxed">
                Specializing in lifestyle modifications and personalized wellness plans to complement homeopathic
                treatment.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300">
              <Target className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-3 text-foreground">Proven Success</h3>
              <p className="text-muted-foreground leading-relaxed">
                Successfully treated over 100,000+ patients with chronic and acute conditions using natural homeopathic
                remedies.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300">
              <HeartPulse className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-2xl font-bold mb-3 text-foreground">Holistic Approach</h3>
              <p className="text-muted-foreground leading-relaxed">
                Treats the whole person—mind, body, and spirit—addressing root causes rather than just symptoms.
              </p>
            </Card>
          </div>

          <Card className="p-8 md:p-12 bg-gradient-to-br from-card to-secondary border-border">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">My Philosophy</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I believe in the body's innate ability to heal itself when given the right support. Homeopathy works by
              stimulating the body's natural healing mechanisms, treating each patient as a unique individual with
              specific needs and circumstances.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Through personalized consultations and carefully selected remedies, I help patients achieve lasting health
              improvements while respecting the wisdom of natural medicine that has been trusted for centuries.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}
