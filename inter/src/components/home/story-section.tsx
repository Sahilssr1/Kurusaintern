"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export function StorySection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Text Separation Animation
            const t1 = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1, // Smooth scrubbing
                },
            });

            // Start state: All text is clustered in the center.
            // End state: Text moves outward to reveal the center and the connecting lines.
            t1.to(".word-1", { x: "-20vw", y: "-15vh", ease: "none" }, 0)
                .to(".word-2", { x: "20vw", y: "-20vh", ease: "none" }, 0)
                .to(".word-3", { x: "-15vw", y: "20vh", ease: "none" }, 0)
                .to(".word-4", { x: "25vw", y: "15vh", ease: "none" }, 0)
                .fromTo(".connecting-line", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, ease: "none" }, 0)
                .fromTo(".methodology-text", { opacity: 0, y: 50 }, { opacity: 1, y: 0, ease: "power2.out" }, 0.5);

            // Falling Arrows Parallax Array
            gsap.to(".arrow-column", {
                y: "100vh",
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.5, // Different scrub rate for parallax
                }
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Helper to render columns of chevrons
    const renderArrowColumn = (className: string) => (
        <div className={cn("arrow-column absolute top-[-50vh] flex flex-col items-center opacity-30 text-emerald-500", className)}>
            {[...Array(20)].map((_, i) => (
                <svg key={i} className="w-6 h-6 my-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                </svg>
            ))}
        </div>
    );

    return (
        // The outer section provides the scroll height (e.g. 300vh for a long scroll animation)
        <section ref={sectionRef} className="relative h-[300vh] bg-zinc-950 text-white font-mono overflow-clip">

            {/* The sticky inner container stays fixed while we scroll through the 300vh parent */}
            <div ref={containerRef} className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">

                {/* Background Grid Overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="absolute left-[20%] top-0 bottom-0 w-[1px] bg-white" />
                    <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-white" />
                    <div className="absolute left-[80%] top-0 bottom-0 w-[1px] bg-white" />
                    <div className="absolute top-[30%] left-0 right-0 h-[1px] bg-white" />
                    <div className="absolute top-[70%] left-0 right-0 h-[1px] bg-white" />
                </div>

                {/* Parallax Arrow Columns */}
                {renderArrowColumn("left-[10%]")}
                {renderArrowColumn("left-[40%]")}
                {renderArrowColumn("left-[70%]")}
                {renderArrowColumn("left-[90%]")}

                {/* Central Animated Text Content */}
                <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center z-10 text-center uppercase tracking-tighter">

                    {/* The Splitting Words */}
                    <div className="relative flex flex-col items-center justify-center text-4xl sm:text-6xl md:text-8xl font-bold text-slate-100">
                        <div className="word-1 absolute z-20 whitespace-nowrap">KURUSAINTERN</div>
                        <div className="word-2 absolute z-20 whitespace-nowrap text-emerald-400">BRIDGES THE</div>
                        <div className="word-3 absolute z-20 whitespace-nowrap">GAP TO</div>
                        <div className="word-4 absolute z-20 whitespace-nowrap text-emerald-400">REAL EXECUTION</div>

                        {/* Connecting Line that reveals as text splits apart */}
                        <div className="connecting-line absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[2px] bg-emerald-500/50 z-10 origin-center" />
                    </div>

                    {/* Secondary Text that fades in once words have split */}
                    <div className="methodology-text absolute top-[60%] w-full max-w-2xl px-6">
                        <h3 className="text-emerald-400 font-semibold mb-4 tracking-widest text-sm md:text-base">THE METHODOLOGY</h3>
                        <p className="text-white/60 text-sm md:text-lg leading-relaxed lowercase font-sans">
                            traditional education tells you what to do. our curriculum replicates real studio environments.
                            you will handle lifecycles, code reviews, and present work exactly as you would to stakeholders.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}
