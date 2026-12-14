
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  TrendingUp,
} from "lucide-react";

const caseStudies = [
  {
    number: "01",
    industry: "SAAS",
    company: "Flowmetric",
    description: "Workflow Automation Platform",
    acv: "£96,000",
    meetings: "24",
    before:
      "Relied strictly on inbound signups, self-sourcing just 2–3 demos a month with no cold outbound framework and no dedicated team.",
    after:
      "We deploy LinkedIn and email outreach targeting Ops Directors and CTOs, supported by warm phone outreach from expert callers.",
  },
  {
    number: "02",
    industry: "FINTECH",
    company: "Ledgerway",
    description: "B2B Payments Platform",
    acv: "£180,000",
    meetings: "28",
    before:
      "One in-house SDR doing single-channel cold calling only, struggling to reach compliance-cautious finance leaders.",
    after:
      "Multi-touch LinkedIn outreach to CFOs and Finance Directors, automated email nurture, and dedicated appointment setters running high-volume daily calls.",
  },
  {
    number: "03",
    industry: "HR TECH",
    company: "PeopleForge",
    description: "HR & People Analytics SaaS",
    acv: "£64,000",
    meetings: "22",
    before:
      "Relied on free trials, with long, unqualified sales cycles and no proactive view of buyer intent.",
    after:
      "Targeted CHROs and HR Directors with retention pain-point messaging, automated email nurture and qualification screening of every warm response.",
  },
  {
    number: "04",
    industry: "MARTECH",
    company: "Signalytics",
    description: "Marketing Analytics Platform",
    acv: "£110,000",
    meetings: "26",
    before:
      "Inconsistent MQL flow, zero dedicated outbound channel and unpredictable quarterly pipelines.",
    after:
      "LinkedIn outreach and email sequences built on marketing ROI proof points, targeting CMOs and Marketing Directors, with dedicated setters booking demos.",
  },
];

export default function HomeCaseStudies() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20 md:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 bg-grid-gray-200 opacity-30 [mask-image:linear-gradient(180deg,white,transparent)]" />

      <div className="pointer-events-none absolute -top-32 left-1/2 h-[450px] w-[750px] -translate-x-1/2 rounded-full bg-[#E65740]/[0.08] blur-[140px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[350px] w-[350px] rounded-full bg-[#230958]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5DDF0] bg-[#F0ECF8] px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#51476B]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#E65740]" />
            Client Success Estimations
          </div>

          <h2 className="text-3xl font-black tracking-tight text-[#230958] sm:text-4xl md:text-5xl">
            Client Success
            <br />
            <span className="relative inline-block">
              Estimations
              <span className="absolute -bottom-2 left-0 h-1.5 w-full rounded-full bg-[#E65740]" />
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-[#625A75] sm:text-base">
            See how our process can turn a target market into a calendar full
            of qualified conversations and new contract value.
          </p>
        </motion.div>

        {/* Overview metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mb-12 grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border border-[#E5DDF0] bg-white shadow-[0_8px_35px_rgba(35,9,88,0.04)] sm:grid-cols-4"
        >
          {[
            ["4", "Representative Scenarios"],
            ["20–30+", "Meetings / Month"],
            ["£180k", "Highest Illustrative ACV"],
            ["£64k–£180k", "Illustrative ACV Range"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`p-5 text-center transition-colors duration-300 hover:bg-[#F0ECF8]/70 sm:p-6 ${
                index !== 0 ? "border-l border-[#E5DDF0]" : ""
              } ${
                index >= 2
                  ? "border-t border-[#E5DDF0] sm:border-t-0"
                  : ""
              }`}
            >
              <div className="text-2xl font-black tracking-tight text-[#230958] sm:text-3xl">
                {value}
              </div>

              <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-[#625A75] sm:text-xs">
                {label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Case Studies */}
        <div className="space-y-5">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.company}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className={`group relative overflow-hidden rounded-2xl border border-[#E5DDF0] shadow-[0_5px_22px_rgba(35,9,88,0.035)] transition-all duration-300 hover:border-[#E65740]/40 hover:shadow-[0_15px_40px_rgba(35,9,88,0.09)] sm:rounded-[1.5rem] ${
                index % 2 === 0 ? "bg-[#F0ECF8]" : "bg-[#FCEDE9]"
              }`}
            >
              {/* Animated left accent */}
              <div
                className={`absolute bottom-0 left-0 top-0 w-[5px] transition-all duration-500 group-hover:w-[7px] ${
                  index % 2 === 0 ? "bg-[#E65740]" : "bg-[#230958]"
                }`}
              />

              <div className="relative p-5 pl-7 sm:p-7 sm:pl-9">

                {/* Company heading */}
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-black tracking-widest text-[#E65740]">
                        {study.number}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-[#A69AB8]" />

                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#625A75]">
                        Case Study · {study.industry}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold tracking-tight text-[#230958] sm:text-2xl">
                      {study.company}
                    </h3>

                    <p className="mt-1 text-sm text-[#625A75]">
                      {study.description}
                    </p>
                  </div>

                  {/* ACV */}
                  <div className="flex items-center justify-between gap-4 rounded-xl border border-white/80 bg-white/75 px-4 py-3 shadow-sm sm:min-w-[205px] sm:justify-end sm:px-5">
                    <div className="sm:text-right">
                      <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#625A75]">
                        Illustrative Annual Contract Value
                      </p>

                      <p className="mt-1 text-2xl font-black tracking-tight text-[#230958] sm:text-3xl">
                        {study.acv}
                      </p>
                    </div>

                    <TrendingUp className="h-5 w-5 shrink-0 text-[#E65740]" />
                  </div>
                </div>

                {/* Before / After */}
                <div className="mt-6 grid gap-5 border-t border-[#230958]/10 pt-5 md:grid-cols-2 md:gap-8">
                  <div className="rounded-xl border border-white/60 bg-white/45 p-4 transition-colors duration-300 group-hover:bg-white/65 sm:p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#A69AB8]" />

                      <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#625A75]">
                        Before LeadXDeal
                      </span>
                    </div>

                    <p className="text-sm leading-6 text-[#51476B]">
                      {study.before}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/60 bg-white/65 p-4 transition-colors duration-300 group-hover:bg-white/85 sm:p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#E65740]" />

                      <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#230958]">
                        Choosing LeadXDeal
                      </span>
                    </div>

                    <p className="text-sm leading-6 text-[#51476B]">
                      {study.after}
                    </p>
                  </div>
                </div>

                {/* Meeting metric */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#230958]/10 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/80 bg-white/75">
                      <CalendarCheck className="h-4 w-4 text-[#230958]" />
                    </div>

                    <div>
                      <p className="text-lg font-black leading-tight text-[#230958]">
                        {study.meetings}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#625A75]">
                        Qualified Meetings / Month
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-[#E65740]/15 bg-white/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#E65740]">
                    Illustrative Scenario
                  </span>
                </div>
              </div>

              {/* Bottom hover accent */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#E65740] transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mx-auto mt-7 max-w-4xl text-center text-xs leading-6 text-[#625A75]">
          <strong className="text-[#230958]">Note:</strong> These are
          representative scenarios that illustrate our process and possible
          outcomes. They are not actual client results or verified
          testimonials. Results vary by market, offer and sales process.
        </p>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#E5DDF0] bg-[#F0ECF8] p-6 shadow-[0_8px_30px_rgba(35,9,88,0.04)] sm:flex-row sm:p-8"
        >
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-black tracking-tight text-[#230958] sm:text-2xl">
              Want to see how we can help your business?
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#625A75]">
              Explore all four scenarios and discover our approach.
            </p>
          </div>

          <Link
            href="/case-studies"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#E65740] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#D94B35] hover:shadow-lg"
          >
            View All Case Studies
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
