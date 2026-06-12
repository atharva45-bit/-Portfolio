"use client";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Download, Eye, FileText } from "lucide-react";

export function Resume() {
  return (
    <section id="resume" className="bg-muted/30 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Resume"
          title="Download my resume"
          description="A concise overview of my education, experience, projects, and technical skills."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl"
        >
          <div className="glass relative overflow-hidden rounded-2xl p-8 md:p-12">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent/10 blur-3xl" />

            <div className="relative flex flex-col items-center text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
                <FileText className="h-10 w-10 text-primary" />
              </div>

              <h3 className="font-display text-2xl font-bold">
                {siteConfig.name} — Resume
              </h3>
              <p className="mt-2 text-muted-foreground">
                PDF format · Updated June 2026
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a href={siteConfig.resumeUrl} download>
                  <Button variant="primary" size="lg">
                    <Download className="h-5 w-5" />
                    Download PDF
                  </Button>
                </a>
                <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="lg">
                    <Eye className="h-5 w-5" />
                    Preview
                  </Button>
                </a>
              </div>

              <p className="mt-6 text-xs text-muted-foreground">
                Place your resume PDF at{" "}
                <code className="rounded bg-muted px-1.5 py-0.5">public/resume/</code>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
