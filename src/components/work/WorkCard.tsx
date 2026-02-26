"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface WorkCardProps {
    title: string;
    outcome: string;
    tags: string[];
    link?: string;
    image?: string;
    /** Optional object-position for the image (e.g. "center 65%"). */
    imagePosition?: string;
    status?: string;
}

const MotionLink = motion(Link);

export function WorkCard({ title, outcome, tags, link, image, imagePosition, status }: WorkCardProps) {
    const Comp = link ? MotionLink : motion.a;
    const href = link || "#";
    return (
        <Comp
            href={href}
            className={cn(
                "group block w-full rounded-2xl border border-border bg-card p-1 md:p-2 transition-all",
                "hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgb(255,255,255,0.02)]",
                "hover:-translate-y-[2px]"
            )}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
            <span className="flex flex-col h-full w-full overflow-hidden rounded-xl">
                {/* Image on top, full card width */}
                <div className="relative h-60 w-full shrink-0 overflow-hidden bg-muted/50 rounded-t-lg border-b border-border">
                    {image ? (
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover"
                            style={imagePosition ? { objectPosition: imagePosition } : undefined}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content below */}
                <div className="flex flex-col justify-between p-6 md:p-8">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
                                {status && (
                                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                                        {status}
                                    </span>
                                )}
                            </div>
                            <div className="text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground">
                                <ArrowUpRight className="h-5 w-5" />
                            </div>
                        </div>
                        <p className="text-base text-muted-foreground leading-relaxed font-medium">
                            {outcome}
                        </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground/80"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </span>
        </Comp>
    );
}
