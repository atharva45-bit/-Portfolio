"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, Lightbulb, Wrench } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured);
  const [expandedId, setExpandedId] = useState<string | null>(featuredProjects[0]?.id ?? null);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Projects"
          title="Featured work & side projects"
          description="Real-world applications showcasing full-stack development, system design, and problem-solving."
        />

        <div className="space-y-8">
          {featuredProjects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cn(
                  "glass overflow-hidden rounded-2xl transition-shadow",
                  isExpanded && "shadow-xl shadow-primary/5"
                )}
              >
                <div className="grid lg:grid-cols-2">
                  <div className="relative aspect-video lg:aspect-auto lg:min-h-[320px]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent lg:bg-gradient-to-r" />
                  </div>

                  <div className="flex flex-col p-6 md:p-8">
                    <h3 className="font-display text-2xl font-bold">{project.title}</h3>
                    <p className="mt-3 text-muted-foreground">{project.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-border bg-muted/50 px-3 py-1 text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                      >
                        <Github className="h-4 w-4" />
                        Source Code
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : project.id)}
                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {isExpanded ? "Hide details" : "View details"}
                      </button>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-6 space-y-4 overflow-hidden border-t border-border pt-6"
                        >
                          <div className="flex gap-3">
                            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                            <div>
                              <p className="text-sm font-semibold">Challenge</p>
                              <p className="mt-1 text-sm text-muted-foreground">
                                {project.challenge}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-3">
                            <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            <div>
                              <p className="text-sm font-semibold">Solution</p>
                              <p className="mt-1 text-sm text-muted-foreground">
                                {project.solution}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h3 className="mb-6 text-center font-display text-xl font-semibold">
            More Projects
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects
              .filter((p) => !p.featured)
              .map((project) => (
                <a
                  key={project.id}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group rounded-xl p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <h4 className="font-semibold group-hover:text-primary">{project.title}</h4>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-xs text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
