"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CursorGlow() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);
    const [active, setActive] = useState(false);

    useEffect(() => {
        if (typeof window === "undefined" || window.innerWidth < 768) return;
        setActive(true);
    }, []);

    useEffect(() => {
        if (!active) return;

        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseout", handleMouseLeave);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseout", handleMouseLeave);
        };
    }, [active, isVisible]);

    return (
        <motion.div
            className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
            style={{ opacity: active && isVisible ? 1 : 0 }}
            animate={
                active
                    ? {
                          background: `radial-gradient(520px circle at ${mousePosition.x}px ${mousePosition.y}px, var(--halo), transparent 42%)`,
                      }
                    : {
                          background:
                              "radial-gradient(520px circle at 0px 0px, var(--halo), transparent 42%)",
                      }
            }
            transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
        />
    );
}
