import { Navbar } from "@/components/navbar";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import teamImage from "@assets/generated_images/creative_team_collaboration.png";

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      
      <main className="pt-24">
        {/* Header */}
        <section className="px-6 py-24 md:px-12 md:py-32">
          <div className="max-w-7xl mx-auto">
            <ScrollRevealText className="text-5xl md:text-7xl font-light leading-[1.1] mb-8 block">
              About Us
            </ScrollRevealText>
            <ScrollRevealText className="text-xl md:text-2xl font-light text-white/60 max-w-2xl block">
              Discover our story, values, and the creative vision that drives everything we do.
            </ScrollRevealText>
          </div>
        </section>

        {/* About Content */}
        <section className="px-6 py-24 md:px-12 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto">
          <div>
            <div className="flex items-center space-x-2 mb-8">
              <span className="w-2 h-2 bg-white block animate-pulse"></span>
              <span className="font-mono text-xs uppercase text-white/60">Who we are</span>
            </div>
            
            <ScrollRevealText className="text-4xl md:text-6xl font-light leading-[1.1] mb-12 block">
              Creative minds building tomorrow.
            </ScrollRevealText>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-white/10 p-6 aspect-square flex flex-col justify-between hover:bg-white/10 transition-colors group cursor-none">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-xs text-white/50">[01]</span>
                  <div className="w-2 h-2 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="font-mono uppercase text-sm tracking-wider">Creativity</span>
              </div>
              <div className="border border-white/10 p-6 aspect-square flex flex-col justify-between hover:bg-white/10 transition-colors group cursor-none">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-xs text-white/50">[02]</span>
                  <div className="w-2 h-2 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="font-mono uppercase text-sm tracking-wider">Innovation</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-12">
            <ScrollRevealText className="text-lg md:text-xl font-light text-white/80 leading-relaxed block">
              We are a collective of designers, developers, and strategists united by a passion for creating meaningful digital experiences. Our work spans branding, digital design, and innovative solutions that challenge conventions.
            </ScrollRevealText>
            
            <div className="relative aspect-[4/3] w-full bg-neutral-900 overflow-hidden group">
              <img 
                src={teamImage} 
                alt="Team collaboration" 
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 font-mono text-xs text-white bg-black/50 backdrop-blur px-2 py-1 border border-white/10">
                FIG. 01 — TEAM
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
