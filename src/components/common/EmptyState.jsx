import React from "react";
import { Inbox } from "lucide-react";

const EmptyState = ({
  title = "Nothing here yet",
  message = "Items will appear here when available.",
}) => {
  return (
    <div className="group/empty mx-auto flex max-w-md flex-col items-center rounded-3xl border border-dashed border-white/20 bg-[#0A0A0A] px-6 py-16 text-center text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-white/40">
      <div className="relative mb-5 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-black text-white transition-[border-color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/empty:scale-105 group-hover/empty:border-[#D71921] group-hover/empty:shadow-[0_10px_28px_rgba(215,25,33,0.4)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/empty:scale-100"
        />
        <Inbox
          size={22}
          strokeWidth={1.75}
          className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/empty:-translate-y-0.5 group-hover/empty:scale-110"
        />
      </div>

      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/empty:scale-125" />

      <h3 className="mt-4 text-xl font-light leading-none tracking-[-0.02em] text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/empty:tracking-[0.01em]">
        {title}
      </h3>

      <p className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-neutral-400 transition-colors duration-300 group-hover/empty:text-neutral-300">
        {message}
      </p>
    </div>
  );
};

export default EmptyState;
