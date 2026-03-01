"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";

// Placeholder images for the showcase arc
const projects = [
    { id: 1, title: "Fintech Dashboard", src: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=2070&auto=format&fit=crop" },
    { id: 2, title: "AI Image Generator", src: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2032&auto=format&fit=crop" },
    { id: 3, title: "E-commerce Hub", src: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2064&auto=format&fit=crop" },
    { id: 4, title: "Spatial Compute", src: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=2048&auto=format&fit=crop" },
    { id: 5, title: "Neural Networks", src: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop" },
];

export function ShowcaseSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMounted, setIsMounted] = useState(false);
    const [selectedProject, setSelectedProject] = useState<{ id: number, title: string, src: string } | null>(null);

    // 1. Mouse Tracking with Spring Physics for Inertia
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
    const smoothedX = useSpring(mouseX, springConfig);
    const smoothedY = useSpring(mouseY, springConfig);

    // 2. Map smoothed mouse pos to 3D Rotation (-15deg to 15deg)
    const rotateX = useTransform(smoothedY, [-500, 500], [15, -15]);
    const rotateY = useTransform(smoothedX, [-500, 500], [-15, 15]);

    // Track mouse movement across the full section
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        // Calculate mouse position relative to center of screen
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        mouseX.set(x);
        mouseY.set(y);
    };

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Calculate arc positions for each card based on its index
    const getCardTransforms = (index: number, total: number) => {
        const centerIndex = Math.floor(total / 2);
        const offset = index - centerIndex; // e.g. -2, -1, 0, 1, 2

        // Arc math: spread out horizontally, push down smoothly based on distance from center
        // TIGHTENED SPREAD: the x value is much smaller so images touch/overlap
        const x = offset * 6; // vw spread (reduced from 22vw)
        const y = Math.abs(offset) * 4; // vh push down (creates the curve)
        const rotation = offset * 12; // degrees to tilt (increased for a tighter fan)

        return { x: `${x}vw`, y: `${y}vh`, rotate: rotation };
    };

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
            className="relative w-full h-screen bg-[#F5F5F0] overflow-hidden flex flex-col justify-end pb-12 cursor-crosshair"
        >
            {/* The 3D Parallax Stage */}
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                    perspective: 1200
                }}
                className="absolute inset-0 flex items-center justify-center top-[-10%]"
            >
                {/* The Stacked Image Cards */}
                {isMounted && projects.map((project, i) => {
                    const transforms = getCardTransforms(i, projects.length);
                    const offset = i - Math.floor(projects.length / 2);
                    // The center card is largest, outer cards are slightly scaled down
                    const baseScale = 1 - Math.abs(offset) * 0.05;
                    const baseZDepth = (projects.length - Math.abs(offset)) * 20; // 3D depth separation

                    return (
                        <motion.div
                            key={project.id}
                            initial={{ x: 0, y: "30vh", rotate: 0, scale: 0.5, opacity: 0, z: 0 }}
                            animate={{
                                x: transforms.x,
                                y: transforms.y,
                                rotate: transforms.rotate,
                                scale: baseScale,
                                z: baseZDepth,
                                opacity: 1
                            }}
                            transition={{
                                type: "spring",
                                damping: 20,
                                stiffness: 100,
                                delay: i * 0.1 // Stagger the fan out
                            }}
                            whileHover={{
                                scale: baseScale + 0.1,
                                z: 200, // Move firmly to the front layer
                                rotate: 0, // Straighten out on hover
                                transition: { duration: 0.3 }
                            }}
                            whileTap={{
                                scale: baseScale + 0.05,
                                z: 200,
                                rotate: 0,
                            }}
                            className="absolute origin-bottom cursor-pointer drop-shadow-2xl"
                            onClick={() => setSelectedProject(project)}
                            style={{
                                width: '18vw',
                                minWidth: '180px',
                                maxWidth: '280px',
                                aspectRatio: '3/4',
                                // zIndex removed — relying purely on genuine 3D z-depth to prevent clipping
                            }}
                        >
                            <div className="w-full h-full rounded-2xl overflow-hidden border-4 border-white bg-white shadow-xl relative group">
                                <Image
                                    src={project.src}
                                    alt={project.title}
                                    fill
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <p className="text-white font-serif text-xl">{project.title}</p>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Minimal Typography Navigation */}
            <motion.div
                // Subtle reverse parallax on the text itself
                style={{ x: useTransform(smoothedX, [-500, 500], [20, -20]) }}
                className="relative z-50 w-full px-12 flex justify-between items-end text-neutral-800 uppercase tracking-widest text-[10px] md:text-xs font-semibold"
            >
                <div>
                    <h2 className="mb-1 opacity-50">KurusaIntern™</h2>
                    <p>Interactive Showcase</p>
                </div>

                <div className="text-center hidden md:block">
                    <p className="opacity-50">Drag / Hover to interact</p>
                </div>

                <div className="text-right">
                    <button className="hover:opacity-50 transition-opacity">View All Work →</button>
                    <p className="mt-1 opacity-50">2026 Edition</p>
                </div>
            </motion.div>

            {/* Full-Screen Image Overlay */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 cursor-zoom-out p-4 md:p-12"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full h-full max-w-5xl max-h-[90vh] flex flex-col items-center justify-center cursor-default bg-transparent"
                            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-0 right-0 sm:-top-8 sm:-right-8 text-white/50 hover:text-white z-10 p-2 transition-colors cursor-pointer bg-black/50 rounded-full"
                            >
                                <X className="w-6 h-6" />
                            </button>
                            <div className="relative w-full h-full">
                                <Image
                                    src={selectedProject.src}
                                    alt={selectedProject.title}
                                    fill
                                    className="object-contain rounded-lg drop-shadow-2xl"
                                />
                            </div>
                            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white font-serif text-2xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
                                {selectedProject.title}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </section>
    );
}
