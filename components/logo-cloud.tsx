
"use client";

import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { motion } from "framer-motion";

const industries = [
  "IT Managed Services",
  "B2B SaaS",
  "Cybersecurity",
  "Recruitment / Staffing",
  "Digital Marketing Agencies",
  "Commercial Cleaning",
  "Accounting / CFO Services",
  "Manufacturing Suppliers",
  "Commercial Real Estate",
];

const industryRows = [
  industries.slice(0, 5),
  industries.slice(4, 9).reverse(),
  [industries[2], industries[5], industries[0], industries[7], industries[3]],
];

function IndustryPill({ name }: { name: string }) {
  return (
    <div className="group flex min-h-[54px] shrink-0 items-center gap-3 rounded-full border border-[#230958]/15 bg-[#F0ECF8] px-5 py-3 transition-all duration-300 hover:border-[#DF583E]/60 hover:bg-[#E8DFF5] hover:shadow-[0_8px_25px_rgba(35,9,88,0.08)] sm:min-h-[62px] sm:px-7">
      <span className="h-2 w-2 shrink-0 rounded-full bg-[#DF583E] transition-transform duration-300 group-hover:scale-125" />

      <span className="whitespace-nowrap text-sm font-bold tracking-wide text-[#230958] sm:text-base">
        {name}
      </span>
    </div>
  );
}

export default function LogoCloud() {
  return (
    <section className="relative isolate overflow-hidden border-y border-[#230958]/10 bg-white py-16 text-[#230958] sm:py-20 lg:py-24">

      {/* BACKGROUND EFFECTS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(35,9,88,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(35,9,88,0.18) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.12, 0.22, 0.12],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-[#230958]/[0.07] blur-[130px]"
      />

      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.08, 0.17, 0.08],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 top-1/3 h-[400px] w-[400px] rounded-full bg-[#DF583E]/[0.10] blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mx-auto mb-12 max-w-3xl px-5 text-center sm:mb-14 sm:px-8">

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#230958]/15 bg-[#F0ECF8] px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DF583E] opacity-50" />
              <span className="relative h-2 w-2 rounded-full bg-[#DF583E]" />
            </span>

            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#230958] sm:text-xs">
              Industries We Serve
            </span>
          </motion.div>

          {/* HEADING */}
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl font-black leading-tight tracking-[-0.045em] text-[#230958] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Built for your industry.
            <span className="mt-1 block text-[#DF583E]">
              Designed for growth.
            </span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#51465C] sm:text-base sm:leading-8"
          >
            From specialist service providers to growing B2B companies, explore
            the industries where targeted prospecting and qualified sales
            conversations can make a difference.
          </motion.p>
        </div>

        {/* ANIMATED INDUSTRY TICKER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative space-y-4 overflow-hidden py-3 sm:space-y-5"
        >
          {/* ROW 1 */}
          <InfiniteSlider
            gap={14}
            speed={35}
            speedOnHover={18}
          >
            {industryRows[0].map((industry, index) => (
              <IndustryPill key={`row1-${index}`} name={industry} />
            ))}
          </InfiniteSlider>

          {/* ROW 2 */}
          <InfiniteSlider
            gap={14}
            speed={30}
            speedOnHover={16}
            reverse
          >
            {industryRows[1].map((industry, index) => (
              <IndustryPill key={`row2-${index}`} name={industry} />
            ))}
          </InfiniteSlider>

          {/* ROW 3 */}
          <InfiniteSlider
            gap={14}
            speed={38}
            speedOnHover={20}
          >
            {industryRows[2].map((industry, index) => (
              <IndustryPill key={`row3-${index}`} name={industry} />
            ))}
          </InfiniteSlider>

          {/* EDGE FADES */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-20 lg:w-28" />

          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-20 lg:w-28" />

          {/* PROGRESSIVE BLUR */}
          <ProgressiveBlur
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 sm:w-16 lg:w-24"
            direction="left"
            blurIntensity={1}
          />

          <ProgressiveBlur
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 sm:w-16 lg:w-24"
            direction="right"
            blurIntensity={1}
          />
        </motion.div>

        {/* BOTTOM ACCENT */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-10 h-[2px] w-2/3 max-w-2xl origin-center bg-gradient-to-r from-transparent via-[#DF583E] to-transparent sm:mt-12"
        />

        <p className="mt-5 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#51465C] sm:text-xs">
          <span className="text-[#230958]">Targeted outreach</span>
          {" · "}
          <span className="text-[#DF583E]">Qualified conversations</span>
          {" · "}
          <span className="text-[#230958]">B2B growth</span>
        </p>

      </div>
    </section>
  );
}
