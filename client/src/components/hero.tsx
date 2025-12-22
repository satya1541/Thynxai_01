import { motion } from "framer-motion";
import { useRef } from "react";
import heroVideo from "@assets/Zano_Website_Page_Template_for_Webflow_1766396844999.mp4";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Hero Line with Content */}
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-center">
        {/* Horizontal Line */}
        <div className="absolute w-full h-[1px] bg-white/30 top-1/2 -translate-y-1/2" />

        {/* Content Below Line */}
        <div className="relative w-full flex items-end justify-between px-6 md:px-12 pt-8">
          {/* Left Dot */}
          <div className="w-2 h-2 bg-white rounded-full flex-shrink-0 absolute left-6 md:left-12 top-1/2 -translate-y-1/2" />

          {/* Left Text */}
          <div className="flex-1 px-8 font-mono text-xs md:text-sm text-white/70">
            2025
          </div>

          {/* Center Title */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-shrink-0 tracking-tighter text-white leading-none select-none whitespace-nowrap"
            style={{ 
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 500,
              fontSize: "134px",
              letterSpacing: "0.1em" 
            }}
          >
            ZANO
          </motion.h1>

          {/* Right Text */}
          <div className="flex-1 px-8 text-right font-mono text-xs md:text-sm text-white/70">
            We craft digital
          </div>

          {/* Right Dot */}
          <div className="w-2 h-2 bg-white rounded-full flex-shrink-0 absolute right-6 md:right-12 top-1/2 -translate-y-1/2" />
        </div>
      </div>
    </div>
  );
}
