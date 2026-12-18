import { useEffect, useRef } from "react";
import { animasiGlobal } from "@/lib/gsap";

const useGsapAnimation = (dependency) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = animasiGlobal(containerRef.current);

    return () => ctx.revert();
  }, [dependency]);

  return containerRef;
};

export default useGsapAnimation;