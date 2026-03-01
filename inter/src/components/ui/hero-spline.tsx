"use client";

import { Suspense, lazy, useState, useEffect } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface HeroSplineProps {
    scene: string;
    className?: string;
}

export function HeroSpline({ scene, className }: HeroSplineProps) {
    const [isMobile, setIsMobile] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Detect mobile users to disable heavy 3D scene (Performance Rule #8)
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // If on mobile, don't even mount the heavy 3D canvas
    if (isMobile) {
        return (
            <div className={`relative w-full h-full bg-[#050505] flex items-center justify-center ${className || ''}`}>
                <div className="text-zinc-500 font-serif opacity-50 text-sm tracking-widest">
                    [ 3D Scene Disabled on Mobile ]
                </div>
            </div>
        );
    }

    return (
        <div className={`relative w-full h-full ${className || ''}`}>
            {/* Show loader until the scene formally calls onLoad() */}
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#050505] z-10 transition-opacity duration-500">
                    <div className="w-12 h-12 rounded-full border-2 border-zinc-800 border-t-emerald-500 animate-spin" />
                </div>
            )}

            <Suspense fallback={null}>
                <div className="relative w-full h-full overflow-hidden">
                    <Spline
                        scene={scene}
                        onLoad={() => setIsLoaded(true)}
                        className="w-full h-full spline-watermark-hider"
                        style={{
                            opacity: isLoaded ? 1 : 0,
                            transition: 'opacity 1s ease-in-out',
                            position: 'relative',
                            zIndex: 1
                        }}
                    />

                    {/* 
                     * Since Spline forces the watermark INSIDE the shadow DOM/Canvas now, 
                     * the most reliable non-subscription way to hide it is a physical overlay
                     * blocking the bottom-right corner.
                     */}
                    {isLoaded && (
                        <div
                            className="absolute bottom-2 right-4 w-[160px] h-[40px] z-50 rounded-md pointer-events-none backdrop-blur-2xl bg-[#E6E6E6]/60"
                        />
                    )}
                </div>
            </Suspense>
        </div>
    );
}
