"use client";

import { siteConfig, socialLinks } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Code, Github, Linkedin, Mail, Phone, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  code: Code,
  mail: Mail,
  phone: Phone,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-display text-lg font-bold gradient-text">
              {siteConfig.name}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Computer Science Student & Software Engineer
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl border border-border",
                    "bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  )}
                  aria-label={link.name}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {year} {siteConfig.name}. Built with Next.js, TypeScript & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
