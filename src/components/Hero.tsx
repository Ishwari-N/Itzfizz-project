"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Headline from "./Headline";
import CarTrack from "./CarTrack";
import MetricCard from "./MetricCard";

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!containerRef.current) return;

        // --- 1. INITIAL LOAD (Headline) ---
        const loadTl = gsap.timeline({
            defaults: { ease: "expo.out", duration: 2.0 } // Slower headline duration
        });

        loadTl.fromTo(
            ".headline-char",
            { opacity: 0, y: 30, filter: "blur(8px)" },
            {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                stagger: { each: 0.1, from: "start" }, // Slower stagger
            },
            0.1
        );

        // --- 2. SCROLL-DRIVEN TIMELINE (Car & Metrics) ---
        const scrollTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=3000",
                scrub: 0.8,
                pin: true,
                anticipatePin: 1,
            },
        });

        // Set initial state for metrics
        gsap.set(".metric-card", { opacity: 0, scale: 0.7, y: 20 });

        // Move Car and Progress Track
        scrollTl.to("#car-container", { left: "100%", ease: "none" }, 0);
        scrollTl.to("#progress-track", { width: "100%", ease: "none" }, 0);

        // Metrics animation (Trigger MUCH faster - arrive quickly)
        const metricPositions = [0.05, 0.18, 0.32, 0.48];

        metricPositions.forEach((pos, i) => {
            scrollTl.to(
                `#metric-${i + 1}`,
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 0.12, // Snappier arrival
                    ease: "back.out(1.5)"
                },
                pos
            );
        });

    }, { scope: containerRef });

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen bg-[#050505] flex flex-col overflow-hidden"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.15),transparent_60%)] pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-blue-500/5 to-transparent pointer-events-none" />

            {/* 1. TOP: Headline */}
            <div className="relative w-full pt-12 z-10 flex justify-center">
                <Headline text="WELCOME ITZFIZZ" />
            </div>

            {/* 2. CENTER: Interaction Area */}
            <div className="flex-grow flex flex-col items-center justify-center relative w-full px-8">
                <div className="relative w-full h-[450px] flex items-center">

                    {/* Central Track Line */}
                    <div className="relative w-full h-0.5 bg-white/10">
                        <CarTrack />

                        {/* Metric 1: Top Left */}
                        <div className="absolute left-[12%] bottom-8 -translate-x-1/2 w-64">
                            <MetricCard id="metric-1" percentage="58%" description="Efficiency boost in data processing" />
                        </div>

                        {/* Metric 2: Bottom Mid-Left */}
                        <div className="absolute left-[38%] top-8 -translate-x-1/2 w-64">
                            <MetricCard id="metric-2" percentage="23%" description="Reduction in server latency" />
                        </div>

                        {/* Metric 3: Top Mid-Right */}
                        <div className="absolute left-[62%] bottom-8 -translate-x-1/2 w-64">
                            <MetricCard id="metric-3" percentage="27%" description="Increase in user engagement" />
                        </div>

                        {/* Metric 4: Bottom Right */}
                        <div className="absolute left-[88%] top-8 -translate-x-1/2 w-64">
                            <MetricCard id="metric-4" percentage="40%" description="Optimization in resource allocation" />
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. BOTTOM: Hint */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-30">
                <div className="w-[1px] h-10 bg-gradient-to-b from-blue-500 to-transparent rounded-full animate-bounce" />
                <span className="text-white/40 text-[9px] uppercase tracking-[0.4em] mt-4">Scroll to Journey</span>
            </div>
        </section>
    );
};

export default Hero;
