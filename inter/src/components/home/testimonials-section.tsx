"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function TestimonialsSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const inViewRef = useRef<HTMLDivElement>(null);

    // Parallax effect as you scroll past the section
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yFloat = useTransform(scrollYProgress, [0, 1], [-60, 60]);

    // Track when the framed box is in view to trigger the sequence
    const isInView = useInView(inViewRef, { once: true, margin: "-100px" });

    return (
        <section ref={containerRef} className="py-32 px-6 md:px-12 border-t border-white/5 overflow-hidden bg-[#050505]">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">

                {/* Cinematic Drop Area */}
                <motion.div
                    ref={inViewRef}
                    style={{ y: yFloat }}
                    className="w-full lg:w-1/2 relative flex justify-center perspective-1200 h-[600px] items-end pb-12"
                >
                    {/* The Framed Box (Pedestal) - Already on the ground */}
                    <div className="absolute bottom-0 w-[90%] max-w-lg h-32 border-x border-b border-white/10 rounded-b-3xl bg-gradient-to-t from-emerald-900/20 to-transparent flex items-end justify-center pb-4 shadow-[0_20px_50px_-15px_rgba(16,185,129,0.1)]">
                        <div className="w-1/2 h-1 bg-emerald-500/50 blur-sm rounded-full absolute bottom-[-1px]" />
                        <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 font-semibold absolute top-4">Secure Vault</p>
                    </div>

                    {/* Landing Glow/Impact Particles (Triggered upon landing) */}
                    {isInView && (
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: [0.5, 2, 2.5], opacity: [0, 0.8, 0] }}
                            transition={{ duration: 1.2, ease: "easeOut", delay: 1.1 }} // Delays until the drop hits
                            className="absolute bottom-16 w-64 h-32 bg-emerald-500/40 blur-[50px] rounded-[100%] pointer-events-none z-0"
                        />
                    )}

                    {/* The Dropping Certificate */}
                    {isInView && (
                        <motion.div
                            // Smoother drop: Starts high but not excessively, gentle rotation, clear fade in
                            initial={{ y: -300, scale: 0.95, rotateZ: 5, rotateX: 10, opacity: 0 }}
                            animate={{ y: 0, scale: 1, rotateZ: -2, rotateX: 0, opacity: 1 }}
                            transition={{
                                duration: 1.4,
                                ease: [0.16, 1, 0.3, 1], // Very deep, smooth ease-out (like a decelerating hovercraft)
                                delay: 0.3
                            }}
                            className="relative w-full max-w-sm bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/10 border-t-white/30 rounded-3xl p-6 shadow-[0_0_100px_-20px_rgba(16,185,129,0.2)] flex flex-col gap-6 z-10 origin-bottom"
                        >
                            {/* Certificate Inner Content */}
                            <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/5 mb-2 relative group bg-black">
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-emerald-900/60 z-10 mix-blend-overlay" />
                                <Image
                                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
                                    alt="Code Validation"
                                    fill
                                    className="w-full h-full object-cover opacity-90 sepia-[0.2]"
                                />
                                <div className="absolute top-4 right-4 z-20">
                                    <div className="bg-black/50 backdrop-blur-md border border-white/10 rounded-full p-2">
                                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-1 items-center text-center">
                                <p className="text-[10px] tracking-widest uppercase text-emerald-400 font-semibold mb-1">Blockchain Verified</p>
                                <h4 className="font-serif text-2xl text-white">Frontend Architecture</h4>
                            </div>

                            <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                                <div>
                                    <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1">Awarded to</p>
                                    <p className="text-sm font-medium text-white">Sahil Rajput</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1">Signature</p>
                                    <p className="text-xs font-mono text-emerald-400/80">0x8f2a...c91e</p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </motion.div>

                {/* Text and CTAs */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
                    className="w-full lg:w-1/2"
                >
                    <h2 className="text-sm font-medium tracking-[0.2em] uppercase text-emerald-500 mb-4 flex items-center gap-2">
                        <span className="w-4 h-[1px] bg-emerald-500" /> The Result
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-serif mb-8 leading-tight text-white/90">
                        Immutable proof of your <span className="italic">real work.</span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-10 max-w-md text-lg">
                        Instead of a PDF that anyone can forge, we issue cryptographic certificates tied directly to the GitHub repositories you complete. It&apos;s printed on-chain.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button size="lg" className="bg-white text-black hover:bg-neutral-200 border-0 rounded-full h-12 px-8">Verify Certificates</Button>
                        <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 disabled text-white rounded-full h-12 px-8 group relative overflow-hidden">
                            <span className="relative z-10">Explore Vault</span>
                            <div className="absolute inset-0 bg-emerald-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
