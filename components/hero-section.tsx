
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import {
  ArrowRight,
  Check,
  Target,
  Zap,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";

const PURPLE = "#230958";
const CORAL = "#DF583E";

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 18,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring" as const,
        bounce: 0.3,
        duration: 1.2,
      },
    },
  },
};

const stats = [
  { value: "$399", label: "one-time pilot month" },
  { value: "20–30+", label: "meetings / month target" },
  { value: "2022", label: "delivering since" },
  { value: "100%", label: "exclusive leads" },
];

const industries = [
  "SaaS",
  "Fintech",
  "HR Tech",
  "Martech",
  "Professional Services",
];

const benefits = [
  "Exclusive leads (never shared)",
  "Qualified meetings booked straight into your calendar",
  "Done-for-you outreach: LinkedIn, email and expert cold calling",
];

const floatingVariants = {
  animate: {
    y: [0, -12, 0],
    rotate: [0, 2, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

function CheckIcon() {
  return (
    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DF583E]/20 text-[#DF583E]">
      <Check className="h-3 w-3" strokeWidth={3} />
    </span>
  );
}

export default function HeroSection() {
  const marketMessage = encodeURIComponent(
    `Hi LeadXDeal! 👋

I visited your website and would like to check whether my target market is available for exclusive B2B leads and qualified sales meetings.

Could you please help me with:
• Market and industry availability
• Target audience and decision-maker coverage
• Lead generation and appointment-setting options

My target market:
Industry:
Target location:
Ideal customer profile:

Looking forward to hearing from you. Thank you!`
  );

  return (
    <main className="relative w-full overflow-hidden bg-white text-white">

      {/* ROUNDED HERO CONTAINER */}
      <section className="relative z-10 mx-3 mt-3 overflow-hidden rounded-[2rem] bg-[#230958] shadow-[0_20px_60px_rgba(35,9,88,0.12)] sm:mx-5 sm:mt-5 sm:rounded-[2.5rem] lg:mx-8 lg:rounded-[3rem]">

        {/* BACKGROUND EFFECTS */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          <motion.div
            animate={{
              x: [0, 70, -30, 0],
              y: [0, 25, -15, 0],
              scale: [1, 1.12, 0.95, 1],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-[320px] left-[15%] h-[650px] w-[650px] rounded-full bg-[#DF583E]/[0.055] blur-[140px]"
          />

          <motion.div
            animate={{
              x: [0, -60, 30, 0],
              y: [0, 40, -20, 0],
              scale: [1, 1.1, 0.95, 1],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-[-260px] top-[20%] h-[550px] w-[550px] rounded-full bg-white/[0.035] blur-[130px]"
          />

          {/* Subtle decorative gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.025] via-transparent to-[#DF583E]/[0.035]" />
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 pb-20 pt-24 text-center sm:px-8 sm:pt-28 lg:items-start lg:px-14 lg:pb-24 lg:pt-32 lg:text-left xl:px-20">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <div className="inline-flex items-center gap-3">
              <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl shadow-lg shadow-black/10 sm:h-16 sm:w-16">
                <Image
                  src="/images/leadx.png"
                  alt="LeadXDeal"
                  fill
                  priority
                  className="object-contain p-2"
                />
              </div>

              <span className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                LEAD<span className="text-[#DF583E]">X</span>DEAL
              </span>
            </div>
          </motion.div>

          {/* EYEBROW */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6"
          >
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#DF583E] sm:text-sm sm:tracking-[0.4em]">
              WHERE LEADS BECOME DEALS
            </p>
          </motion.div>

          {/* MAIN HEADLINE */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-20 w-full max-w-5xl text-[clamp(2.4rem,6vw,5.5rem)] font-black leading-[1.1] tracking-[-0.045em] text-white"
          >
            Exclusive Leads. Booked Meetings. Real Sales Conversations.
          </motion.h1>

          {/* GROWTH STATEMENT */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 max-w-5xl text-lg font-bold leading-8 text-[#DF583E] sm:text-xl lg:text-2xl"
          >
            We are your complete Growth partner to skyrocket your sales and ROI
          </motion.p>

          {/* DESCRIPTION */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-5 max-w-5xl"
          >
            <p className="text-base leading-7 text-white sm:text-lg sm:leading-8">
              Not just shared random leads, but ready to buy customers for
              you-With our AI Powered &quot;APPOINTMENT SETTING ENGINE&quot; TO
              10X YOUR SALES
            </p>

            <p className="mt-6 text-base leading-7 text-[#D9D0EB] sm:text-lg sm:leading-8">
              Get BANT-qualified booked sales meetings delivered to your
              calendar every month, while your competitors waste time on cold
              lists, burn budget on shared leads, and wait months for a new SDR
              to ramp up.
            </p>
          </motion.div>

          {/* VALUE PROPOSITION */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-7 text-lg font-black text-white sm:text-xl"
          >
            You close deals. We handle everything else.
          </motion.p>

          {/* BENEFITS */}
          <AnimatedGroup
            variants={{
              container: {
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.65,
                  },
                },
              },
              ...transitionVariants,
            }}
            className="relative z-20 mt-6 flex w-full max-w-5xl flex-col items-start gap-3"
          >
            {benefits.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 text-left"
              >
                <CheckIcon />
                <span className="text-sm font-medium leading-6 text-white sm:text-base">
                  {item}
                </span>
              </div>
            ))}
          </AnimatedGroup>

          {/* CTA BUTTONS */}
          <AnimatedGroup
            variants={{
              container: {
                visible: {
                  transition: {
                    staggerChildren: 0.12,
                    delayChildren: 0.8,
                  },
                },
              },
              ...transitionVariants,
            }}
            className="relative z-20 mt-10 flex w-full max-w-5xl flex-col gap-4 sm:flex-row"
          >
            {/* PRIMARY CTA */}
            <HoverBorderGradient
              as={Link}
              href="/book-a-call"
              containerClassName="rounded-xl w-full sm:w-1/2"
              className="group relative flex min-h-[60px] w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#DF583E] px-6 py-4 text-sm font-black text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#E96B52] sm:text-base"
              duration={1}
              clockwise={true}
            >
              <span className="relative z-10">
                Book Your Strategy Call
              </span>

              <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />

              <motion.span
                aria-hidden="true"
                animate={{ x: ["-120%", "250%"] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
                className="absolute inset-y-0 w-1/3 -skew-x-12 bg-white/20 blur-sm"
              />
            </HoverBorderGradient>

            {/* SECONDARY CTA */}
            <a
              href={`https://wa.me/917483266259?text=${marketMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Check market availability on WhatsApp"
              className="group flex min-h-[60px] w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-black text-[#230958] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0ECF8] sm:w-1/2 sm:text-base"
            >
              <span>See If My Market Is Available</span>

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </AnimatedGroup>

          {/* FLOATING DECORATIVE ELEMENTS */}
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="pointer-events-none absolute right-[5%] top-[24%] hidden lg:block"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#DF583E] backdrop-blur-xl">
              <Target className="h-6 w-6" />
            </div>
          </motion.div>

          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="pointer-events-none absolute right-[8%] top-[48%] hidden xl:block"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#DF583E]/20 bg-[#DF583E]/[0.06] text-[#DF583E]">
              <Zap className="h-5 w-5" />
            </div>
          </motion.div>

          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="pointer-events-none absolute bottom-[20%] right-[4%] hidden xl:block"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white">
              <TrendingUp className="h-5 w-5" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="relative z-10 bg-white px-3 pb-2 pt-6 sm:px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mx-auto w-full max-w-[1440px]"
        >
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3 }}
                className={`relative flex min-h-[135px] flex-col items-center justify-center rounded-2xl border border-[#E5DDF0] border-t-[6px] bg-[#F0ECF8] px-3 py-5 text-center transition-all duration-300 hover:bg-[#E7DFF5] sm:px-5 ${index % 2 === 0
                    ? "border-t-[#DF583E]"
                    : "border-t-[#230958]"
                  }`}
              >
                <div
                  className={`text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl ${index % 2 === 0
                      ? "text-[#230958]"
                      : "text-[#DF583E]"
                    }`}
                >
                  {stat.value}
                </div>

                <div className="mt-2 text-xs leading-5 text-[#51465C] sm:text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* INDUSTRIES */}
      <section className="relative z-10 bg-white px-5 pb-14 pt-8 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-[1440px] text-center"
        >
          <p className="text-sm font-black leading-7 text-[#230958] sm:text-base lg:text-lg">
            Built for B2B growth teams in{" "}
            {industries.map((industry, index) => (
              <React.Fragment key={industry}>
                <motion.span
                  whileHover={{ color: CORAL }}
                  transition={{ duration: 0.2 }}
                  className="inline-block cursor-default"
                >
                  {industry}
                </motion.span>

                {index < industries.length - 1 && (
                  <span className="mx-1 text-[#DF583E]">·</span>
                )}
              </React.Fragment>
            ))}
          </p>
        </motion.div>
      </section>
    </main>
  );
}
