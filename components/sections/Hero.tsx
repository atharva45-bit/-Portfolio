"use client";

import { Button } from "@/components/ui/Button";
import { heroContent } from "@/data/portfolio";
import { scrollToSection } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import Image from "next/image";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="hero-gradient absolute inset-0" />
      <div className="grid-pattern absolute inset-0 opacity-40" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for internships
            </span>
          </motion.div>

          <motion.p variants={itemVariants} className="mb-2 text-lg text-muted-foreground">
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="gradient-text">{heroContent.name}</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 text-xl font-medium text-primary sm:text-2xl"
          >
            {heroContent.tagline}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-muted-foreground md:text-lg lg:mx-0 mx-auto"
          >
            {heroContent.headline}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Button
              variant="primary"
              onClick={() => scrollToSection("projects")}
            >
              View Projects
            </Button>
            <Button
              variant="secondary"
              onClick={() => scrollToSection("resume")}
            >
              <Download className="h-4 w-4" />
              Download Resume
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollToSection("contact")}
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative">
            <div className="absolute -inset-4 animate-shimmer rounded-full opacity-50 blur-2xl" />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="glass rounded-full p-2">
                <Image
                  src={heroContent.profileImage}
                  alt={`${heroContent.name} profile photo`}
                  width={320}
                  height={320}
                  priority
                  className="rounded-full object-cover ring-4 ring-primary/20"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="glass absolute -bottom-4 -right-4 rounded-2xl px-4 py-3 shadow-xl sm:-right-8"
            >
              <p className="text-2xl font-bold text-primary">3.85</p>
              <p className="text-xs text-muted-foreground">GPA</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 }}
              className="glass absolute -left-4 top-8 rounded-2xl px-4 py-3 shadow-xl sm:-left-8"
            >
              <p className="text-2xl font-bold text-accent">10+</p>
              <p className="text-xs text-muted-foreground">Projects</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary"
        aria-label="Scroll to about section"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="h-6 w-6" />
        </motion.div>
      </motion.button>
    </section>
  );
}
