"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="px-4 md:px-12 lg:px-24 mx-auto max-w-7xl pt-24 mt-12">
            {/* Top Introduction Row */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-24">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex-1"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">INTRODUCTION</h2>
                    <div className="flex items-center gap-8">
                        <h3 className="text-3xl md:text-4xl font-light">TO HYDRA VR</h3>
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

            {/* About Video/Image Row */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
                <motion.div
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex-1 w-full"
                >
                    {/* Abstract background shape for image */}
                    <div className="relative w-full aspect-square max-w-[500px] mx-auto">
                        <div className="absolute inset-0 bg-[rgba(0,0,0,0.13)] rounded-tl-[150px] rounded-br-[150px] rounded-tr-[50px] rounded-bl-[50px] transform scale-105 z-0" />
                        <div className="relative z-10 w-full h-full rounded-tl-[150px] rounded-br-[150px] rounded-tr-[50px] rounded-bl-[50px] overflow-hidden shadow-2xl">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=1200&auto=format&fit=crop"
                                alt="About Hydra VR"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex-1 text-center lg:text-left"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">ABOUT</h2>
                    <h3 className="text-3xl md:text-4xl font-light mb-8">HYDRA VR</h3>

                    <div className="text-sm md:text-base font-light leading-relaxed mb-10 text-gray-200">
                        Eget mi proin sed libero enim sed faucibus turpis. Nisl rhoncus mattis rhoncus
                        urna neque viverra justo. Vivamus at augue eget arcu dictum. Ultrices gravida
                        dictum fusce ut placerat orci. Aenean et tortor at risus viverra adipiscing at in.
                        Mattis aliquam faucibus purus in massa. Est placerat in egestas erat imperdiet
                        sed. Consequat semper viverra nam libero justo laoreet sit amet. Aliquam
                        etiam erat velit scelerisque in dictum non consectetur a. Laoreet sit amet
                        cursus sit amet. Vel eros donec ac odio tempor orci dapibus. Sem nulla pha
                        retra diam sit amet nisl suscipit adipiscing bibendum. Leo a diam sollicitudin
                        tempor.
                    </div>

                    <button className="px-10 py-4 rounded-full bg-hydra-gradient font-bold text-sm text-[var(--color-hydra-dark)] hover:opacity-90 transition-opacity">
                        LET’S GET IN TOUCH
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
