
"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

const faqItems: FAQItem[] = [
  {
    id: "faq-01",
    question:
      "I’ve been burned by lead gen companies before. Why should I trust you?",
    answer:
      "You can start small. The Pipeline Accelerator is a one-month, $300 pilot. If it generates no qualified prospect conversations from the agreed target audience, we’ll refund your pilot investment, subject to the agreed campaign requirements and client cooperation. We have been delivering lead generation and appointment setting since 2022.",
  },
  {
    id: "faq-02",
    question: "What happens to my pilot investment if I continue?",
    answer:
      "Your $300 pilot isn’t an additional setup fee. If you continue after the pilot month, the entire $300 is credited towards your first monthly service payment.",
  },
  {
    id: "faq-03",
    question: "How much does it cost after the pilot?",
    answer:
      "The Pipeline Growth Partnership is a customised monthly plan based on your target audience, campaign scope and appointment-setting objectives. We agree it with you on a strategy call.",
  },
  {
    id: "faq-04",
    question: "Can you also close deals for us?",
    answer:
      "Yes. With Performance-Based Sales Closing, you provide the leads and pay an agreed commission on successfully closed deals. With the End-to-End Sales Partnership, we generate, engage, book and close for a customised monthly base fee plus performance-based commission.",
  },
  {
    id: "faq-05",
    question: "How exactly does the outreach work? Is it spammy?",
    answer:
      "No. We build small, highly targeted lists of the right decision-makers, then reach them with personalised LinkedIn messages, relevant email sequences and calls from trained callers. Every campaign is built around a specific pain point for a specific role, and every reply is handled by a person.",
  },
  {
    id: "faq-06",
    question: "How will I receive meetings and how quickly?",
    answer:
      "Qualified prospects are booked directly into your calendar, with CRM and calendar automation handling the admin. Campaigns typically launch in 1–2 weeks, and our objective is 20–30+ qualified meetings a month depending on your market, ICP, offer and geography.",
  },
  {
    id: "faq-07",
    question: "What if I get more meetings than I can handle?",
    answer:
      "A good problem to have. We can pace the volume to your team’s capacity, and scale back up as soon as you are ready.",
  },
  {
    id: "faq-08",
    question: "Am I locked into a long-term contract?",
    answer:
      "The Pipeline Accelerator is a one-time, one-month pilot. Monthly partnerships are customised to your needs, with no unnecessary commitments.",
  },
  {
    id: "faq-09",
    question: "How is pricing structured?",
    answer:
      "There are three options: the $300 one-time Pipeline Accelerator, the customised monthly Pipeline Growth Partnership, and the Sales Conversion & Revenue Partnership (commission only, or a customised monthly base fee plus commission).",
  },
  {
    id: "faq-10",
    question: "What’s included in the pilot month?",
    answer:
      "A personalised strategy and kickoff session, targeted prospect research, personalised email and LinkedIn outreach, a multi-touch follow-up system, lead engagement and reply management, qualified discovery call booking and a campaign performance report.",
  },
  {
    id: "faq-11",
    question:
      "What makes you different from lead lists and lead marketplaces?",
    answer:
      "Lists and marketplaces sell contacts, often to several buyers at once. We create conversations. Every lead is exclusive, human-qualified against the six-point framework, and delivered as a booked meeting rather than a spreadsheet row.",
  },
  {
    id: "faq-12",
    question: "What if my market is already crowded?",
    answer:
      "Crowded markets are where a personalised, multi-channel approach stands out most. Book a strategy call and we will assess your market, your ICP and the best angle before you commit to anything.",
  },
  {
    id: "faq-13",
    question: "How do I know these case studies are real?",
    answer:
      "The case studies in this document are representative scenarios that show how our process can work in practice, not actual client results. We would rather be transparent than overstate. On a strategy call we will walk you through our methodology, the campaign build and the economics for your own market, so you can judge the fit.",
  },
];

export default function FAQsTwo() {
  const [search, setSearch] = useState("");

  const filteredFaqs = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) {
      return faqItems;
    }

    return faqItems.filter(
      (faq) =>
        faq.question.toLowerCase().includes(term) ||
        faq.answer.toLowerCase().includes(term)
    );
  }, [search]);

  return (
    <section
      id="faq"
      className="relative overflow-hidden border-t border-[#E5DDF0] bg-white py-20 text-[#230958] md:py-28"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(35,9,88,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(35,9,88,0.8) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        {/* Purple glow */}
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -40, 35, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[10%] top-[-250px] h-[550px] w-[550px] rounded-full bg-[#F0ECF8]/90 blur-[130px]"
        />

        {/* Coral glow */}
        <motion.div
          animate={{
            x: [0, -70, 40, 0],
            y: [0, 50, -30, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[-220px] top-[45%] h-[500px] w-[500px] rounded-full bg-[#E65740]/[0.045] blur-[130px]"
        />

        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,rgba(255,255,255,0.7)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E5DDF0] bg-[#F0ECF8]/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#51476B] backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#E65740] shadow-[0_0_12px_rgba(230,87,64,0.5)]" />
            Common Questions
          </motion.div>

          {/* Heading */}
          <h2 className="text-4xl font-black tracking-[-0.045em] text-[#230958] sm:text-5xl md:text-6xl">
            FAQs about{" "}
            <span className="text-[#E65740]">LeadXDeal</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#625A75] sm:text-lg">
            Everything you need to know about our pilot, pricing, outreach
            process and sales partnerships.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-10 max-w-2xl"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#817895]" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="h-14 w-full rounded-2xl border border-[#E5DDF0] bg-white/80 pl-12 pr-12 text-sm text-[#230958] outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-[#A39AAF] focus:border-[#E65740]/60 focus:shadow-[0_0_30px_rgba(230,87,64,0.08)]"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#F0ECF8] text-[#625A75] transition-colors hover:bg-[#E5DDF0] hover:text-[#230958]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Search result count */}
          <div className="mt-3 flex justify-between px-1 text-xs text-[#817895]">
            <span>
              {search
                ? `${filteredFaqs.length} ${
                    filteredFaqs.length === 1 ? "question" : "questions"
                  } found`
                : `${faqItems.length} common questions`}
            </span>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="font-semibold text-[#51476B] transition-colors hover:text-[#E65740]"
              >
                Clear search
              </button>
            )}
          </div>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mx-auto mt-12 max-w-4xl"
        >
          {filteredFaqs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-[#E5DDF0] bg-[#F0ECF8]/50 px-6 py-14 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E65740]/10 text-[#E65740]">
                <Search className="h-6 w-6" />
              </div>

              <h3 className="mt-5 text-xl font-black text-[#230958]">
                No matching questions
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#625A75]">
                We couldn&apos;t find an FAQ matching your search. Try a
                different keyword such as pricing, pilot, meetings, outreach
                or sales.
              </p>

              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-6 rounded-full bg-[#E65740] px-5 py-2.5 text-sm font-black text-white transition-all hover:-translate-y-0.5 hover:bg-[#D94B35]"
              >
                Show All Questions
              </button>
            </motion.div>
          ) : (
            <Accordion type="single" collapsible className="w-full">
              {filteredFaqs.map((faq, index) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="group relative mb-3 overflow-hidden rounded-2xl border border-[#E5DDF0] bg-white/80 px-5 transition-all duration-300 hover:border-[#E65740]/40 hover:shadow-[0_15px_45px_rgba(35,9,88,0.06)]"
                >
                  {/* Animated accent */}
                  <div className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-gradient-to-b from-[#E65740] to-[#230958] transition-transform duration-500 group-data-[state=open]:scale-y-100" />

                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(index * 0.025, 0.25),
                    }}
                    className="absolute left-0 top-0 h-px w-full origin-left bg-gradient-to-r from-transparent via-[#E65740]/30 to-transparent"
                  />

                  <AccordionTrigger className="group/trigger flex w-full items-center gap-4 py-6 text-left hover:no-underline [&>svg]:hidden">
                    {/* Number */}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5DDF0] bg-[#F0ECF8] text-[10px] font-black tracking-wide text-[#817895] transition-all duration-300 group-hover/trigger:border-[#E65740]/40 group-hover/trigger:text-[#E65740]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Question */}
                    <span className="flex-1 pr-2 text-base font-bold leading-6 tracking-tight text-[#230958] transition-colors duration-300 sm:text-lg sm:leading-7">
                      {faq.question}
                    </span>

                    {/* Plus / minus */}
                    <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5DDF0] bg-[#F0ECF8] transition-all duration-300 group-hover/trigger:border-[#E65740]/50 group-hover/trigger:bg-[#E65740]/10">
                      <span className="absolute h-px w-3.5 bg-[#51476B] transition-transform duration-300" />

                      <span className="absolute h-3.5 w-px bg-[#51476B] transition-transform duration-300 group-data-[state=open]/trigger:rotate-90" />
                    </span>
                  </AccordionTrigger>

                  <AccordionContent className="pb-7 pl-[52px] pr-2">
                    <div className="border-l-2 border-[#E65740]/30 pl-5 text-sm leading-7 text-[#625A75] sm:text-base sm:leading-7">
                      {faq.answer}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="mb-5 text-sm text-[#625A75]">
            Still have questions? Let&apos;s discuss your growth goals.
          </p>

          <a
            href={`https://wa.me/917483266259?text=${encodeURIComponent(
              "Hi LeadXDeal! I'd like to book a strategy call to discuss the Pipeline Accelerator and how it could work for my business. Please let me know your availability."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a strategy call with LeadXDeal on WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-[#E65740] px-7 py-3.5 text-sm font-black text-white shadow-[0_0_30px_rgba(230,87,64,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D94B35] hover:shadow-[0_0_45px_rgba(230,87,64,0.25)]"
          >
            Book a Strategy Call

            <motion.span
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              →
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
