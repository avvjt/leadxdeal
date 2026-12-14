
"use client";

import FooterSection from "@/components/footer";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Users,
} from "lucide-react";

const caseStudies = [
  {
    number: "01",
    industry: "SaaS",
    company: "Flowmetric",
    description: "Workflow Automation Platform",
    before:
      "Relied strictly on inbound signups, self-sourcing just 2–3 demos a month with no cold outbound framework and no dedicated team.",
    after:
      "We deploy LinkedIn and email outreach targeting Ops Directors and CTOs, supported by warm phone outreach from expert callers.",
    meetings: "24",
    acv: "£96,000",
  },
  {
    number: "02",
    industry: "Fintech",
    company: "Ledgerway",
    description: "B2B Payments Platform",
    before:
      "One in-house SDR doing single-channel cold calling only, struggling to reach compliance-cautious finance leaders.",
    after:
      "Multi-touch LinkedIn outreach to CFOs and Finance Directors, automated email nurture, and dedicated appointment setters running high-volume daily calls.",
    meetings: "28",
    acv: "£180,000",
  },
  {
    number: "03",
    industry: "HR Tech",
    company: "PeopleForge",
    description: "HR & People Analytics SaaS",
    before:
      "Relied on free trials, with long, unqualified sales cycles and no proactive view of buyer intent.",
    after:
      "Targeted CHROs and HR Directors with retention pain-point messaging, automated email nurture and qualification screening of every warm response.",
    meetings: "22",
    acv: "£64,000",
  },
  {
    number: "04",
    industry: "Martech",
    company: "Signalytics",
    description: "Marketing Analytics Platform",
    before:
      "Inconsistent MQL flow, zero dedicated outbound channel and unpredictable quarterly pipelines.",
    after:
      "LinkedIn outreach and email sequences built on marketing ROI proof points, targeting CMOs and Marketing Directors, with dedicated setters booking demos.",
    meetings: "26",
    acv: "£110,000",
  },
];

type CaseStudy = (typeof caseStudies)[number];

function CaseStudyCard({
  study,
  index,
}: {
  study: CaseStudy;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-[#E5DDF0] bg-white shadow-[0_5px_25px_rgba(35,9,88,0.035)] transition-all duration-300 hover:border-[#E65740]/40 hover:shadow-[0_16px_45px_rgba(35,9,88,0.09)] sm:rounded-[1.75rem]"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#E65740]/[0.06] blur-[80px] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative">
        {/* Case study header */}
        <div className="border-b border-[#E5DDF0] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#230958] text-xs font-bold text-white transition-colors duration-300 group-hover:bg-[#E65740]">
                  {study.number}
                </span>

                <span className="rounded-full border border-[#E5DDF0] bg-[#F0ECF8] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#51476B]">
                  Case Study {study.number} · {study.industry}
                </span>
              </div>

              <h2 className="text-2xl font-black tracking-tight text-[#230958] sm:text-3xl">
                {study.company}
              </h2>

              <p className="mt-1 text-base font-medium text-[#625A75]">
                {study.description}
              </p>
            </div>

            {/* ACV highlight */}
            <div className="rounded-2xl border border-[#E65740]/20 bg-[#F0ECF8] px-6 py-4 sm:min-w-[210px] sm:text-center">
              <div className="text-3xl font-black tracking-tight text-[#230958] sm:text-4xl">
                {study.acv}
              </div>

              <div className="mt-2 text-[10px] font-bold uppercase leading-4 tracking-[0.13em] text-[#625A75]">
                Illustrative Annual
                <br />
                Contract Value
              </div>
            </div>
          </div>
        </div>

        {/* Before and approach */}
        <div className="grid md:grid-cols-2">
          <div className="border-b border-[#E5DDF0] p-6 md:border-b-0 md:border-r sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#A69AB8]" />

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#625A75]">
                Before LeadXDeal
              </span>
            </div>

            <p className="text-base leading-7 text-[#625A75]">
              {study.before}
            </p>
          </div>

          <div className="bg-[#F0ECF8]/45 p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#E65740]" />

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#230958]">
                Choosing LeadXDeal
              </span>
            </div>

            <p className="text-base leading-7 text-[#51476B]">
              {study.after}
            </p>
          </div>
        </div>

        {/* Estimated metrics */}
        <div className="border-t border-[#E5DDF0] bg-[#F0ECF8]/55 p-5 sm:px-8 sm:py-6">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5DDF0] bg-white">
                <Users className="h-5 w-5 text-[#230958]" />
              </div>

              <div>
                <div className="text-2xl font-black text-[#230958] sm:text-3xl">
                  {study.meetings}
                </div>

                <div className="mt-1 text-[10px] font-bold uppercase tracking-wide text-[#625A75]">
                  Qualified Meetings / Month
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#E65740]/15 bg-white px-4 py-2">
              <TrendingUp className="h-4 w-4 text-[#E65740]" />
              <span className="text-xs font-bold text-[#51476B]">
                Illustrative scenario
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom hover accent */}
      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#E65740] transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
}

function CaseStudyCTA() {
  const strategyMessage = `Hi LeadXDeal! 👋

I'd like to discuss how LeadXDeal can help my business generate qualified B2B sales meetings and build a predictable sales pipeline.

I'm interested in:
• Exclusive B2B lead generation
• Reaching the right decision-makers
• BANT-qualified sales meetings
• Multi-channel outreach
• A growth strategy tailored to my business

My business details:
Business name:
Website:
Industry:
Target market:
Monthly meeting target:
Main sales challenge:

Could you recommend a suitable strategy and share your pricing and onboarding process?

Thank you!`;

  const marketMessage = `Hi LeadXDeal! 👋

I'd like to check whether my target market is available for your B2B lead generation and qualified sales meeting services.

My business details:
Business name:
Website:
Industry:
Target market/location:
Ideal customer profile (ICP):
Target decision-makers:
Main sales challenge:

Could you confirm market availability and explain how your exclusive lead generation and BANT qualification process works?

Thank you!`;

  const strategyWhatsAppUrl = `https://wa.me/917483266259?text=${encodeURIComponent(
    strategyMessage
  )}`;

  const marketWhatsAppUrl = `https://wa.me/917483266259?text=${encodeURIComponent(
    marketMessage
  )}`;

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E65740]/[0.08] blur-[150px]" />

      <div className="relative mx-auto max-w-5xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#E5DDF0] bg-[#F0ECF8] px-6 py-14 text-center shadow-[0_15px_50px_rgba(35,9,88,0.06)] sm:px-12 lg:px-20"
        >
          {/* Decorative accent */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#E65740]/10 blur-[70px]" />

          <div className="relative">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E5DDF0] bg-white shadow-sm">
              <CheckCircle2 className="h-6 w-6 text-[#E65740]" />
            </div>

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#E65740]">
              Your market could be next
            </p>

            <h2 className="text-3xl font-black tracking-tight text-[#230958] sm:text-5xl">
              Turn Your Target Market
              <br />
              Into Qualified Meetings.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#625A75] sm:text-lg">
              Let&apos;s assess your ICP, market and offer — then build a
              predictable outbound engine around the buyers you actually want
              to reach.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {/* Strategy call CTA */}
              <a
                href={strategyWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discuss your sales strategy with LeadXDeal on WhatsApp"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#E65740] px-7 py-4 text-base font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#D94B35] hover:shadow-xl"
              >
                Book My Free Strategy Call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              {/* Market availability CTA */}
              <a
                href={marketWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Check your target market availability with LeadXDeal on WhatsApp"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D9CDE9] bg-white px-7 py-4 text-base font-semibold text-[#230958] transition-all duration-300 hover:-translate-y-1 hover:border-[#E65740] hover:bg-white hover:shadow-md"
              >
                Check My Market
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function CaseStudies() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid-gray-200 opacity-40 [mask-image:linear-gradient(180deg,white,transparent)]" />

        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#E65740]/[0.08] blur-[150px]" />

        <div className="relative mx-auto max-w-5xl px-4 text-center md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5DDF0] bg-[#F0ECF8] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#51476B]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E65740]" />
              Client Success Estimations
            </div>

            <h1 className="text-4xl font-black tracking-tight text-[#230958] sm:text-6xl lg:text-7xl">
              Client Success
              <br />
              <span className="relative inline-block">
                Estimations
                <span className="absolute -bottom-2 left-0 h-1.5 w-full rounded-full bg-[#E65740]" />
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-[#625A75] sm:text-lg">
              See how our process can turn a target market into a calendar
              full of qualified conversations and new contract value.
            </p>

            <p className="mx-auto mt-6 max-w-3xl rounded-2xl border border-[#E5DDF0] bg-[#F0ECF8] px-5 py-4 text-sm leading-6 text-[#625A75] sm:text-base">
              <strong className="text-[#230958]">Note:</strong>{" "}
              These are representative scenarios that illustrate our process
              and possible outcomes. They are not actual client results or
              verified testimonials.
            </p>
          </motion.div>

          {/* Overview metrics */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-12 grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border border-[#E5DDF0] bg-white shadow-[0_8px_35px_rgba(35,9,88,0.04)] md:grid-cols-4"
          >
            {[
              ["4", "Representative Scenarios"],
              ["20–30+", "Meetings / Month"],
              ["£180k", "Highest Illustrative ACV"],
              ["£64k–£180k", "Illustrative ACV Range"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={`p-5 transition-colors duration-300 hover:bg-[#F0ECF8]/70 sm:p-6 ${
                  index !== 0 ? "border-l border-[#E5DDF0]" : ""
                } ${
                  index >= 2
                    ? "border-t border-[#E5DDF0] md:border-t-0"
                    : ""
                }`}
              >
                <div className="text-2xl font-black text-[#230958] sm:text-3xl">
                  {value}
                </div>

                <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-[#625A75] sm:text-xs">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Case studies */}
      <main className="relative overflow-hidden bg-[#F8F6FB] py-16 lg:py-24">
        <div className="pointer-events-none absolute -right-40 top-40 h-[400px] w-[400px] rounded-full bg-[#E65740]/[0.05] blur-[130px]" />

        <div className="relative mx-auto max-w-6xl px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 max-w-3xl"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E65740]">
              The Numbers
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#230958] sm:text-4xl">
              From cold outreach
              <br />
              to commercial opportunities.
            </h2>

            <p className="mt-4 text-base leading-7 text-[#625A75] sm:text-lg">
              Four representative scenarios across SaaS, Fintech, HR Tech and
              Martech showing what a properly structured outbound engine could
              look like.
            </p>
          </motion.div>

          <div className="space-y-7">
            {caseStudies.map((study, index) => (
              <CaseStudyCard
                key={study.company}
                study={study}
                index={index}
              />
            ))}
          </div>

          {/* Summary metrics */}
          <motion.section
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 rounded-[1.75rem] border border-[#E5DDF0] bg-white p-6 shadow-[0_8px_35px_rgba(35,9,88,0.04)] sm:p-8"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E65740] sm:text-sm">
              Illustrative Summary
            </p>

            <h2 className="mt-3 text-2xl font-black tracking-tight text-[#230958] sm:text-3xl">
              A Stronger Pipeline Starts Here
            </h2>

            <p className="mt-3 max-w-3xl text-base leading-7 text-[#625A75] sm:text-lg">
              Explore what a structured outbound strategy could mean for
              businesses like yours across different industries.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                ["20–30+", "Qualified meetings / month"],
                ["£180,000", "Illustrative ACV (Ledgerway)"],
                ["£64k–£180k", "Illustrative ACV range"],
                ["4", "Representative scenarios"],
              ].map(([value, label], index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="rounded-2xl border border-[#E5DDF0] bg-[#F0ECF8] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#E65740]/40 sm:p-5"
                >
                  <div className="text-2xl font-black text-[#230958] sm:text-3xl">
                    {value}
                  </div>

                  <p className="mt-2 text-sm leading-6 text-[#625A75] sm:text-base">
                    {label}
                  </p>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 text-xs leading-6 text-[#625A75]">
              All figures are illustrative estimates, not guarantees or
              verified client results. Actual outcomes depend on market,
              offer, targeting, sales conversion and contract size.
            </p>
          </motion.section>
        </div>
      </main>

      {/* CTA */}
      <CaseStudyCTA />

      {/* Footer */}
      <FooterSection />
    </>
  );
}
