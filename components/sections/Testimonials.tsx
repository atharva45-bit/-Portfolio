"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Testimonials"
          title="What people say"
          description="Feedback from mentors, professors, and collaborators."
        />

        <div className="relative mx-auto max-w-3xl">
          <Quote className="absolute -left-2 -top-4 h-12 w-12 text-primary/20 md:-left-8" />

          <div className="glass min-h-[280px] rounded-2xl p-8 md:p-12">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={false}
                animate={{
                  opacity: activeIndex === index ? 1 : 0,
                  y: activeIndex === index ? 0 : 20,
                  position: activeIndex === index ? "relative" : "absolute",
                }}
                transition={{ duration: 0.5 }}
                className={activeIndex === index ? "block" : "pointer-events-none absolute inset-8 md:inset-12"}
                aria-hidden={activeIndex !== index}
              >
                <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={56}
                    height={56}
                    className="rounded-full ring-2 ring-primary/20"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} · {testimonial.organization}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  activeIndex === index
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
