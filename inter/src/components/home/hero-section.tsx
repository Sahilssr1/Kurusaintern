"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Sparkles, Cpu, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";

const HeroSpline = dynamic(
    () => import("@/components/ui/hero-spline").then((mod) => mod.HeroSpline),
    { ssr: false }
);


// Register ScrollTrigger
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// Utility to split text into span-wrapped words/characters
const SplitText = ({ text, className }: { text: string; className?: string }) => {
    return (
        <span aria-label={text} className={cn("inline-block", className)}>
            {text.split(" ").map((word, wordIdx) => (
                <span key={wordIdx} className="inline-block whitespace-nowrap overflow-hidden mr-[0.2em] relative">
                    <span className="split-word inline-block origin-bottom">{word}</span>
                </span>
            ))}
        </span>
    );
};

export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cameraRigRef = useRef<HTMLDivElement>(null);

    // GSAP Timelines
    useGSAP(() => {

        // 1. Ambient Floating Particles (Independent of Scroll)
        gsap.to(".orb-1", { y: -50, x: 30, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut" });
        gsap.to(".orb-2", { y: 40, x: -40, duration: 5, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1 });
        gsap.to(".orb-3", { scale: 1.2, rotation: 15, duration: 6, yoyo: true, repeat: -1, ease: "sine.inOut" });

        // 2. The Main Scrub Timeline (Strict 60fps Optimization)
        const tl = gsap.timeline({
            defaults: {
                // Force GPU hardware acceleration on all tweens
                force3D: true,
                ease: "none", // Prevent compounding easing functions inside the scrub
            },
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: 1, // Ultra-smooth dampening
                anticipatePin: 1, // Prevent white flashes on pinning
                fastScrollEnd: true, // Jump to end if scrolled incredibly fast
            }
        });

        // Intro: Stagger split words immediately when page loads
        gsap.from(".seq-1 .split-word", {
            y: "120%",
            opacity: 0,
            rotateZ: 10,
            duration: 1.5,
            stagger: 0.1,
            ease: "circ.out",
            delay: 0.2
        });

        gsap.from(".seq-1-badge", { opacity: 0, scale: 0.8, duration: 1, delay: 1, ease: "back.out(1.7)" });

        // A. Camera Push: Zoom deep into the Z-axis (further optimized for mobile/lag)
        tl.to(cameraRigRef.current, {
            scale: 1.5, // Drastically reduced from 2.2 to prevent excessive layer repaints and screen overflow
            transformOrigin: "50% 50%", // Center zoom
            ease: "power1.inOut", // Smooth acceleration/deceleration
        }, 0);

        // B. Sequence 1 Leaves
        tl.to(".seq-1", {
            opacity: 0,
            y: -100, // Moves up relative to camera
            duration: 1,
        }, 0);

        // C. Sequence 2 (Pedagogy) Enters & Exits
        tl.fromTo(".seq-2",
            { opacity: 0, y: 150, scale: 0.8 }, // Starts low and small (blur removed for performance)
            { opacity: 1, y: 0, scale: 1, duration: 1 },
            1 // Scroll progress 1
        )
            // Leaves
            .to(".seq-2",
                { opacity: 0, y: -200, scale: 1.2, duration: 1 },
                3
            );

        // D. Sequence 3 (Validation) Enters & Exits
        tl.fromTo(".seq-3",
            { opacity: 0, y: 200, scale: 0.8 },
            { opacity: 1, y: 0, scale: 1, duration: 1 },
            3.5
        )
            .to(".seq-3",
                { opacity: 0, y: -250, scale: 1.2, duration: 1 },
                5.5
            );

        // E. Sequence 4 (CTA) Enters
        tl.fromTo(".seq-4",
            { opacity: 0, scale: 0.5, y: 100 },
            { opacity: 1, scale: 1, y: 0, duration: 1, ease: "back.out(1.2)" },
            6
        );

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative w-full h-[400vh] bg-zinc-950 text-white">

            {/* The Sticky Viewport */}
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">

                {/* Spline 3D Background layer */}
                <div className="absolute inset-0 z-0">
                    <HeroSpline
                        scene="/scene.splinecode"
                        className="opacity-100 transition-opacity duration-1000"
                    />
                    <div className="absolute inset-0 bg-zinc-950/20 pointer-events-none" />
                </div>

                {/* Floating Glow Orbs (Ambient, inside viewport but behind camera) 
                    MASSIVE PERFORMANCE FIX: Removed expensive CSS `filter: blur()`. 
                    Using pure CSS radial gradients instead, solving mobile GPU lag entirely.
                */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden will-change-transform transform-gpu">
                    <div className="orb-1 absolute top-[10%] left-[20%] w-[400px] h-[400px] rounded-full" style={{ background: 'radial-gradient(circle at center, rgba(16,185,129,0.15) 0%, transparent 70%)' }} />
                    <div className="orb-2 absolute bottom-[20%] right-[15%] w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle at center, rgba(99,102,241,0.15) 0%, transparent 70%)' }} />
                    <div className="orb-3 absolute top-[40%] left-[60%] w-[300px] h-[300px] rounded-full" style={{ background: 'radial-gradient(circle at center, rgba(14,165,233,0.15) 0%, transparent 70%)' }} />
                </div>

                {/* The Camera Rig - EVERYTHING inside this scales up drastically */}
                {/* PERFORMANCE FIX: Added will-change-transform and transform-gpu hardware acceleration */}
                <div ref={cameraRigRef} className="relative z-10 w-full h-full flex items-center justify-center will-change-transform transform-gpu pointer-events-none">

                    <div className="relative w-full max-w-7xl mx-auto px-4 md:px-8 h-full flex items-center justify-center">

                        {/* Sequence 1: Initial Hero Title */}
                        <div className="seq-1 absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-10">
                            <div className="seq-1-badge inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl mb-8 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                                <Sparkles className="w-4 h-4 text-emerald-400" />
                                <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/90 font-semibold">The Ultimate Execution Ground</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[8rem] font-sans font-bold tracking-tighter text-white leading-[0.9] mb-4 sm:mb-8 md:flex md:flex-col items-center">
                                <SplitText text="KURUSA" className="text-3d text-white md:mr-6 !mb-2 drop-shadow-2xl" />
                                <SplitText text="INTERN." className="text-3d-emerald text-emerald-400 drop-shadow-2xl" />
                            </h1>

                            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/50 font-light max-w-xl mx-auto leading-relaxed px-4">
                                <SplitText text="Scroll to discover how we bridge the gap between abstract theory and real-world execution." />
                            </p>
                        </div>

                        {/* Sequence 2: The Pedagogy Card */}
                        <div className="seq-2 absolute inset-0 flex items-center justify-start px-4 md:px-16 pointer-events-none opacity-0 z-20">
                            <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl">
                                <Cpu className="w-8 h-8 text-emerald-400 mb-6" />
                                <h2 className="text-2xl md:text-3xl font-serif text-white mb-4 leading-tight">Autonomous Systems.<br /><span className="italic text-white/70">Real Intelligence.</span></h2>
                                <p className="text-sm text-white/60 leading-relaxed font-light">
                                    Forget sanitized datasets. You are diving into massive neural models and robotics codebases. You will train them. You will optimize them. You will build the future.
                                </p>
                            </div>
                        </div>

                        {/* Sequence 3: The Validation Card */}
                        <div className="seq-3 absolute inset-0 flex items-center justify-end px-4 md:px-16 pointer-events-none opacity-0 z-30">
                            <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl">
                                <Network className="w-8 h-8 text-indigo-400 mb-6" />
                                <h2 className="text-2xl md:text-3xl font-serif text-white mb-4 leading-tight">Algorithmic<br /><span className="italic text-white/70">Precision.</span></h2>
                                <p className="text-sm text-white/60 leading-relaxed font-light">
                                    Every pipeline you build, every parameter you tune is analyzed dynamically. At the end, you receive an immutable certificate verifying your exact technical execution in the system.
                                </p>
                            </div>
                        </div>

                        {/* Sequence 4: The Final CTA */}
                        <div className="seq-4 absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-auto opacity-0 z-40">
                            <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 mb-4 md:mb-6 blur-[2px]">
                                <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-emerald-400 -rotate-45" />
                            </div>
                            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-5 md:mb-8 leading-none tracking-tighter">
                                Ready to <br /><span className="italic text-emerald-400">execute?</span>
                            </h2>
                            <div className="flex flex-col sm:flex-row gap-4 mt-4 sm:mt-6">
                                <Button size="lg" className="h-12 md:h-14 px-8 md:px-10 text-sm md:text-base bg-white text-black hover:bg-neutral-200 rounded-full group font-medium shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                                    Apply Now
                                    <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                                <Button size="lg" variant="outline" className="h-12 md:h-14 px-8 md:px-10 text-sm md:text-base border-white/20 text-white hover:bg-white/10 rounded-full font-medium backdrop-blur-md">
                                    View Curriculum
                                    <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 opacity-50" />
                                </Button>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Vertical Scroll progress line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-24 w-[1px] bg-gradient-to-b from-transparent to-white/30" />
                <span className="absolute bottom-28 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] font-semibold text-white/40 rotate-90 origin-left">
                    Scroll
                </span>

            </div>
        </section>
    );
}
