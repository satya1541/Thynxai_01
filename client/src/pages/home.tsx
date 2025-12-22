import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { CustomCursor } from "@/components/custom-cursor";
import { ScrollRevealText } from "@/components/scroll-reveal-text";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black cursor-none">
      <CustomCursor />
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Marquee Section */}
        <div className="relative z-20 w-full overflow-hidden border-y border-white/10 bg-black py-4 md:py-6">
          <div className="flex whitespace-nowrap mask-image-linear-gradient(to right, transparent, black, transparent)">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="flex space-x-12 w-max"
            >
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex items-center space-x-12 text-sm md:text-base font-mono uppercase tracking-widest text-white/80">
                  <span>Crafted With Precision</span>
                  <span className="text-white/30">From Core Actions</span>
                  <span>(+)</span>
                  <span>Creative Engine</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Mission Section */}
        <section className="relative z-20 px-6 py-24 md:px-12 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto">
          <div>
            <div className="flex items-center space-x-2 mb-8">
              <span className="w-2 h-2 bg-white block animate-pulse"></span>
              <span className="font-mono text-xs uppercase text-white/60">Who we are?</span>
            </div>
            
            <ScrollRevealText className="text-4xl md:text-6xl font-light leading-[1.1] mb-12 block">
              Our mission is clear.
            </ScrollRevealText>
            <ScrollRevealText className="text-4xl md:text-6xl font-light leading-[1.1] mb-12 block opacity-50" staggerDelay={0.06}>
              Creativity in motion.
            </ScrollRevealText>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-white/10 p-6 aspect-square flex flex-col justify-between hover:bg-white/10 transition-colors group cursor-none">
                 <div className="flex justify-between items-start">
                    <span className="font-mono text-xs text-white/50">[01]</span>
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
                 <span className="font-mono uppercase text-sm tracking-wider">Vision</span>
              </div>
              <div className="border border-white/10 p-6 aspect-square flex flex-col justify-between hover:bg-white/10 transition-colors group cursor-none">
                 <div className="flex justify-between items-start">
                    <span className="font-mono text-xs text-white/50">[02]</span>
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
                 <span className="font-mono uppercase text-sm tracking-wider">Mission</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col justify-between space-y-12">
            <ScrollRevealText className="text-xl md:text-2xl font-light text-white/80 max-w-md ml-auto leading-relaxed block">
              Your collaborator. Your creative engine. And your partner in growth. We build ideas and design experiences that stay in mind.
            </ScrollRevealText>
            
            <div className="relative aspect-[4/3] w-full bg-neutral-900 overflow-hidden group">
               <img 
                 src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop" 
                 alt="Digital Art" 
                 className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <div className="absolute bottom-4 left-4 font-mono text-xs text-white bg-black/50 backdrop-blur px-2 py-1 border border-white/10">
                 FIG. 01 — CORE
               </div>
            </div>
          </div>
        </section>

        {/* Evolution/Services Section */}
        <section className="px-6 py-24 md:px-12 border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-16">
               <ScrollRevealText className="text-3xl md:text-5xl font-light block">
                 Evolution
               </ScrollRevealText>
               <span className="font-mono text-white/50 bg-white/5 px-2 py-1 rounded">/02</span>
            </div>

            <div className="space-y-0">
              {[
                { year: "2023", title: "Brand Identity Development", desc: "ZANO expanded services into brand identity development." },
                { year: "2024", title: "Full Creative Agency", desc: "ZANO evolved into a full creative agency & creative partner." },
                { year: "2025", title: "Future Forward", desc: "ZANO moves forward to help brands build something lasting." },
              ].map((item, index) => (
                <div key={index} className="group border-t border-white/10 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 hover:bg-white/5 transition-colors cursor-none relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="md:col-span-2 font-mono text-white/50 text-sm flex flex-col justify-between">
                    <span>{item.year}</span>
                    <div className="hidden group-hover:flex flex-col space-y-1 text-[10px] opacity-50">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i}>{Math.floor(Math.random() * 9)}</span>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-6">
                    <ScrollRevealText className="text-2xl md:text-3xl mb-4 group-hover:translate-x-4 transition-transform duration-300 font-light block">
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

        {/* Selected Works */}
        <section id="projects" className="px-6 py-24 md:px-12 bg-neutral-950">
           <div className="max-w-7xl mx-auto mb-16 flex items-center justify-between">
              <ScrollRevealText className="text-3xl md:text-5xl font-light block">
                Selected Works
              </ScrollRevealText>
              <span className="font-mono text-sm border border-white/20 px-3 py-1 rounded-full">(2021-2025)</span>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24">
             <div className="space-y-16 md:space-y-32">
               <div className="group relative cursor-none">
                 <div className="aspect-[4/5] bg-neutral-900 overflow-hidden relative">
                   <div className="absolute inset-0 bg-white/5 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                   <img 
                     src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop" 
                     alt="Project 1" 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                   />
                 </div>
                 <div className="mt-6 border-b border-white/10 pb-4 flex justify-between items-end">
                   <div>
                     <ScrollRevealText className="text-2xl font-light block">
                       Lumins Studio
                     </ScrollRevealText>
                     <ScrollRevealText className="text-sm text-white/50 font-mono mt-2 block">
                       UI/UX Design
                     </ScrollRevealText>
                   </div>
                   <span className="font-mono text-xs border border-white/20 px-2 py-1">[01]</span>
                 </div>
               </div>
               
               <div className="group relative cursor-none">
                 <div className="aspect-square bg-neutral-900 overflow-hidden relative">
                   <div className="absolute inset-0 bg-white/5 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                   <img 
                     src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop" 
                     alt="Project 3" 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                   />
                 </div>
                 <div className="mt-6 border-b border-white/10 pb-4 flex justify-between items-end">
                   <div>
                     <ScrollRevealText className="text-2xl font-light block">
                       Velos Collective
                     </ScrollRevealText>
                     <ScrollRevealText className="text-sm text-white/50 font-mono mt-2 block">
                       Visual Direction
                     </ScrollRevealText>
                   </div>
                   <span className="font-mono text-xs border border-white/20 px-2 py-1">[03]</span>
                 </div>
               </div>
             </div>

             <div className="space-y-16 md:space-y-32 md:pt-32">
               <div className="group relative cursor-none">
                 <div className="aspect-square bg-neutral-900 overflow-hidden relative">
                   <div className="absolute inset-0 bg-white/5 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                   <img 
                     src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop" 
                     alt="Project 2" 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                   />
                 </div>
                 <div className="mt-6 border-b border-white/10 pb-4 flex justify-between items-end">
                   <div>
                     <ScrollRevealText className="text-2xl font-light block">
                       Arka Living
                     </ScrollRevealText>
                     <ScrollRevealText className="text-sm text-white/50 font-mono mt-2 block">
                       Campaign Launch
                     </ScrollRevealText>
                   </div>
                   <span className="font-mono text-xs border border-white/20 px-2 py-1">[02]</span>
                 </div>
               </div>

               <div className="group relative cursor-none">
                 <div className="aspect-[4/5] bg-neutral-900 overflow-hidden relative">
                   <div className="absolute inset-0 bg-white/5 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                   <img 
                     src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2724&auto=format&fit=crop" 
                     alt="Project 4" 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                   />
                 </div>
                 <div className="mt-6 border-b border-white/10 pb-4 flex justify-between items-end">
                   <div>
                     <ScrollRevealText className="text-2xl font-light block">
                       Kiros
                     </ScrollRevealText>
                     <ScrollRevealText className="text-sm text-white/50 font-mono mt-2 block">
                       Content System
                     </ScrollRevealText>
                   </div>
                   <span className="font-mono text-xs border border-white/20 px-2 py-1">[04]</span>
                 </div>
               </div>
             </div>
           </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="px-6 py-24 md:px-12 border-t border-white/10 bg-black text-white relative overflow-hidden">
          {/* Background grid for footer */}
          <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            <div className="md:col-span-2">
              <ScrollRevealText className="text-5xl md:text-9xl font-light tracking-tighter mb-8 leading-[0.8] block">
                Let's Talk.
              </ScrollRevealText>
              <a href="mailto:zano@fk.com" className="text-xl md:text-2xl hover:underline decoration-1 underline-offset-8 font-mono inline-block">zano@fk.com</a>
            </div>
            
            <div className="md:col-span-1 space-y-8 pt-8">
               <div>
                 <h5 className="font-mono text-xs uppercase text-white/50 mb-4 border-b border-white/10 pb-2">Sitemap</h5>
                 <ul className="space-y-3 text-sm font-light">
                   <li><a href="#" className="hover:text-white/70 hover:pl-2 transition-all">About Us</a></li>
                   <li><a href="#" className="hover:text-white/70 hover:pl-2 transition-all">Story</a></li>
                   <li><a href="#" className="hover:text-white/70 hover:pl-2 transition-all">Service</a></li>
                   <li><a href="#" className="hover:text-white/70 hover:pl-2 transition-all">Impact</a></li>
                 </ul>
               </div>
            </div>

            <div className="md:col-span-1 space-y-8 pt-8">
               <div>
                 <h5 className="font-mono text-xs uppercase text-white/50 mb-4 border-b border-white/10 pb-2">Socials</h5>
                 <ul className="space-y-3 text-sm font-light">
                   <li><a href="#" className="hover:text-white/70 hover:pl-2 transition-all">X (Twitter)</a></li>
                   <li><a href="#" className="hover:text-white/70 hover:pl-2 transition-all">LinkedIn</a></li>
                   <li><a href="#" className="hover:text-white/70 hover:pl-2 transition-all">Instagram</a></li>
                 </ul>
               </div>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-white/40">
            <p>&copy; 2025 ZANO. All rights reserved.</p>
            <div className="flex items-center space-x-4">
               <span>Made by Slidesignus</span>
               <span>|</span>
               <span>Powered by Replit</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
