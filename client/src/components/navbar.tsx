import { Link } from "wouter";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import logoImg from "@assets/logo.png";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 transition-all duration-300 mix-blend-difference text-white",
        scrolled ? "py-4 backdrop-blur-sm bg-black/20" : "py-6"
      )}
    >
      <Link href="/">
        <a className="block group">
          <img 
            src={logoImg} 
            alt="ZANO" 
            className="h-6 md:h-8 w-auto invert brightness-0 grayscale transition-transform duration-300 group-hover:scale-110" 
          />
        </a>
      </Link>

      <div className="flex items-center space-x-6 md:space-x-8 font-mono text-xs md:text-sm uppercase tracking-wide">
        <Link href="/about">
          <a className="hidden md:block hover:opacity-70 transition-opacity">About</a>
        </Link>
        <Link href="/projects">
          <a className="hidden md:block hover:opacity-70 transition-opacity">Projects</a>
        </Link>
        <Link href="/service">
          <a className="hidden md:block hover:opacity-70 transition-opacity">Services</a>
        </Link>
        <Link href="/story">
          <a className="hidden md:block hover:opacity-70 transition-opacity">Story</a>
        </Link>
        <Link href="/contact">
          <a className="hidden md:block hover:opacity-70 transition-opacity">Contact</a>
        </Link>
      </div>
    </nav>
  );
}
