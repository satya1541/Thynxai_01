import { Navbar } from "@/components/navbar";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import designImage from "@assets/generated_images/digital_design_workspace.png";
import creativeImage from "@assets/generated_images/creative_process_visualization.png";
import strategyImage from "@assets/generated_images/brand_strategy_planning.png";

const projects = [
  {
    title: "Lumins Studio",
    category: "UI/UX Design",
    idx: "01",
    image: designImage,
  },
  {
    title: "Arka Living",
    category: "Campaign Launch",
    idx: "02",
    image: strategyImage,
  },
  {
    title: "Velos Collective",
    category: "Visual Direction",
    idx: "03",
    image: creativeImage,
  },
  {
    title: "Kiros",
    category: "Content System",
    idx: "04",
    image: designImage,
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      
      <main className="pt-24">
        {/* Header */}
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="max-w-7xl mx-auto">
            <ScrollRevealText className="text-5xl md:text-7xl font-light leading-[1.1] mb-8 block">
              Selected Works
            </ScrollRevealText>
            <ScrollRevealText className="text-xl md:text-2xl font-light text-white/60 max-w-2xl block">
              A curated collection of our most impactful projects and creative endeavors.
            </ScrollRevealText>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="px-6 py-24 md:px-12 bg-neutral-950">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24">
              {projects.map((project) => (
                <div key={project.idx} className="group relative cursor-none">
                  <div className="aspect-square bg-neutral-900 overflow-hidden relative mb-6">
                    <img 
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-white/5 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="border-b border-white/10 pb-4 flex justify-between items-end">
                    <div>
                      <ScrollRevealText className="text-2xl font-light block">
                        {project.title}
                      </ScrollRevealText>
                      <ScrollRevealText className="text-sm text-white/50 font-mono mt-2 block">
                        {project.category}
                      </ScrollRevealText>
                    </div>
                    <span className="font-mono text-xs border border-white/20 px-2 py-1">[{project.idx}]</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
