import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

interface ScrollRevealTextProps {
  children: string;
  className?: string;
  staggerDelay?: number;
}

export function ScrollRevealText({
  children,
  className = "",
  staggerDelay = 0.05,
}: ScrollRevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const words = children.split(" ");

  return (
    <div ref={ref} className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ 
            opacity: 0.15,
            filter: "brightness(0.3)"
          }}
          animate={
            isInView
              ? { 
                  opacity: 1,
                  filter: "brightness(1)"
                }
              : { 
                  opacity: 0.15,
                  filter: "brightness(0.3)"
                }
          }
          transition={{
            duration: 0.6,
            delay: index * staggerDelay,
            ease: "easeOut",
          }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}
