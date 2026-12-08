import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useImperativeHandle, useRef, type ReactNode, type Ref } from "react";

interface ToggleProps {
  children: ReactNode;
  className?: string;
  isActive: boolean;
  setIsActive: (active: boolean) => void;
  side?: "left" | "right";
  duration?: number;
  delay?: number;
  ease?: string;
  ref?: Ref<ToggleRef>;
}

export interface ToggleRef {
  open: () => void;
  close: () => void;
}

const Toggle = ({
  children,
  className = "",
  isActive,
  setIsActive,
  side = "right",
  duration = 0.5,
  delay = 0,
  ease = "power2.out",
  ref,
}: ToggleProps) => {
  const sideRef = useRef<HTMLElement>(null);
  const direction = side === "right" ? "100%" : "-100%";

  // plain functions: only called from effects / event handlers, never during render
  const open = () => {
    if (!sideRef.current) return;
    gsap.fromTo(
      sideRef.current,
      { x: direction },
      { x: "0%", duration, delay, ease, overwrite: true },
    );
  };

  const close = () => {
    if (!sideRef.current) return;
    gsap.to(sideRef.current, {
      x: direction,
      duration,
      ease: "power2.in",
      overwrite: true,
      onComplete: () => setIsActive(false),
    });
  };

  useImperativeHandle(ref, () => ({ open, close }));

  // open animation runs inside useGSAP, so GSAP cleans it up automatically
  useGSAP(
    () => {
      if (isActive) open();
    },
    { dependencies: [isActive], scope: sideRef },
  );

  // stop a running close animation if the component unmounts
  useEffect(() => {
    const el = sideRef.current;
    return () => {
      if (el) gsap.killTweensOf(el);
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <aside
      ref={sideRef}
      className={`fixed inset-y-0 ${
        side === "right" ? "right-0" : "left-0"
      } z-50 min-h-dvh w-full overflow-y-auto  ${className}`}
      style={{ transform: `translateX(${direction})` }}
    >
      {children}
    </aside>
  );
};

export default Toggle;