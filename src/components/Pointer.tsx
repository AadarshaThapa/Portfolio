"use client";
import { useEffect, useRef } from "react";
import { usePreferences } from "./Preferences";

// The cursor stays native for touch, text fields, dialogs and reduced motion.
export default function Pointer() {
  const ref = useRef<HTMLDivElement>(null);
  const { motion } = usePreferences();
  useEffect(() => {
    const dot = ref.current;
    if (!motion || !dot || !matchMedia("(pointer:fine)").matches) return;
    function hide() {
      document.documentElement.classList.remove("has-dot");
    }
    function move(event: PointerEvent) {
      const target = event.target as HTMLElement;
      if (
        event.pointerType !== "mouse" ||
        target.closest("dialog,input,textarea,select,summary,[contenteditable]")
      )
        return hide();
      document.documentElement.classList.add("has-dot");
      dot!.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [motion]);
  return <div aria-hidden className="pointer-dot" ref={ref} />;
}
