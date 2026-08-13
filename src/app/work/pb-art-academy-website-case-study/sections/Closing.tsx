"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PBW_CLOSING } from "@/data/pbArtAcademyWebsite";
import { Prose } from "../ui/Section";
import RelatedCaseStudies from "@/components/RelatedCaseStudies";

export default function Closing() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6 md:px-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-medium tighter leading-[1.1] text-white md:text-5xl"
        >
          {PBW_CLOSING.heading}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-8 max-w-2xl text-left"
        >
          <Prose paragraphs={PBW_CLOSING.paragraphs} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12"
        >
          <Link href="/#contact" className="btn-primary">
            Discuss a project like this
            <ArrowUpRight size={16} strokeWidth={1.9} />
          </Link>
        </motion.div>

        <RelatedCaseStudies currentId="pb-art-academy-website-case-study" />
      </div>
    </section>
  );
}
