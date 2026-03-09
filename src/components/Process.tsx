"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Process() {
    const steps = [
        { num: "01", title: "3D Conception", subtitle: "& Design" },
        { num: "02", title: "Interaction", subtitle: "Design" },
        { num: "03", title: "VR World", subtitle: "User Testing" },
        { num: "04", title: "Hydra VR", subtitle: "Deploy" },
    ];

    return (
        <section id="how-to" className="px-4 md:px-12 lg:px-24 mx-auto max-w-7xl pt-24 mt-12 bg-cover bg-center">
            {/* Top Row */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-24">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex-1"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">HOW WE BUILD</h2>
                    <div className="flex items-center gap-8">
                        <h3 className="text-3xl md:text-4xl font-light">WITH HYDRA VR?</h3>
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

            {/* Process Steps */}
            <div className="relative">
                <ul className="flex flex-col md:flex-row justify-between items-center w-full max-w-5xl mx-auto md:bg-[url('http://localhost:3845/assets/82bb4f8f0980ef59198420cd7d08d4c503e1aab7.svg')] bg-no-repeat bg-center">
                    {steps.map((step, index) => (
                        <motion.li
                            key={index}
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className="flex flex-col items-center mt-12 md:mt-0 relative"
                        >
                            {/* Outer circle */}
                            <div className="w-48 h-48 md:w-36 md:h-36 lg:w-48 lg:h-48 rounded-full bg-[rgba(13,13,13,0.32)] flex items-center justify-center mb-6">
                                {/* Inner circle */}
                                <div className="w-40 h-40 md:w-28 md:h-28 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-[#c0b7e8] to-[#8176af] flex items-center justify-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border-[15px] border-[var(--color-hydra-dark)]">
                                    <span className="text-4xl md:text-3xl lg:text-5xl font-bold text-[var(--color-hydra-dark)]">
                                        {step.num}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 h-full relative z-10">
                                <ArrowRight className="text-[var(--color-hydra-light)] hidden md:block mt-1 shrink-0" size={24} />
                                <div className="text-center md:text-left">
                                    <h4 className="font-bold text-xl lg:text-2xl whitespace-nowrap">{step.title}</h4>
                                    <h4 className="font-bold text-xl lg:text-2xl whitespace-nowrap">{step.subtitle}</h4>
                                </div>
                            </div>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
