"use client";

import { useState, useEffect } from "react";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Container } from "../ui/Container";
import { motion } from "framer-motion";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled
                ? "border-b border-border bg-background/80 backdrop-blur-md"
                : "bg-transparent py-4"
                }`}
        >
            <Container className="flex h-16 items-center justify-between">
                <a href="/" className="text-lg font-bold tracking-tight">
                    A<span className="text-muted-foreground">SN</span>
                </a>

                <nav className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <div className="hidden md:flex items-center gap-6">
                        <a href="/#work" className="hover:text-foreground transition-colors">
                            Projects
                        </a>
                        <a href="/#experience" className="hover:text-foreground transition-colors">
                            Experience
                        </a>
                        <a href="/beyond" className="hover:text-foreground transition-colors">
                            Beyond
                        </a>
                        <a href="/#contact" className="hover:text-foreground transition-colors">
                            Contact
                        </a>
                    </div>
                    <ThemeToggle />
                </nav>
            </Container>
        </motion.header>
    );
}
