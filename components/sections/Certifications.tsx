"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Award, ExternalLink, Trophy } from "lucide-react";

export function Certifications() {
  const certs = certifications.filter((c) => c.type === "certification");
  const achievements = certifications.filter((c) => c.type === "achievement");

  return (
    <section id="certifications" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Credentials"
          title="Certifications & Achievements"
          description="Industry certifications and notable accomplishments from academics and competitions."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold">
              <Award className="h-5 w-5 text-primary" />
              Certifications
            </h3>
            <div className="relative space-y-0">
              <div className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-border" />
              {certs.map((cert, index) => (
                <TimelineItem
                  key={cert.id}
                  item={cert}
                  index={index}
                  icon={Award}
                  iconColor="text-primary"
                  iconBg="bg-primary/10"
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold">
              <Trophy className="h-5 w-5 text-accent" />
              Achievements
            </h3>
            <div className="relative space-y-0">
              <div className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-border" />
              {achievements.map((item, index) => (
                <TimelineItem
                  key={item.id}
                  item={item}
                  index={index}
                  icon={Trophy}
                  iconColor="text-accent"
                  iconBg="bg-accent/10"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface TimelineItemProps {
  item: (typeof certifications)[0];
  index: number;
  icon: typeof Award;
  iconColor: string;
  iconBg: string;
}

function TimelineItem({ item, index, icon: Icon, iconColor, iconBg }: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="relative flex gap-4 pb-8 pl-0"
    >
      <div
        className={cn(
          "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background",
          iconBg
        )}
      >
        <Icon className={cn("h-4 w-4", iconColor)} />
      </div>
      <div className="glass flex-1 rounded-xl p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-semibold">{item.title}</h4>
            <p className="text-sm text-muted-foreground">{item.issuer}</p>
          </div>
          <span className="shrink-0 text-xs font-medium text-muted-foreground">{item.date}</span>
        </div>
        {item.credentialUrl && (
          <a
            href={item.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            View credential
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </motion.div>
  );
}
