import { Navbar } from "@/components/navbar";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import designImage from "@assets/generated_images/digital_design_workspace.png";
import creativeImage from "@assets/generated_images/creative_process_visualization.png";
import strategyImage from "@assets/generated_images/brand_strategy_planning.png";

const services = [
  {
    title: "Brand Strategy",
    desc: "Crafting compelling brand identities that resonate with your audience.",
    image: strategyImage,
  },
  {
    title: "UI/UX Design",
    desc: "Creating intuitive and beautiful digital experiences.",
    image: designImage,
  },
  {
    title: "Digital Design",
    desc: "From web design to motion graphics, we create stunning visuals.",
    image: creativeImage,
  },
  {
    title: "Content Creation",
    desc: "Strategic content that tells your brand story effectively.",
    image: strategyImage,
  },
  {
    title: "Web Development",
    desc: "Building responsive and performant digital solutions.",
    image: designImage,
  },
  {
    title: "Creative Direction",
    desc: "Guiding your creative vision from concept to execution.",
    image: creativeImage,
  },
];

export default function Service() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      
      <main className="pt-24">
        {/* Header */}
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="max-w-7xl mx-auto">
            <ScrollRevealText className="text-5xl md:text-7xl font-light leading-[1.1] mb-8 block">
              Our Services
            </ScrollRevealText>
            <ScrollRevealText className="text-xl md:text-2xl font-light text-white/60 max-w-2xl block">
              Comprehensive creative solutions tailored to your unique needs and vision.
            </ScrollRevealText>
          </div>
        </section>

        {/* Services */}
        <section className="px-6 py-24 md:px-12 bg-neutral-950">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div 
                  key={index} 
                  className="border border-white/10 overflow-hidden group hover:bg-white/5 transition-colors cursor-none"
                >
                  <div className="aspect-video bg-neutral-900 overflow-hidden relative">
                    <img 
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-8">
                    <ScrollRevealText className="text-2xl font-light mb-4 block">
                      {service.title}
                    </ScrollRevealText>
                    <ScrollRevealText className="text-white/60 text-sm leading-relaxed block">
                      {service.desc}
                    </ScrollRevealText>
                    <div className="mt-6 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-xs font-mono">Learn More</span>
                      <span>→</span>
                    </div>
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
