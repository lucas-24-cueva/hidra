"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="flex flex-col-reverse lg:flex-row items-center justify-between px-4 md:px-12 lg:px-24 mx-auto max-w-7xl pt-12 lg:pt-24 gap-12 lg:gap-0 relative">
            <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex-1 text-center lg:text-left relative z-10"
            >
                <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold leading-tight mb-8">
                    <span className="text-hydra-gradient">Dive</span> Into The Depths<br />
                    Of <span className="text-hydra-gradient">Virtual Reality</span>
                </h1>
                <p className="text-sm md:text-base font-light mb-12 max-w-lg mx-auto lg:mx-0">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                    sed do eiusmod tempor incididunt ut labore et dolore
                    nisl tincidunt eget. Lectus mauris eros in vitae.
                </p>
                <div className="flex items-center justify-center lg:justify-start gap-8">
                    <button className="px-10 py-4 rounded-full bg-hydra-gradient font-bold text-sm text-[var(--color-hydra-dark)] hover:opacity-90 transition-opacity shadow-lg shadow-[var(--color-hydra-light)]/20">
                        BUILD YOUR WORLD
                    </button>
                    <div className="w-12 h-12 rounded-full hidden md:flex items-center justify-center text-[var(--color-hydra-light)]">
                        <ArrowRight size={32} />
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex-1 relative flex justify-center lg:justify-end w-full max-w-md lg:max-w-none"
            >
                {/* Abstract background shape for the image */}
                <div className="absolute inset-0 bg-[rgba(0,0,0,0.13)] rounded-tl-[100px] rounded-tr-[100px] rounded-bl-[200px] rounded-br-[100px] transform scale-105 z-0" />

                {/* Main image with special mask styling */}
                <div className="relative z-10 w-full aspect-[4/5] rounded-tl-[100px] rounded-tr-[100px] rounded-bl-[200px] rounded-br-[100px] overflow-hidden border-[15px] border-[var(--color-hydra-dark)] shadow-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=1200&auto=format&fit=crop"
                        alt="Virtual Reality"
                        className="w-full h-full object-cover"
                    />
                </div>
            </motion.div>
        </section>
    );
}
