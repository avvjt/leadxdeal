
"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface VideoShowcaseProps {
  src?: string;
  poster?: string;
}

export default function VideoShowcase({
  src = "/videos/leadxdeal-showreel.mp4",
  poster,
}: VideoShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.2,
  });

  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      if (video.paused) {
        await video.play();
      } else {
        video.pause();
      }
    } catch (error) {
      console.error("Unable to play video:", error);
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="LeadXDeal video showcase"
      className="relative isolate overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            opacity: [0.08, 0.16, 0.08],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#230958]/10 blur-[110px] sm:h-[600px] sm:w-[600px]"
        />

        <motion.div
          animate={{
            opacity: [0.04, 0.1, 0.04],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-10 h-[350px] w-[350px] rounded-full bg-[#DF583E]/10 blur-[120px]"
        />
      </div>

      <div className="mx-auto w-full max-w-6xl">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={
            isInView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 24, filter: "blur(8px)" }
          }
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto mb-8 max-w-3xl text-center sm:mb-10"
        >
          {/* EYEBROW */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#230958]/15 bg-[#F0ECF8] px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DF583E] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DF583E]" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#230958] sm:text-xs">
              Inside the Growth Engine
            </span>
          </div>

          {/* HEADING */}
          <h2 className="text-3xl font-black tracking-tight text-[#230958] sm:text-4xl md:text-5xl">
            See How We Turn{" "}
            <span className="text-[#DF583E]">
              Leads Into Deals.
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#51465C] sm:text-base sm:leading-8">
            Discover how our AI-powered appointment setting engine helps
            B2B teams connect with qualified prospects and build a stronger
            sales pipeline.
          </p>
        </motion.div>

        {/* CINEMATIC VIDEO FRAME */}
        <motion.div
          initial={{ opacity: 0, y: 38, scale: 0.97 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 38, scale: 0.97 }
          }
          transition={{
            duration: 1,
            delay: 0.15,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="group relative"
        >
          {/* ANIMATED OUTER GLOW */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: [0.4, 0.75, 0.4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -inset-[2px] rounded-[22px] bg-gradient-to-r from-[#230958] via-[#DF583E] to-[#230958] blur-[3px] sm:-inset-[3px] sm:rounded-[30px]"
          />

          <div className="relative overflow-hidden rounded-[20px] border border-[#230958]/15 bg-[#230958] shadow-2xl shadow-[#230958]/15 sm:rounded-[28px]">

            {/* BROWSER STYLE TOP BAR */}
            <div className="flex h-10 items-center justify-between border-b border-white/10 bg-[#230958] px-3 sm:h-12 sm:px-5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#DF583E]" />
                <span className="h-2 w-2 rounded-full bg-[#E9B65D]" />
                <span className="h-2 w-2 rounded-full bg-[#A9C78B]" />
              </div>

              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70 sm:text-xs">
                LeadXDeal · Growth in Action
              </span>

              <span className="h-2 w-2 rounded-full bg-[#DF583E] shadow-[0_0_10px_rgba(223,88,62,0.7)]" />
            </div>

            {/* RESPONSIVE VIDEO */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#17131D]">
              <video
                ref={videoRef}
                src={src}
                poster={poster}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                aria-label="LeadXDeal growth engine video"
                className="absolute inset-0 h-full w-full object-contain"
              />

              {/* CUSTOM PLAY OVERLAY */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label="Play LeadXDeal video"
                  className="absolute inset-0 z-10 flex items-center justify-center bg-black/15 transition-colors duration-300 hover:bg-black/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DF583E]"
                >
                  <motion.span
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-[#DF583E] text-white shadow-[0_0_45px_rgba(223,88,62,0.35)] sm:h-20 sm:w-20"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-1 h-6 w-6 sm:h-8 sm:w-8"
                      aria-hidden="true"
                    >
                      <path d="M8 5.5v13l11-6.5z" />
                    </svg>
                  </motion.span>
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* SUPPORTING FOOTER */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={
            isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 12 }
          }
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-[#51465C] sm:gap-x-8 sm:text-xs"
        >
          <span className="flex items-center gap-2">
            <span className="text-[#DF583E]">✓</span>
            Exclusive leads
          </span>

          <span className="flex items-center gap-2">
            <span className="text-[#DF583E]">✓</span>
            Qualified appointments
          </span>

          <span className="flex items-center gap-2">
            <span className="text-[#DF583E]">✓</span>
            Zero monthly retainer
          </span>
        </motion.div>

      </div>
    </section>
  );
}
