"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface TimelineItemProps {
    company: string;
    role: string;
    impact: string;
    delay?: number;
    logo?: string;
    slug?: string;
}

const MotionLink = motion(Link);

export function TimelineItem({ company, role, impact, delay = 0, logo, slug }: TimelineItemProps) {
    const content = (
        <>
            <div className="hidden md:absolute md:left-[50%] md:top-0 md:bottom-0 md:block md:-ml-px md:w-px md:bg-border" />
            <div className="flex flex-col md:flex-row md:justify-between mb-8 group">
                <div className="absolute left-0 top-1.5 h-3 w-3 rounded-full border border-border bg-background md:left-[50%] md:-ml-[6px] transition-colors group-hover:bg-foreground group-hover:border-foreground" />
                <div className="mb-2 md:mb-0 md:w-[45%] pr-4 md:grid md:grid-cols-[96px_1fr] md:gap-4 md:items-center">
                    <div className="w-24 h-24 shrink-0 flex items-center justify-center md:col-start-1">
                        {logo ? (
                            <div className="relative w-full h-full">
                                <Image src={logo} alt={company} fill className="object-contain" sizes="96px" />
                            </div>
                        ) : null}
                    </div>
                    <div className="md:col-start-2 md:text-right">
                        <h4 className="text-lg font-medium text-foreground">{company}</h4>
                        <span className="text-sm font-medium text-muted-foreground">{role}</span>
                    </div>
                </div>
                <div className="md:w-[45%] pl-4 md:pl-8">
                    <p className="text-base text-muted-foreground leading-relaxed">{impact}</p>
                </div>
            </div>
        </>
    );

    const baseClassName = "relative pl-8 md:pl-0 block";

    if (slug) {
        return (
            <MotionLink
                href={`/experience/${slug}`}
                className={`${baseClassName} cursor-pointer hover:opacity-90 transition-opacity`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay, ease: "easeOut" }}
            >
                {content}
            </MotionLink>
        );
    }

    return (
        <motion.div
            className={baseClassName}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay, ease: "easeOut" }}
        >
            {content}
        </motion.div>
    );
}
