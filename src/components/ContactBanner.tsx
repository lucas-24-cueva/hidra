"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, PhoneCall, Mail } from "lucide-react";

export default function ContactBanner() {
    return (
        <div className="px-4 md:px-12 lg:px-24 mx-auto max-w-7xl pt-24">
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="bg-[radial-gradient(circle_at_center,rgba(58,52,86,0.95),#211E2E)] rounded-full py-8 md:py-12 px-6 md:px-16 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-0 shadow-[0px_4px_4px_0px_rgba(192,183,232,0.01)] rounded-[50px] lg:rounded-full"
            >
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-[var(--color-hydra-light)]">
                        <MapPin size={40} strokeWidth={1.5} />
                    </div>
                    <div>
                        <h3 className="font-bold text-xl md:text-2xl mb-1">Pay Us a Visit</h3>
                        <p className="text-sm font-light">Union St, Seattle, WA 98101, United States</p>
                    </div>
                </div>

                <div className="hidden lg:block w-px h-24 bg-[var(--color-hydra-light)]/30 mx-4" />

                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-[var(--color-hydra-light)]">
                        <PhoneCall size={40} strokeWidth={1.5} />
                    </div>
                    <div>
                        <h3 className="font-bold text-xl md:text-2xl mb-1">Give Us a Call</h3>
                        <p className="text-sm font-light">(110) 1111-1010</p>
                    </div>
                </div>

                <div className="hidden lg:block w-px h-24 bg-[var(--color-hydra-light)]/30 mx-4" />

                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-[var(--color-hydra-light)]">
                        <Mail size={40} strokeWidth={1.5} />
                    </div>
                    <div>
                        <h3 className="font-bold text-xl md:text-2xl mb-1">Send Us a Message</h3>
                        <p className="text-sm font-light">Contact@HydraVTech.com</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
