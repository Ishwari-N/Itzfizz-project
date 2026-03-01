"use client";

import React from "react";

const CarTrack: React.FC = () => {
    return (
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 overflow-visible">
            {/* The "Painted" Progress Track */}
            <div
                id="progress-track"
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                style={{ width: "0%" }}
            />

            {/* The Car Container */}
            <div
                id="car-container"
                className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2"
                style={{ left: "0%" }}
            >
                <div className="relative w-24 h-12 flex items-center justify-center">
                    {/* Simple SVG Car Representation (Top-Down) */}
                    <svg
                        viewBox="0 0 100 50"
                        className="w-full h-full drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <rect x="10" y="5" width="80" height="40" rx="10" fill="#1e293b" />
                        <rect x="25" y="10" width="40" height="30" rx="4" fill="#3b82f6" fillOpacity="0.8" />
                        <rect x="75" y="10" width="10" height="8" rx="2" fill="#fff" fillOpacity="0.5" />
                        <rect x="75" y="32" width="10" height="8" rx="2" fill="#fff" fillOpacity="0.5" />
                        {/* Wheels */}
                        <rect x="15" y="0" width="15" height="8" rx="2" fill="#000" />
                        <rect x="70" y="0" width="15" height="8" rx="2" fill="#000" />
                        <rect x="15" y="42" width="15" height="8" rx="2" fill="#000" />
                        <rect x="70" y="42" width="15" height="8" rx="2" fill="#000" />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default CarTrack;
