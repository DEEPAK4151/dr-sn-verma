"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, Calendar, Clock } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "Understanding Homeopathy: The Science Behind Natural Healing",
    date: "December 10, 2024",
    readTime: "5 min read",
    excerpt:
      "Discover the principles of homeopathy and how it works to stimulate your body's natural healing abilities.",
    content: `Homeopathy is a holistic system of medicine that was developed over 200 years ago by Samuel Hahnemann. It works on the principle of "like cures like" - a substance that causes symptoms in a healthy person can cure similar symptoms in a sick person when given in very small doses.

The remedies are prepared through a process of serial dilution and succussion (vigorous shaking), which enhances the healing properties while minimizing side effects. This makes homeopathy extremely safe and suitable for all ages.

What makes homeopathy unique is its individualized approach. Two patients with the same diagnosis may receive different remedies based on their unique symptom patterns, constitution, and emotional state. This personalized treatment addresses not just the physical symptoms but the whole person.

Modern research is beginning to understand the mechanisms behind homeopathy, including hormesis, nanoparticles, and information medicine. While the exact mechanisms are still being studied, millions of people worldwide have experienced its benefits firsthand.`,
  },
  {
    id: 2,
    title: "10 Common Health Issues Successfully Treated with Homeopathy",
    date: "November 28, 2024",
    readTime: "7 min read",
    excerpt: "Learn about the most common conditions where homeopathic treatment has shown remarkable results.",
    content: `Homeopathy has been successfully used to treat a wide range of acute and chronic conditions. Here are ten common health issues where patients have found significant relief:

1. Allergies and Asthma: Homeopathy addresses the underlying immune system imbalances that cause allergic reactions.

2. Digestive Disorders: From IBS to acid reflux, homeopathy treats the root cause of digestive issues.

3. Skin Conditions: Eczema, psoriasis, and acne respond well to constitutional homeopathic treatment.

4. Migraines and Headaches: Individualized remedies can reduce frequency and intensity of headaches.

5. Anxiety and Depression: Gentle remedies support mental and emotional well-being.

6. Arthritis and Joint Pain: Reduces inflammation and improves mobility naturally.

7. Women's Health: Treats PCOS, menstrual irregularities, and menopausal symptoms effectively.

8. Respiratory Infections: Strengthens immunity and reduces frequency of infections.

9. Sleep Disorders: Addresses insomnia and promotes natural sleep patterns.

10. Thyroid Imbalances: Supports thyroid function and hormonal balance.

Each case requires individual assessment and personalized treatment for best results.`,
  },
  {
    id: 3,
    title: "The Role of Diet and Lifestyle in Homeopathic Treatment",
    date: "November 15, 2024",
    readTime: "6 min read",
    excerpt: "How complementing homeopathic remedies with proper diet and lifestyle changes can enhance healing.",
    content: `While homeopathic remedies are powerful healers, true wellness requires a holistic approach that includes diet and lifestyle modifications. As a health coach, I emphasize the importance of this integrated approach.

Nutrition plays a crucial role in supporting your body's healing process. A diet rich in whole foods, fresh fruits and vegetables, adequate protein, and healthy fats provides the nutrients your body needs to function optimally. Avoiding processed foods, excessive sugar, and artificial additives reduces the toxic burden on your system.

Lifestyle factors are equally important. Regular exercise improves circulation, boosts immunity, and supports mental health. Adequate sleep allows your body to repair and regenerate. Stress management through meditation, yoga, or other relaxation techniques is essential for overall well-being.

During homeopathic treatment, certain dietary guidelines may be recommended to avoid antidoting the remedies. These typically include limiting coffee, strong mints, and certain aromatic substances that can interfere with remedy action.

Remember, homeopathy treats you as a whole person. The remedies work best when supported by healthy lifestyle choices. This synergistic approach leads to deeper, longer-lasting healing and improved quality of life.`,
  },
  {
    id: 4,
    title: "Building Strong Immunity Naturally: A Homeopathic Perspective",
    date: "October 30, 2024",
    readTime: "5 min read",
    excerpt: "Strengthen your immune system naturally with homeopathy and preventive health strategies.",
    content: `A strong immune system is your best defense against illness. Homeopathy offers a natural way to enhance your body's defense mechanisms without suppressing symptoms or causing side effects.

Constitutional homeopathic treatment strengthens the vital force - the energy that governs our health and immunity. By selecting remedies that match your unique constitution, we can improve your overall resistance to disease.

Preventive homeopathy is also highly effective. During flu season or when exposed to infections, specific remedies can boost your immunity and reduce susceptibility. Many families use homeoprophylaxis as a gentle alternative to conventional vaccines.

Beyond remedies, supporting immunity requires:
- Adequate sleep (7-8 hours nightly)
- Regular physical activity
- Stress management
- Nutrient-rich diet
- Proper hydration
- Time in nature and sunlight

Certain homeopathic remedies like Echinacea, Arsenicum album, and Oscillococcinum are commonly used for immune support. However, the best approach is constitutional treatment that addresses your individual needs.

With consistent homeopathic care and healthy lifestyle practices, you can build robust, long-lasting immunity that protects you naturally.`,
  },
]

export function BlogSection() {
  const [expandedPost, setExpandedPost] = useState<number | null>(null)

  const togglePost = (id: number) => {
    setExpandedPost(expandedPost === id ? null : id)
  }

  return (
    <section id="blog" className="py-24 px-4 relative">
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Health Insights & Articles</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Explore my writings on homeopathy, natural healing, and wellness
            </p>
          </div>

          <div className="space-y-6">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-foreground text-balance">{post.title}</h3>

                  <p className="text-muted-foreground mb-6 leading-relaxed">{post.excerpt}</p>

                  {expandedPost === post.id && (
                    <div className="mb-6 prose prose-invert max-w-none">
                      <div className="text-foreground/90 leading-relaxed whitespace-pre-line">{post.content}</div>
                    </div>
                  )}

                  <Button
                    onClick={() => togglePost(post.id)}
                    variant="outline"
                    className="border-border hover:bg-secondary"
                  >
                    {expandedPost === post.id ? (
                      <>
                        Read Less
                        <ChevronUp className="ml-2 w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Read Full Article
                        <ChevronDown className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
