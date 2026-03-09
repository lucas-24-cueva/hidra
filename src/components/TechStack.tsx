"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function TechStack() {
    return (
        <section id="technologies" className="mt-24 w-full px-4 md:px-12 lg:px-24 mx-auto max-w-7xl relative pb-12">
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="relative w-full rounded-[100px] overflow-hidden"
            >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[rgba(48,44,66,0.79)] z-10" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?q=80&w=1600&auto=format&fit=crop"
                        alt="Hardware Background"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Content */}
                <div className="relative z-20 w-full h-full flex flex-col items-center justify-center py-24 px-4 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-2">TECHNOLOGIES & HARDWARE</h2>
                    <h3 className="text-3xl md:text-5xl font-light mb-12">USED BY HYDRA VR.</h3>

                    <div className="w-20 h-20 rounded-full bg-[rgba(14,14,14,0.3)] border-8 border-[var(--color-hydra-dark)] flex items-center justify-center transform translate-y-24 shadow-xl z-30">
                        <ChevronDown size={40} className="text-[var(--color-hydra-light)]" />
                    </div>
                </div>
            </motion.div>

            {/* Logos Row - Below the banner container */}
            <div className="pt-24 pb-8 flex flex-wrap items-center justify-center md:justify-between gap-12 lg:gap-8 max-w-5xl mx-auto px-8">
                {["UNREAL ENGINE", "UNITY", "OCULUS", "VIVE"].map((tech, index) => (
                    <motion.div
                        key={tech}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-4 group"
                    >
                        {/* Abstract logo representation */}
                        <div className="w-16 h-16 rounded-full bg-[var(--color-hydra-light)] flex items-center justify-center border-4 border-[var(--color-hydra-dark)] shrink-0 group-hover:bg-white transition-colors">
                            <span className="text-[var(--color-hydra-dark)] font-bold text-xl">{tech[0]}</span>
                        </div>
                        <span className="text-xl font-bold tracking-widest text-gray-300 group-hover:text-white transition-colors">{tech}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
