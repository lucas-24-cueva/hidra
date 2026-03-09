"use client";

import React from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex items-center justify-between py-6 px-4 md:px-12 lg:px-24 mx-auto max-w-7xl"
        >
            <div className="flex items-center gap-4 cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-[var(--color-hydra-light)] flex items-center justify-center p-2">
                    {/* Abstract logo representation */}
                    <svg viewBox="0 0 100 100" className="w-full h-full fill-[var(--color-hydra-light)]">
                        <path d="M50 0 C70 0 80 20 80 50 C80 80 70 100 50 100 C30 100 20 80 20 50 C20 20 30 0 50 0 Z M50 20 C60 20 65 30 65 50 C65 70 60 80 50 80 C40 80 35 70 35 50 C35 30 40 20 50 20 Z" />
                    </svg>
                </div>
                <span className="text-2xl font-bold tracking-widest text-hydra-gradient uppercase">Hydra</span>
            </div>

            <div className="hidden lg:flex items-center gap-8 font-bold text-sm">
                <a href="#about" className="hover:text-[var(--color-hydra-light)] transition-colors">ABOUT</a>
                <a href="#services" className="hover:text-[var(--color-hydra-light)] transition-colors">SERVICES</a>
                <a href="#technologies" className="hover:text-[var(--color-hydra-light)] transition-colors">TECHNOLOGIES</a>
                <a href="#how-to" className="hover:text-[var(--color-hydra-light)] transition-colors">HOW TO</a>
            </div>

            <div className="hidden lg:flex items-center gap-6">
                <button className="px-8 py-3 rounded-full border-2 border-white hover:bg-white hover:text-[var(--color-hydra-dark)] font-bold text-sm transition-all">
                    CONTACT US
                </button>
                <button className="px-8 py-3 rounded-full bg-hydra-gradient font-bold text-sm text-[var(--color-hydra-dark)] hover:opacity-90 transition-opacity">
                    JOIN HYDRA
                </button>
            </div>

            <button className="lg:hidden p-2 text-[var(--color-hydra-light)]">
                <Menu size={32} />
            </button>
        </motion.nav>
    );
}
