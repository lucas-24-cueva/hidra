"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
    {
        title: "SIMULATION",
        desc: "Vitae sapien pellentesque habitant morbi\nnunc. Viverra aliquet porttitor rhoncus\nlibero justo laoreet sit amet vitae.",
        img: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=400&auto=format&fit=crop"
    },
    {
        title: "EDUCATION",
        desc: "Vitae sapien pellentesque habitant morbi\nnunc. Viverra aliquet porttitor rhoncus\nlibero justo laoreet sit amet vitae.",
        img: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=400&auto=format&fit=crop"
    },
    {
        title: "SELF-CARE",
        desc: "Vitae sapien pellentesque habitant morbi\nnunc. Viverra aliquet porttitor rhoncus\nlibero justo laoreet sit amet vitae.",
        img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=400&auto=format&fit=crop"
    },
    {
        title: "OUTDOOR",
        desc: "Vitae sapien pellentesque habitant morbi\nnunc. Viverra aliquet porttitor rhoncus\nlibero justo laoreet sit amet vitae.",
        img: "https://images.unsplash.com/photo-1478147424072-dbdb2c040d71?q=80&w=400&auto=format&fit=crop"
    }
];

export default function Services() {
    return (
        <section id="services" className="px-4 md:px-12 lg:px-24 mx-auto max-w-7xl pt-24 mt-12 bg-cover bg-center" style={{ backgroundImage: "url('http://localhost:3845/assets/06deb0142b35499e91fc6dc2f866c14db3c995d7.svg')" /* fallback */ }}>
            {/* Top Row */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-20 relative">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex-1"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">WHY BUILD</h2>
                    <div className="flex items-center gap-8">
                        <h3 className="text-3xl md:text-4xl font-light">WITH HYDRA?</h3>
                        <div className="hidden lg:flex w-full max-w-[200px] items-center gap-2">
                            <ArrowRight className="text-[var(--color-hydra-light)]" size={32} />
                            <div className="h-px bg-[var(--color-hydra-light)] w-full" />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex-1 text-sm md:text-base font-light leading-relaxed"
                >
                    Vitae sapien pellentesque habitant morbi tristique senectus et netus et.
                    Feugiat nibh sed pulvinar proin gravida hendrerit lectus. Mi sit amet mauris
                    commodo quis imperdiet massa tincidunt nunc. Viverra aliquet eget sit amet tellus.
                    Ornare lectus sit amet est placerat in. Lectus magna fringilla urna porttitor rhoncus vitae.
                </motion.div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex flex-col items-center text-center rounded-[40px] p-8 aspect-[3/5] shadow-lg"
                        style={{
                            background: "linear-gradient(180deg, #433D60 0%, #211E2E 100%)"
                        }}
                    >
                        {/* Image circled */}
                        <div className="w-40 h-40 rounded-full border-[10px] border-[rgba(14,14,14,0.3)] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.5)] overflow-hidden mb-6 mt-4 bg-[var(--color-hydra-dark)] shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={service.img}
                                alt={service.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <h3 className="text-2xl font-bold mb-4">{service.title}</h3>

                        <div className="w-1/2 h-px bg-[var(--color-hydra-light)]/50 mb-6 shrink-0" />

                        <p className="text-xs text-gray-300 font-light leading-relaxed mb-auto whitespace-pre-line">
                            {service.desc}
                        </p>

                        <button className="mt-8 px-10 py-3 rounded-full bg-hydra-gradient font-bold text-xs text-[var(--color-hydra-dark)] hover:opacity-90 transition-opacity">
                            TRY IT NOW
                        </button>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
