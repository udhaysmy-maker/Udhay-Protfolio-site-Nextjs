"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { FAQ } from "@/data/portfolio";

export default function Faq() {
  return (
    <section id="faq" className="relative py-28 md:py-36" data-testid="faq-section">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <div className="mb-14">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">FAQ</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
            Answers before you ask.
          </h2>
          <p className="mt-5 text-lg text-zinc-400 leading-relaxed">
            Everything you need to know before we start building something together.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {FAQ.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-b border-white/[0.06]"
                data-testid={`faq-item-${i}`}
              >
                <AccordionTrigger className="text-left text-white text-lg md:text-xl font-medium tighter hover:no-underline py-6">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-[15px] leading-relaxed pb-6 pr-8">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
