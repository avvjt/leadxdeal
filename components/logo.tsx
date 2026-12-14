import { cn } from "../lib/utils";
import Image from "next/image";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {/* Brand Icon */}
      <div className="relative h-9 w-9 shrink-0">
        <Image
          src="/images/leadx.png"
          alt="LeadXDeal icon"
          fill
          className="object-contain"
          aria-hidden="true"
        />
      </div>

      {/* Brand Wordmark */}
      <div className="flex items-center whitespace-nowrap text-[23px] font-black tracking-[-1.2px] text-[#230958]">
        LEAD
        <span className="text-[#E65740]">X</span>
        DEAL
      </div>
    </div>
  );
};

export const LogoIcon = ({ className }: { className?: string }) => {
  return (
    <div className={cn("relative size-8", className)}>
      <Image
        src="/images/lead.png"
        alt="LeadXDeal icon"
        fill
        className="object-contain"
      />
    </div>
  );
};
