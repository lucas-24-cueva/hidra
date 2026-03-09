"use client";

import React from "react";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Youtube, Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full relative px-4 md:px-12 lg:px-24 pt-12 pb-8 border-t border-[rgba(255,255,255,0.1)]">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 mb-16">

                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex-1 flex justify-center lg:justify-start"
                    >
                        <div className="w-32 h-32 rounded-full border border-[var(--color-hydra-light)] flex items-center justify-center p-4">
                            {/* Abstract logo representation */}
                            <svg viewBox="0 0 100 100" className="w-full h-full fill-[var(--color-hydra-light)]">
                                <path d="M50 0 C70 0 80 20 80 50 C80 80 70 100 50 100 C30 100 20 80 20 50 C20 20 30 0 50 0 Z M50 20 C60 20 65 30 65 50 C65 70 60 80 50 80 C40 80 35 70 35 50 C35 30 40 20 50 20 Z" />
                            </svg>
                        </div>
                    </motion.div>

                    <div className="hidden lg:block w-px h-32 bg-[var(--color-hydra-linear)]/50" />

                    {/* Links 1 */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex-1 flex justify-center text-center lg:text-left"
                    >
                        <ul className="flex flex-col gap-4 font-bold text-sm">
                            <li><a href="#about" className="hover:text-[var(--color-hydra-light)] transition-colors">ABOUT</a></li>
                            <li><a href="#services" className="hover:text-[var(--color-hydra-light)] transition-colors">SERVICES</a></li>
                            <li><a href="#technologies" className="hover:text-[var(--color-hydra-light)] transition-colors">TECHNOLOGIES</a></li>
                            <li><a href="#how-to" className="hover:text-[var(--color-hydra-light)] transition-colors">HOW TO</a></li>
                            <li><a href="#join" className="hover:text-[var(--color-hydra-light)] transition-colors">JOIN HYDRA</a></li>
                        </ul>
                    </motion.div>

                    <div className="hidden lg:block w-px h-32 bg-[var(--color-hydra-linear)]/50" />

                    {/* Links 2 */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex-1 flex justify-center text-center lg:text-left"
                    >
                        <ul className="flex flex-col gap-4 font-bold text-sm">
                            <li><a href="#" className="hover:text-[var(--color-hydra-light)] transition-colors">F.A.Q</a></li>
                            <li><a href="#" className="hover:text-[var(--color-hydra-light)] transition-colors">SITEMAP</a></li>
                            <li><a href="#" className="hover:text-[var(--color-hydra-light)] transition-colors">CONDITIONS</a></li>
                            <li><a href="#" className="hover:text-[var(--color-hydra-light)] transition-colors">LICENSES</a></li>
                        </ul>
                    </motion.div>

                    <div className="hidden lg:block w-px h-32 bg-[var(--color-hydra-linear)]/50" />

                    {/* Social */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex-1 flex flex-col items-center lg:items-start gap-8"
                    >
                        <h4 className="font-bold whitespace-nowrap">SOCIALIZE WITH HYDRA</h4>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-hydra-dark)] hover:scale-110 transition-transform">
                                <Facebook size={20} className="fill-current" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-hydra-dark)] hover:scale-110 transition-transform">
                                <Twitter size={20} className="fill-current" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-hydra-dark)] hover:scale-110 transition-transform">
                                <Linkedin size={20} className="fill-current" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-hydra-dark)] hover:scale-110 transition-transform">
                                <Youtube size={20} className="fill-current" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[var(--color-hydra-dark)] hover:scale-110 transition-transform">
                                <Instagram size={20} />
                            </a>
                        </div>
                        <button className="px-10 py-4 rounded-full bg-hydra-gradient font-bold text-sm text-[var(--color-hydra-dark)] hover:opacity-90 transition-opacity whitespace-nowrap">
                            BUILD YOUR WORLD
                        </button>
                    </motion.div>

                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--color-hydra-light)] to-transparent my-8" />

                <div className="text-center pb-4">
                    <p className="font-bold text-sm tracking-widest text-white/80">
                        2023 © HYDRA LANDING PAGE - BY ZINE. E. FALOUTI - ALL RIGHTS RESERVED
                    </p>
                </div>
            </div>
        </footer>
    );
}
