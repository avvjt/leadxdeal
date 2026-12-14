
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  PoundSterling,
  TrendingUp,
} from "lucide-react";

function useInView(threshold = 0.3) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new window.IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

function useCountUp(to: number, start: boolean, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startVal = 0;
    const increment = to / (duration / 16);
    let raf: number;

    function animate() {
      startVal += increment;

      if (startVal < to) {
        setCount(Math.floor(startVal));
        raf = requestAnimationFrame(animate);
      } else {
        setCount(to);
      }
    }

    animate();

    return () => cancelAnimationFrame(raf);
  }, [to, start, duration]);

  return count;
}

export default function StatsSection() {
  const [ref, inView] = useInView(0.3);

  const meetings = useCountUp(10, inView);
  const acv = useCountUp(180000, inView);
  const scenarioMeetings = useCountUp(6, inView);
  const lowAcv = useCountUp(64000, inView);

  const stats = [
    {
      icon: CalendarCheck,
      value: `20–${20 + meetings}+`,
      suffix: "",
      label: "Qualified meetings / month",
      description: "Monthly meeting volume",
    },
    {
      icon: PoundSterling,
      value: `£${acv.toLocaleString("en-GB")}`,
      suffix: "",
      label: "ACV (Ledgerway scenario)",
      description: "Illustrative Ledgerway scenario",
    },
    {
      icon: TrendingUp,
      value: `22–${22 + scenarioMeetings}`,
      suffix: "",
      label: "Meetings / month in scenarios",
      description: "Meeting volume across scenarios",
    },
    {
      icon: PoundSterling,
      value: `£${lowAcv.toLocaleString("en-GB")}–£180k`,
      suffix: "",
      label: "ACV across four scenarios",
      description: "Representative scenario range",
    },
  ];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-white py-20 md:py-28"
    >
      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-gray-200 opacity-40 [mask-image:linear-gradient(180deg,white,transparent)]" />

      {/* Main glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[450px] w-[750px] -translate-x-1/2 rounded-full bg-[#E65740]/10 blur-[150px]" />

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E5DDF0] bg-[#F0ECF8] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#51476B]">
            <span className="h-2 w-2 rounded-full bg-[#E65740] shadow-[0_0_12px_rgba(230,87,64,0.5)]" />
            Illustrative Outcomes
          </div>

          <h2 className="text-4xl font-black tracking-tight text-[#230958] sm:text-5xl lg:text-6xl">
            What a Stronger Pipeline
            <br />
            <span className="relative inline-block">
              Could Look Like
              <span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-[#E65740]" />
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#625A75] sm:text-lg">
            Figures drawn from the representative scenarios above. Results
            vary by market, offer and sales process.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                className="group relative overflow-hidden rounded-2xl border border-[#E5DDF0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E65740]/60 hover:shadow-xl sm:p-7"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#E65740]/10 opacity-0 blur-[50px] transition-opacity duration-500 group-hover:opacity-100" />

                {/* Top */}
                <div className="relative flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDF0] bg-[#F0ECF8]">
                    <Icon className="h-5 w-5 text-[#230958]" />
                  </div>

                  <span className="text-xs font-bold text-[#A69AB8]">
                    0{index + 1}
                  </span>
                </div>

                {/* Number */}
                <div className="relative mt-8">
                  <div className="whitespace-nowrap text-3xl font-black tracking-tight text-[#230958] sm:text-4xl">
                    {stat.value}
                    <span className="text-[#E65740]">{stat.suffix}</span>
                  </div>

                  <h3 className="mt-3 text-sm font-bold text-[#230958]">
                    {stat.label}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#625A75]">
                    {stat.description}
                  </p>
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#E65740] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-14 overflow-hidden rounded-2xl border border-[#E5DDF0] bg-[#F0ECF8]"
        >
          <div className="flex flex-col items-center justify-between gap-6 px-6 py-8 text-center md:flex-row md:px-10 md:text-left">
            <div>
              <p className="text-lg font-bold text-[#230958] sm:text-xl">
                Want to accelerate sales?
              </p>

              <p className="mt-1 text-sm leading-6 text-[#625A75]">
                Want to generate deals? Want a pipeline on autopilot? Want to
                win customers faster?
              </p>
            </div>

            <a
              href={`https://wa.me/917483266259?text=${encodeURIComponent(
                "Hi LeadXDeal! 👋\n\nI'd like to explore how your team can help accelerate sales and build a predictable B2B sales pipeline for my business.\n\nI'm interested in discussing:\n• Exclusive B2B lead generation\n• Reaching the right decision-makers\n• BANT-qualified sales meetings\n• Multi-channel outreach and follow-ups\n• A growth strategy tailored to my business\n\nMy business details:\nBusiness name: \nWebsite: \nIndustry: \nTarget market: \nMain sales challenge: \n\nCould you recommend the best next steps for my business?\n\nThank you!"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Talk to LeadXDeal about accelerating sales on WhatsApp"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#E65740] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D94B35] hover:shadow-xl"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-5 text-[#625A75]">
          Figures shown are based on representative case-study scenarios and
          illustrate the model, pricing and potential outcomes.
        </p>
      </div>
    </section>
  );
}
