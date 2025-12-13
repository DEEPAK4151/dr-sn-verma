"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageCircle, QrCode, CheckCircle, ArrowRight } from "lucide-react"

export function ConsultancySection() {
  const [showQR, setShowQR] = useState(false)
  const whatsappNumber = "+919876543210" // Replace with actual WhatsApp number
  const consultationFee = "₹500" // Replace with actual fee

  const handlePaymentComplete = () => {
    // Redirect to WhatsApp after payment
    window.open(
      `https://wa.me/${+919450604151}?text=Hello%20Dr.%20Verma,%20I%20have%20completed%20the%20payment%20and%20would%20like%20to%20consult%20with%20you.`,
      "_blank",
    )
  }

  return (
    <section id="consultancy" className="py-24 px-4 relative">
      <div className="container mx-auto relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Book Your Consultation</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Get personalized homeopathic treatment and health guidance
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Consultation Info */}
            <Card className="p-8 bg-card border-border">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Consultation Process</h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Scan & Pay</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Scan the QR code and complete the consultation fee payment of {consultationFee}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Connect on WhatsApp</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      After payment, you'll be redirected to Dr. Verma's WhatsApp for consultation
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Get Treatment Plan</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Discuss your health concerns and receive personalized homeopathic remedies
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-primary/10 rounded-lg border border-primary/20">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">What's Included:</span>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1 ml-7">
                  <li>• Detailed case analysis</li>
                  <li>• Personalized remedy prescription</li>
                  <li>• Diet and lifestyle recommendations</li>
                  <li>• Follow-up guidance via WhatsApp</li>
                </ul>
              </div>
            </Card>

            {/* Payment QR Code */}
            <Card className="p-8 bg-card border-border">
              <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
                <QrCode className="w-6 h-6 text-primary" />
                Payment Details
              </h3>

              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-primary mb-2">{consultationFee}</div>
                <p className="text-muted-foreground text-sm">Consultation Fee</p>
              </div>

              {!showQR ? (
                <div className="space-y-4">
                  <Button
                    onClick={() => setShowQR(true)}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    size="lg"
                  >
                    Show QR Code to Pay
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">Click above to reveal the payment QR code</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* QR Code Placeholder */}
                  <div className="aspect-square bg-foreground/10 rounded-xl flex items-center justify-center border-2 border-dashed border-border">
                    <img
                      src="/upi-payment-qr-code.jpeg"
                      alt="Payment QR Code"
                      className="w-full h-full object-contain p-4"
                    />
                  </div>

                  <div className="text-center space-y-2">
                    <p className="text-sm text-muted-foreground">Scan with any UPI app to pay</p>
                    <p className="text-xs text-muted-foreground">Google Pay • PhonePe • Paytm • BHIM</p>
                  </div>

                  <Button
                    onClick={handlePaymentComplete}
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                    size="lg"
                  >
                    <MessageCircle className="mr-2 w-4 h-4" />
                    Payment Done? Connect on WhatsApp
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    After payment, click above to start your consultation
                  </p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
