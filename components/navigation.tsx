"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">Dr. SN Verma</div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("consultancy")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Consultancy
            </button>
            <button
              onClick={() => scrollToSection("blog")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Blog
            </button>
            <button
              onClick={() => scrollToSection("youtube")}
              className="text-foreground hover:text-primary transition-colors"
            >
              YouTube
            </button>
            <Button
              onClick={() => scrollToSection("consultancy")}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Book Consultation
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-primary transition-colors text-left"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-primary transition-colors text-left"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("consultancy")}
              className="text-foreground hover:text-primary transition-colors text-left"
            >
              Consultancy
            </button>
            <button
              onClick={() => scrollToSection("blog")}
              className="text-foreground hover:text-primary transition-colors text-left"
            >
              Blog
            </button>
            <button
              onClick={() => scrollToSection("youtube")}
              className="text-foreground hover:text-primary transition-colors text-left"
            >
              YouTube
            </button>
            <Button
              onClick={() => scrollToSection("consultancy")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 w-full"
            >
              Book Consultation
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
