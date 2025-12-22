import { Navbar } from "@/components/navbar";
import { ScrollRevealText } from "@/components/scroll-reveal-text";

const stats = [
  { stat: "200+", label: "Projects Completed" },
  { stat: "50+", label: "Global Clients" },
  { stat: "15+", label: "Years Combined Experience" },
];

const stories = [
  { title: "Brand Transformation", desc: "Helped a startup grow from zero to $10M valuation through strategic branding." },
  { title: "Digital Innovation", desc: "Created a platform that served over 1M users in its first year." },
  { title: "Creative Excellence", desc: "Won 12 international design awards for breakthrough creative work." },
];

export default function Impact() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      
      <main className="pt-24">
        {/* Header */}
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="max-w-7xl mx-auto">
            <ScrollRevealText className="text-5xl md:text-7xl font-light leading-[1.1] mb-8 block">
              Our Impact
            </ScrollRevealText>
            <ScrollRevealText className="text-xl md:text-2xl font-light text-white/60 max-w-2xl block">
              Measurable results and meaningful connections with our clients and communities.
            </ScrollRevealText>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="px-6 py-24 md:px-12 md:py-32 bg-neutral-950">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {stats.map((item, index) => (
                <div key={index} className="text-center border border-white/10 p-8 hover:bg-white/5 transition-colors">
                  <ScrollRevealText className="text-5xl md:text-6xl font-light mb-4 block">
                    {item.stat}
                  </ScrollRevealText>
                  <ScrollRevealText className="text-lg text-white/60 font-light block">
                    {item.label}
                  </ScrollRevealText>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Stories */}
        <section className="px-6 py-24 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-16">
              {stories.map((story, index) => (
                <div key={index} className="group border-t border-white/10 pt-12 last:border-b last:pb-12 hover:bg-white/5 transition-colors p-6 -mx-6 px-6">
                  <ScrollRevealText className="text-3xl font-light mb-4 block">
                    {story.title}
                  </ScrollRevealText>
                  <ScrollRevealText className="text-lg text-white/60 leading-relaxed block">
                    {story.desc}
                  </ScrollRevealText>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
