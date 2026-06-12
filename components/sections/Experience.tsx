"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Briefcase, Crown, Heart } from "lucide-react";

const typeConfig = {
  work: { icon: Briefcase, color: "text-primary", bg: "bg-primary/10" },
  leadership: { icon: Crown, color: "text-accent", bg: "bg-accent/10" },
  volunteer: { icon: Heart, color: "text-emerald-500", bg: "bg-emerald-500/10" },
};

export function Experience() {
  return (
    <section id="experience" className="bg-muted/30 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Experience"
          title="Experience & Leadership"
          description="Professional internships, peer tutoring, and campus leadership roles."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-border md:left-1/2 md:block md:-translate-x-px" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const config = typeConfig[exp.type];
              const Icon = config.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5 }}
                  className={cn(
                    "relative md:grid md:grid-cols-2 md:gap-8",
                    !isEven && "md:direction-rtl"
                  )}
                >
                  <div
                    className={cn(
                      "hidden md:block",
                      isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:col-start-2"
                    )}
                  >
                    {!isEven && (
                      <div className="glass rounded-2xl p-6">
                        <ExperienceCard exp={exp} config={config} Icon={Icon} />
                      </div>
                    )}
                    {isEven && (
                      <div className="text-right">
                        <span className="text-sm font-medium text-muted-foreground">
                          {exp.period}
                        </span>
                        <p className="text-sm text-muted-foreground">{exp.location}</p>
                      </div>
                    )}
                  </div>

                  <div className="absolute left-6 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-primary bg-background md:left-1/2 md:block" />

                  <div className={cn("md:hidden", "ml-12")}>
                    <div className="glass rounded-2xl p-6">
                      <ExperienceCard exp={exp} config={config} Icon={Icon} />
                    </div>
                  </div>

                  <div
                    className={cn(
                      "hidden md:block",
                      isEven ? "md:pl-12 md:col-start-2" : "md:pr-12 md:col-start-1 md:row-start-1"
                    )}
                  >
                    {isEven && (
                      <div className="glass rounded-2xl p-6">
                        <ExperienceCard exp={exp} config={config} Icon={Icon} />
                      </div>
                    )}
                    {!isEven && (
                      <div>
                        <span className="text-sm font-medium text-muted-foreground">
                          {exp.period}
                        </span>
                        <p className="text-sm text-muted-foreground">{exp.location}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ExperienceCardProps {
  exp: (typeof experiences)[0];
  config: (typeof typeConfig)[keyof typeof typeConfig];
  Icon: typeof Briefcase;
}

function ExperienceCard({ exp, config, Icon }: ExperienceCardProps) {
  return (
    <>
      <div className="mb-3 flex items-center gap-3">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", config.bg)}>
          <Icon className={cn("h-5 w-5", config.color)} />
        </div>
        <div>
          <h3 className="font-semibold">{exp.role}</h3>
          <p className="text-sm text-primary">{exp.organization}</p>
        </div>
      </div>
      <p className="mb-1 text-sm text-muted-foreground md:hidden">
        {exp.period} · {exp.location}
      </p>
      <ul className="mt-3 space-y-2">
        {exp.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2 text-sm text-muted-foreground">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {highlight}
          </li>
        ))}
      </ul>
    </>
  );
}
