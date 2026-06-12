"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/portfolio";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Target } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="About Me"
          title="Passionate about building meaningful software"
          description="A Computer Science student with a drive for clean code, collaborative problem-solving, and continuous learning."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 md:p-8 lg:col-span-1"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-semibold">Education</h3>
            <p className="mt-2 font-medium text-primary">{aboutContent.education.degree}</p>
            <p className="text-muted-foreground">{aboutContent.education.school}</p>
            <p className="mt-1 text-sm text-muted-foreground">{aboutContent.education.period}</p>
            <p className="mt-3 text-sm">
              <span className="font-semibold">GPA:</span>{" "}
              <span className="text-accent">{aboutContent.education.gpa}</span>
            </p>
            <div className="mt-4">
              <p className="mb-2 text-sm font-semibold">Relevant Coursework</p>
              <div className="flex flex-wrap gap-2">
                {aboutContent.education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-lg bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass rounded-2xl p-6 md:p-8 lg:col-span-1"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-semibold">Interests</h3>
            <p className="mt-3 text-muted-foreground">
              I&apos;m deeply curious about technologies that scale and empower developers.
            </p>
            <ul className="mt-4 space-y-2">
              {aboutContent.interests.map((interest, i) => (
                <motion.li
                  key={interest}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-2 text-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {interest}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass rounded-2xl p-6 md:p-8 lg:col-span-1"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-semibold">Career Goals</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {aboutContent.careerGoals}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
