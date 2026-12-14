
"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";

export function AuroraBackgroundDemo() {
  return (
    <AuroraBackground className="min-h-[520px]">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.2,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="relative flex max-w-4xl flex-col items-center justify-center px-6 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5DDF0] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#51476B] shadow-sm backdrop-blur-md"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#E65740] shadow-[0_0_10px_rgba(230,87,64,0.7)]" />
          Ready to grow your pipeline?
        </motion.div>

        {/* Heading */}
        <h2 className="text-4xl font-black tracking-tight text-[#230958] md:text-6xl lg:text-7xl">
          Turn Prospects Into
          <br />
          <span className="relative inline-block">
            Qualified Meetings.
            <span className="absolute -bottom-2 left-0 h-1.5 w-full rounded-full bg-[#E65740]" />
          </span>
        </h2>

        {/* Description */}
        <p className="max-w-2xl py-6 text-base leading-7 text-[#625A75] md:text-xl md:leading-8">
          Build a predictable outbound pipeline with exclusive leads,
          BANT-qualified prospects and meetings booked directly into your
          calendar.
        </p>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          {/* PRIMARY CTA — BOOK A CALL */}
          <Link
            href="/book-a-call"
            className="group inline-flex items-center gap-2 rounded-full bg-[#E65740] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#E65740]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#D94B35] hover:shadow-xl hover:shadow-[#E65740]/20"
          >
            <CalendarCheck className="h-4 w-4" />
            Book My Free Strategy Call
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          {/* SECONDARY CTA — CHECK MARKET ON WHATSAPP */}
          <a
            href={`https://wa.me/917483266259?text=${encodeURIComponent(
              "Hi LeadXDeal! 👋\n\nI'd like to check whether you can support my target market with exclusive B2B leads and qualified sales meetings.\n\nHere are my details:\nBusiness name: \nWebsite: \nIndustry: \nTarget country/region: \nIdeal customer profile: \n\nCould you please confirm market availability and explain the next steps?\n\nThank you!"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Check market availability with LeadXDeal on WhatsApp"
            className="group inline-flex items-center gap-2 rounded-full border border-[#E5DDF0] bg-white/80 px-7 py-4 text-sm font-bold text-[#230958] shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E65740]/50 hover:bg-[#F0ECF8] hover:shadow-md"
          >
            Check My Market
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Bottom trust line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#625A75]"
        >
          <span>£0 monthly retainer</span>
          <span className="hidden sm:block text-[#E65740]">•</span>
          <span>£150 per qualified meeting</span>
          <span className="hidden sm:block text-[#E65740]">•</span>
          <span>No long-term contract</span>
        </motion.div>
      </motion.div>
    </AuroraBackground>
  );
}
