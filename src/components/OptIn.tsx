"use client";

import React from "react";
import { motion } from "framer-motion";

export default function OptIn() {
    return (
        <section id="join" className="px-4 md:px-12 lg:px-24 mx-auto max-w-7xl pt-24 pb-24">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="w-full rounded-[50px] md:rounded-[100px] p-8 md:p-16 lg:p-24 shadow-2xl relative overflow-hidden"
                style={{
                    background: "radial-gradient(circle at center, rgba(64,58,95,1) 0%, rgba(33,30,46,1) 100%)"
                }}
            >
                <div className="text-center mb-12 relative z-10">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">JOIN HYDRA</h2>
                    <div className="w-1/3 h-px bg-[var(--color-hydra-light)]/50 mx-auto mb-6" />
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-light">Let’s Build Your VR Experience</h3>
                </div>

                <form className="relative z-10 w-full max-w-4xl mx-auto flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input
                            type="text"
                            placeholder="First Name"
                            className="w-full bg-transparent border-2 border-white rounded-full px-8 py-5 outline-none focus:border-[var(--color-hydra-light)] transition-colors text-white placeholder:text-white/80"
                        />
                        <input
                            type="text"
                            placeholder="Last Name"
                            className="w-full bg-transparent border-2 border-white rounded-full px-8 py-5 outline-none focus:border-[var(--color-hydra-light)] transition-colors text-white placeholder:text-white/80"
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full bg-transparent border-2 border-white rounded-full px-8 py-5 outline-none focus:border-[var(--color-hydra-light)] transition-colors text-white placeholder:text-white/80"
                        />
                        <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full bg-transparent border-2 border-white rounded-full px-8 py-5 outline-none focus:border-[var(--color-hydra-light)] transition-colors text-white placeholder:text-white/80"
                        />
                    </div>
                    <input
                        type="text"
                        placeholder="Subject"
                        className="w-full bg-transparent border-2 border-white rounded-full px-8 py-5 outline-none focus:border-[var(--color-hydra-light)] transition-colors text-white placeholder:text-white/80"
                    />
                    <textarea
                        placeholder="Tell Us Something..."
                        rows={5}
                        className="w-full bg-transparent border-2 border-white rounded-[40px] px-8 py-6 outline-none focus:border-[var(--color-hydra-light)] transition-colors text-white placeholder:text-white/80 resize-none"
                    />

                    <div className="mt-8 text-center">
                        <button
                            type="submit"
                            className="px-12 py-4 rounded-full bg-hydra-gradient font-bold text-sm text-[var(--color-hydra-dark)] hover:opacity-90 transition-opacity w-full md:w-auto"
                        >
                            SEND TO HYDRA
                        </button>
                    </div>
                </form>
            </motion.div>
        </section>
    );
}
