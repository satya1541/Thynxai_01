import { Link } from "wouter";
import { Navbar } from "@/components/navbar";
import { CustomCursor } from "@/components/custom-cursor";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black cursor-none flex flex-col">
      <CustomCursor />
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="relative">
          <h1 className="text-[20vw] font-bold leading-none font-sans opacity-20 select-none">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="text-center">
               <h2 className="text-4xl md:text-6xl font-light mb-4">Page Not Found</h2>
               <p className="text-white/50 font-mono mb-8">The digital artifact you are looking for does not exist.</p>
               
               <Link href="/">
                 <a className="inline-block border border-white/20 px-8 py-3 font-mono text-sm uppercase hover:bg-white hover:text-black transition-colors">
                   Return to Core
                 </a>
               </Link>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
