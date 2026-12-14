
"use client";

import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <main>
      <div
        className={cn(
          "transition-bg relative flex h-[100vh] flex-col items-center justify-center bg-white text-[#230958]",
          className
        )}
        {...props}
      >
        <div
          className="absolute inset-0 overflow-hidden"
          style={
            {
              "--aurora":
                "repeating-linear-gradient(100deg,#230958_10%,#514080_15%,#E65740_20%,#F0ECF8_25%,#D94B35_30%)",

              "--dark-gradient":
                "repeating-linear-gradient(100deg,#230958_0%,#230958_7%,transparent_10%,transparent_12%,#230958_16%)",

              "--white-gradient":
                "repeating-linear-gradient(100deg,#fff_0%,#fff_7%,transparent_10%,transparent_12%,#fff_16%)",

              "--purple-900": "#230958",
              "--purple-700": "#514080",
              "--coral-500": "#E65740",
              "--coral-600": "#D94B35",
              "--lavender-200": "#F0ECF8",
              "--black": "#000",
              "--white": "#fff",
              "--transparent": "transparent",
            } as React.CSSProperties
          }
        >
          <div
            className={cn(
              `after:animate-aurora pointer-events-none absolute -inset-[10px]
              [background-image:var(--white-gradient),var(--aurora)]
              [background-size:300%,_200%]
              [background-position:50%_50%,50%_50%]
              opacity-50 blur-[10px] invert filter
              will-change-transform

              [--aurora:repeating-linear-gradient(100deg,var(--purple-900)_10%,var(--purple-700)_15%,var(--coral-500)_20%,var(--lavender-200)_25%,var(--coral-600)_30%)]

              [--dark-gradient:repeating-linear-gradient(100deg,var(--black)_0%,var(--black)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--black)_16%)]

              [--white-gradient:repeating-linear-gradient(100deg,var(--white)_0%,var(--white)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--white)_16%)]

              after:absolute after:inset-0
              after:[background-image:var(--white-gradient),var(--aurora)]
              after:[background-size:200%,_100%]
              after:[background-attachment:fixed]
              after:mix-blend-difference
              after:content-[""]

              [mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,var(--transparent)_70%)]`,
              showRadialGradient && ""
            )}
          />
        </div>

        {children}
      </div>
    </main>
  );
};
