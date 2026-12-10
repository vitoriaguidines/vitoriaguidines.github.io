import { motion } from "motion/react"
import { fadeUp, staggerContainer } from "@/lib/animations";
import { Button } from "@/components/ui/button";
import { SparkleIcon } from "lucide-react";

export const Hero = () => {
    return (
        <motion.section
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, amount: 0.3}}
            variants={staggerContainer(0)}
            className="pt-20"
            id='hero'
            >
            <motion.p variants={fadeUp} className="flex items-center justify-center py-1 gap-2 border border-neutral-600 rounded-sm w-32">
                <SparkleIcon size={15} /> <span>Introduction</span>
            </motion.p>
            <motion.h1
            variants={fadeUp}
            className="font-semibold capitalize mt-2 max-w-3xl"
            >
                <span className="block text-5xl md:text-6xl lg:text-7xl md:leading-20">
                    I'm <span className="text-primary">Vitória Guidine</span>,
                </span>
                <span className="block text-2xl md:text-3xl lg:text-4xl mt-3 md:leading-12 text-neutral-200">
                    Computer Science student working on Application Security, DevSecOps and AI
                </span>
            </motion.h1>
            <motion.div
            variants={fadeUp}
            className="mt-5 flex gap-2"
            >
                <Button asChild>
                    <a href="#projects">My Projects</a>
                </Button>

                <Button className="cursor-pointer" variant='outline' asChild>
                <a 
                href="/vitoria-guidine-cv.pdf" 
                download="vitoria-guidine-cv.pdf" 
                rel="noopener noreferrer"
                >
                    Download CV
                </a>
            </Button>
            </motion.div>
        </motion.section>
    );
};
