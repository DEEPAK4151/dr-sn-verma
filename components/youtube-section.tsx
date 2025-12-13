"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Youtube, ExternalLink } from "lucide-react"

const videos = [
  {
    id: 1,
    title: "Indicator of kidney Infection इन 9 लक्षणों से पहले पता चल जाता है कि किडनी में इन्फेक्शन हो चुका है।",
    thumbnail: "/homeopathy-introduction-video-thumbnail.jpg",
    videoId: "QWE7yQAokfk", // Replace with actual YouTube video ID
  },
  {
    id: 2,
    title: "फैटी लिवर ग्रेड 1st,2nd,3rd का इलाज, 100 % सलूशनof Fatty liver, फैटी लिवर का घरेलू इलाज, फैटी लिवर ।",
    thumbnail: "/cold-flu-remedies-video-thumbnail.jpg",
    videoId: "SZGxtpcYsEs",
  },
  {
    id: 3,
    title: "बड़ी हुई स्प्लीन और लीवर को ठीक करने के लिए क्या करना होगा 👍",
    thumbnail: "/stress-anxiety-natural-treatment-video.jpg",
    videoId: "PTvA8bIsJs8&t=42s",
  },
  {
    id: 4,
    title: "ब्रेन हेमरेज के क्लाट को अवशोषित करने वाली दवा // Clots Absorbing Remedy",
    thumbnail: "/digestive-health-homeopathy-video.jpg",
    videoId: "UGDnSVA8S1o",
  },
  {
    id: 5,
    title: "खांसी आती है तो दर्द घुटने में होता है // Pain in distant part on Coughing",
    thumbnail: "/immunity-boost-homeopathy-video.jpg",
    videoId: "v1AIcUhG_zw",
  },
  {
    id: 6,
    title: "महिलाओं के लिए सर्वश्रेष्ठ टॉनिक है ये दवा // Top Female Remedies",
    thumbnail: "/womens-health-homeopathy-video.jpg",
    videoId: "H2tET0GMh0w",
  },
]

export function YouTubeSection() {
  return (
    <section id="youtube" className="py-24 px-4 relative">
      <div className="container mx-auto relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20 mb-6">
              <Youtube className="w-5 h-5" />
              <span className="text-sm font-medium">Video Content</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Watch & Learn</h2>
            <p className="text-lg text-muted-foreground text-pretty mb-8">
              Educational videos on homeopathy, natural healing, and wellness tips
            </p>
            <Button
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => window.open("https://youtube.com/@drsnverma", "_blank")}
            >
              <Youtube className="mr-2 w-5 h-5" />
              Visit My YouTube Channel
              <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <Card
                key={video.id}
                className="overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer group"
                onClick={() => window.open(`https://youtube.com/watch?v=${video.videoId}`, "_blank")}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={video.thumbnail || "/placeholder.svg"}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                      <Youtube className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground leading-snug line-clamp-2">{video.title}</h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
