import { Navbar } from "@/components/navbar";
import { ScrollRevealText } from "@/components/scroll-reveal-text";

const timeline = [
  { year: "2020", title: "The Beginning", desc: "ZANO was founded with a vision to create meaningful digital experiences.", idx: 1 },
  { year: "2021", title: "First Milestone", desc: "Launched our flagship design system and partnered with industry leaders.", idx: 2 },
  { year: "2022", title: "Expansion", desc: "Grew our team and expanded services into brand strategy and innovation.", idx: 3 },
  { year: "2023", title: "Recognition", desc: "Won multiple awards for design excellence and creative innovation.", idx: 4 },
  { year: "2024", title: "Global Reach", desc: "Established offices globally and partnered with Fortune 500 companies.", idx: 5 },
  { year: "2025", title: "Future Forward", desc: "Continuing to push boundaries and create transformative experiences.", idx: 6 },
];

export default function Story() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      
      <main className="pt-24">
        {/* Header */}
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="max-w-7xl mx-auto">
            <ScrollRevealText className="text-5xl md:text-7xl font-light leading-[1.1] mb-8 block">
              Our Story
            </ScrollRevealText>
            <ScrollRevealText className="text-xl md:text-2xl font-light text-white/60 max-w-2xl block">
              From humble beginnings to a creative powerhouse, here's how ZANO evolved.
            </ScrollRevealText>
          </div>
        </section>

        {/* Timeline */}
        <section className="px-6 py-24 md:px-12 border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-0">
              {timeline.map((item, index) => (
                <div key={index} className="group border-t border-white/10 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 hover:bg-white/5 transition-colors cursor-none relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="md:col-span-2 font-mono text-white/50 text-sm">
                    <span>{item.year}</span>
                  </div>
                  <div className="md:col-span-6">
                    <ScrollRevealText className="text-2xl md:text-3xl group-hover:translate-x-4 transition-transform duration-300 font-light block">
                      {item.title}
                    </ScrollRevealText>
                  </div>
                  <div className="md:col-span-4 flex items-center justify-between">
                    <p className="text-white/60 text-sm max-w-[200px]">{item.desc}</p>
                    <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-white group-hover:text-black">
                      →
                    </span>
                  </div>
                </div>
              ))}
              <div className="border-t border-white/10" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
