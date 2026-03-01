"use client";

import React from "react";

interface HeadlineProps {
    text: string;
}

const Headline: React.FC<HeadlineProps> = ({ text }) => {
    // Split text into characters, preserving spaces
    const chars = text.split("");

    return (
        <div className="pt-20 pb-10 w-full text-center pointer-events-none">
            <h1 className="text-5xl md:text-7xl font-black tracking-[0.3em] text-white uppercase select-none flex justify-center flex-wrap">
                {chars.map((char, index) => (
                    <span
                        key={index}
                        className="headline-char inline-block"
                        style={{ minWidth: char === " " ? "0.5em" : "auto" }}
                    >
                        {char === " " ? "\u00A0" : char}
                    </span>
                ))}
            </h1>
        </div>
    );
};

export default Headline;
