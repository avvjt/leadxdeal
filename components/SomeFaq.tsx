
"use client";

import { motion } from "framer-motion";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    id: "faq-1",
    question: "I’ve been burned by lead gen companies before. Why should I trust you?",
    answer:
      "You can start small. The Pipeline Accelerator is a one-month, $399 pilot. If it generates no qualified prospect conversations from the agreed target audience, we’ll refund your pilot investment, subject to the agreed campaign requirements and client cooperation. We have been delivering lead generation and appointment setting since 2022.",
  },
  {
    id: "faq-2",
    question: "What happens to my pilot investment if I continue?",
    answer:
      "Your $399 pilot isn’t an additional setup fee. If you continue after the pilot month, the entire $399 is credited towards your first monthly service payment.",
  },
  {
    id: "faq-3",
    question: "How much does it cost after the pilot?",
    answer:
      "The Pipeline Growth Partnership is a customised monthly plan based on your target audience, campaign scope and appointment-setting objectives. We agree it with you on a strategy call.",
  },
  {
    id: "faq-4",
    question: "Can you also close deals for us?",
    answer:
      "Yes. With Performance-Based Sales Closing, you provide the leads and pay an agreed commission on successfully closed deals. With the End-to-End Sales Partnership, we generate, engage, book and close for a customised monthly base fee plus performance-based commission.",
  },
  {
    id: "faq-5",
    question: "How exactly does the outreach work? Is it spammy?",
    answer:
      "No. We build small, highly targeted lists of the right decision-makers, then reach them with personalised LinkedIn messages, relevant email sequences and calls from trained callers. Every campaign is built around a specific pain point for a specific role, and every reply is handled by a person.",
  },
  {
    id: "faq-6",
    question: "How will I receive meetings and how quickly?",
    answer:
      "Qualified prospects are booked directly into your calendar, with CRM and calendar automation handling the admin. Campaigns typically launch in 1–2 weeks, and our objective is 20–30+ qualified meetings a month depending on your market, ICP, offer and geography.",
  },
  {
    id: "faq-7",
    question: "What if I get more meetings than I can handle?",
    answer:
      "A good problem to have. We can pace the volume to your team’s capacity, and scale back up as soon as you are ready.",
  },
  {
    id: "faq-8",
    question: "Am I locked into a long-term contract?",
    answer:
      "The Pipeline Accelerator is a one-time, one-month pilot. Monthly partnerships are customised to your needs, with no unnecessary commitments.",
  },
  {
    id: "faq-9",
    question: "How is pricing structured?",
    answer:
      "There are three options: the $399 one-time Pipeline Accelerator, the customised monthly Pipeline Growth Partnership, and the Sales Conversion & Revenue Partnership (commission only, or a customised monthly base fee plus commission).",
  },
  {
    id: "faq-10",
    question: "What’s included in the pilot month?",
    answer:
      "A personalised strategy and kickoff session, targeted prospect research, personalised email and LinkedIn outreach, a multi-touch follow-up system, lead engagement and reply management, qualified discovery call booking and a campaign performance report.",
  },
  {
    id: "faq-11",
    question: "What makes you different from lead lists and lead marketplaces?",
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

export default function SomeFaq() {
  return (
    <section
      id="faqs"
      className="relative overflow-hidden border-t border-[#230958]/10 bg-white py-20 sm:py-24 md:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 50, -20, 0],
            y: [0, -20, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[15%] top-[-250px] h-[450px] w-[450px] rounded-full bg-[#E65740]/[0.035] blur-[130px]"
        />

        <div className="absolute right-[-150px] top-[40%] h-[400px] w-[400px] rounded-full bg-[#230958]/[0.035] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex"
          >
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#E65740] sm:text-sm">
              COMMON QUESTIONS
            </span>
          </motion.div>

          <h2 className="text-3xl font-black tracking-tight text-[#230958] sm:text-4xl md:text-5xl">
            FAQs about LeadXDeal
          </h2>

          <div className="mx-auto mt-3 h-1 w-16 bg-[#E65740]" />

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#625D76] sm:text-base">
            Get answers to the most common questions.
          </p>
        </motion.div>

        {/* FAQ ACCORDION */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
          className="mx-auto mt-8 max-w-4xl"
        >
          <Accordion
            type="single"
            collapsible
            className="w-full space-y-2"
          >
            {faqs.map((faq, index) => {
              const isCoral = index % 2 === 0;

              return (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className={`
                    group relative overflow-hidden
                    border-0 border-l-[8px]
                    px-3 sm:px-5
                    transition-all duration-300
                    ${
                      isCoral
                        ? "border-l-[#E65740] bg-[#FBEDEA]"
                        : "border-l-[#230958] bg-[#F0ECF8]"
                    }
                  `}
                >
                  {/* Animated top accent */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.04,
                    }}
                    className={`absolute left-0 top-0 h-px w-full origin-left ${
                      isCoral
                        ? "bg-[#E65740]/30"
                        : "bg-[#230958]/20"
                    }`}
                  />

                  <AccordionTrigger
                    className="
                      group/trigger flex w-full items-center
                      gap-3 py-4 text-left
                      text-sm font-bold tracking-tight
                      text-[#230958]
                      hover:no-underline
                      [&>svg]:hidden
                      sm:text-base
                    "
                  >
                    {/* Question marker */}
                    <span className="shrink-0 font-black text-[#E65740]">
                      Q.
                    </span>

                    {/* Question */}
                    <span className="flex-1">
                      {faq.question}
                    </span>

                    {/* Custom plus/minus */}
                    <span
                      className={`
                        relative flex h-7 w-7 shrink-0
                        items-center justify-center
                        rounded-full border
                        transition-all duration-300
                        ${
                          isCoral
                            ? "border-[#E65740]/30 bg-white/60 group-hover/trigger:bg-[#E65740]/10"
                            : "border-[#230958]/20 bg-white/60 group-hover/trigger:bg-[#230958]/10"
                        }
                      `}
                    >
                      <span className="absolute h-px w-3 bg-[#230958] transition-transform duration-300" />

                      <span className="absolute h-3 w-px bg-[#230958] transition-transform duration-300 group-data-[state=open]/trigger:rotate-90" />
                    </span>
                  </AccordionTrigger>

                  <AccordionContent
                    className="
                      pb-4 pl-6 pr-2
                      text-sm leading-6
                      text-[#625D76]
                      sm:pl-7 sm:text-[15px] sm:leading-7
                    "
                  >
                    <div className="border-l-2 border-[#E65740]/30 pl-4">
                      {faq.answer}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </motion.div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 text-center"
        >
          <p className="text-sm text-[#625D76]">
            Still have questions?
          </p>

          <a
            href={`https://wa.me/917483266259?text=${encodeURIComponent(
              "Hi LeadXDeal! 👋\n\nI have a few questions about your B2B lead generation and sales meeting services.\n\nI'd like to understand more about your process, target audience, qualified meetings, pricing, and how you can help my business grow.\n\nMy business details:\nBusiness name: \nWebsite: \nIndustry: \n\nCould someone from your team help me with the details?\n\nThank you!"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Talk to the LeadXDeal team on WhatsApp"
            className="
              group mt-3 inline-flex items-center gap-2
              bg-[#E65740] px-7 py-3.5
              text-sm font-bold text-white
              shadow-[0_8px_25px_rgba(230,87,64,0.18)]
              transition-all duration-300
              hover:-translate-y-1
              hover:bg-[#D94B35]
              hover:shadow-[0_12px_30px_rgba(230,87,64,0.25)]
            "
          >
            Talk to our team

            <motion.span
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              →
            </motion.span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
