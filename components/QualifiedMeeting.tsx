
"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Building2,
  UserRound,
  CircleAlert,
  Target,
  MessageSquare,
  CalendarCheck,
  Check,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const PURPLE = "#230958";
const CORAL = "#E65740";

const criteria = [
  {
    number: "01",
    title: "Right Company",
    description: "Matches your agreed Ideal Customer Profile.",
    icon: Building2,
  },
  {
    number: "02",
    title: "Right Person",
    description: "A relevant decision-maker or buying stakeholder.",
    icon: UserRound,
  },
  {
    number: "03",
    title: "Right Need",
    description: "Has a relevant business problem, requirement or use case.",
    icon: CircleAlert,
  },
  {
    number: "04",
    title: "Right Fit",
    description: "Meets the agreed qualification (BANT) criteria.",
    icon: Target,
  },
  {
    number: "05",
    title: "Right Intent",
    description: "Has agreed to discuss your solution.",
    icon: MessageSquare,
  },
  {
    number: "06",
    title: "Booked",
    description: "Meeting is scheduled directly into your calendar.",
    icon: CalendarCheck,
  },
];

function QualificationCard({
  item,
  index,
}: {
  item: (typeof criteria)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 45 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative"
    >
      {/* Connection line */}
      {index < criteria.length - 1 && (
        <div className="absolute left-[27px] top-[76px] z-0 hidden h-[calc(100%+32px)] w-px bg-gradient-to-b from-[#E5DDF0] to-transparent lg:block">
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: "100%" } : {}}
            transition={{
              duration: 0.7,
              delay: 0.25 + index * 0.08,
            }}
            className="w-full bg-gradient-to-b from-[#E65740] to-transparent"
          />
        </div>
      )}

      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 flex gap-5 rounded-2xl border border-[#E5DDF0] bg-white p-5 shadow-[0_5px_20px_rgba(35,9,88,0.025)] transition-all duration-500 group-hover:border-[#E65740]/40 group-hover:shadow-[0_20px_60px_rgba(35,9,88,0.07)] sm:p-6"
      >
        {/* Number / icon */}
        <div className="relative shrink-0">
          <motion.div
            whileHover={{ scale: 1.08 }}
            className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E5DDF0] bg-[#F0ECF8] transition-colors duration-300 group-hover:bg-[#FFF1ED]"
          >
            <Icon className="h-5 w-5 text-[#230958] transition-colors duration-300 group-hover:text-[#E65740]" />

            {/* Verification dot */}
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#E65740]">
              <Check className="h-2.5 w-2.5 text-white" />
            </span>
          </motion.div>
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#E65740]">
              {item.number}
            </span>

            <span className="h-px w-5 bg-[#E5DDF0]" />

            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#A49AAF]">
              Verified
            </span>
          </div>

          <h3 className="text-lg font-bold tracking-tight text-[#230958] sm:text-xl">
            {item.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#625A75]">
            {item.description}
          </p>
        </div>

        {/* Verification indicator */}
        <div className="hidden shrink-0 items-center sm:flex">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={
              isInView
                ? {
                    scale: 1,
                    opacity: 1,
                  }
                : {}
            }
            transition={{
              delay: 0.4 + index * 0.08,
              type: "spring",
              stiffness: 250,
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF1ED]"
          >
            <Check className="h-4 w-4 text-[#E65740]" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function QualifiedMeeting() {
  const headerRef = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, {
    once: true,
    margin: "-100px",
  });

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(35,9,88,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(35,9,88,.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Coral glow */}
        <div className="absolute left-1/2 top-[-200px] h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#E65740]/[0.045] blur-[150px]" />

        {/* Purple side glow */}
        <div className="absolute -right-40 top-1/3 h-80 w-80 rounded-full bg-[#230958]/[0.045] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div
          ref={headerRef}
          className="mx-auto mb-16 max-w-3xl text-center sm:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5DDF0] bg-[#F0ECF8] px-4 py-2 shadow-sm"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#E65740]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#625A75]">
              Qualification Framework
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            className="text-4xl font-black tracking-[-0.045em] text-[#230958] sm:text-5xl lg:text-6xl"
          >
            What Counts As A{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Qualified Meeting?</span>

              <motion.span
                initial={{ width: 0 }}
                animate={headerInView ? { width: "100%" } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.7,
                }}
                className="absolute bottom-1 left-0 -z-0 h-2 rounded-full bg-[#E65740]/30 sm:h-3"
              />
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.25,
            }}
            className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#625A75] sm:text-base"
          >
            Not every calendar booking is a sales opportunity. A meeting only
            counts as qualified when it meets all six criteria below.
          </motion.p>
        </div>

        {/* MAIN QUALIFICATION AREA */}
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          {/* LEFT VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative lg:sticky lg:top-32 lg:self-start"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-[#E5DDF0] bg-[#F0ECF8] p-7 shadow-[0_15px_50px_rgba(35,9,88,0.045)] sm:p-9">
              {/* Glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#E65740]/[0.08] blur-[90px]" />

              {/* Header */}
              <div className="relative flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#625A75]">
                  Meeting Verification
                </span>

                <div className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E65740]" />
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#E65740]">
                    Active
                  </span>
                </div>
              </div>

              {/* Big number */}
              <div className="relative mt-12">
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100,
                  }}
                  className="text-[7rem] font-black leading-none tracking-[-0.08em] text-[#230958] sm:text-[8rem]"
                >
                  6
                </motion.div>

                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#E65740]" />

                  <span className="text-sm font-semibold text-[#51476B]">
                    qualification criteria
                  </span>
                </div>
              </div>

              {/* Progress */}
              <div className="relative mt-12">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#625A75]">
                    Qualification threshold
                  </span>

                  <span className="font-mono text-xs font-bold text-[#230958]">
                    6 / 6
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.4,
                      delay: 0.3,
                      ease: "easeOut",
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-[#230958] to-[#E65740] shadow-[0_0_15px_rgba(230,87,64,0.2)]"
                  />
                </div>
              </div>

              {/* Bottom statement */}
              <div className="relative mt-10 border-t border-[#E5DDF0] pt-6">
                <div className="flex gap-3">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white">
                    <Check className="h-3.5 w-3.5 text-[#E65740]" />
                  </div>

                  <p className="text-xs leading-6 text-[#625A75]">
                    Every meeting must pass every checkpoint before it counts
                    as a qualified meeting.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating decoration */}
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, 2, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 -right-3 hidden rounded-2xl border border-[#E5DDF0] bg-white p-4 shadow-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1ED]">
                  <Check className="h-4 w-4 text-[#E65740]" />
                </div>

                <div>
                  <div className="text-[10px] font-bold text-[#230958]">
                    QUALIFIED
                  </div>
                  <div className="text-[9px] text-[#625A75]">
                    Ready for your calendar
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT CRITERIA */}
          <div className="space-y-4">
            {criteria.map((item, index) => (
              <QualificationCard
                key={item.number}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center sm:mt-20"
        >
          <div className="inline-flex flex-col items-center">
            <div className="mb-5 flex items-center gap-2 text-xs text-[#625A75]">
              <Sparkles className="h-3.5 w-3.5 text-[#E65740]" />
              <span>Only qualified opportunities make it through.</span>
            </div>

            <a
              href={`https://wa.me/917483266259?text=${encodeURIComponent(
                "Hi LeadXDeal! 👋\n\nI'd like to understand how your BANT qualification process works.\n\nCould you explain how you assess a prospect's:\n• Budget\n• Authority\n• Need\n• Timeline\n\nI'd also like to know how you ensure the meetings are relevant to my business and target audience.\n\nMy industry: \nTarget market: \n\nLooking forward to learning more. Thank you!"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask LeadXDeal about its BANT qualification process on WhatsApp"
              className="group inline-flex items-center gap-3 rounded-full bg-[#E65740] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_25px_rgba(230,87,64,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D94B35] hover:shadow-[0_12px_35px_rgba(230,87,64,0.22)]"
            >
              See How We Qualify

              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
