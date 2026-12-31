import React from "react";
import { Inbox } from "lucide-react";

const EmptyState = ({
  title = "Nothing here yet",
  message = "Items will appear here when available.",
}) => {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-dashed border-white/20 bg-[#0A0A0A] px-6 py-16 text-center text-white">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black text-white">
        <Inbox size={22} strokeWidth={1.75} />
      </div>
      <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
      <h3 className="mt-4 text-xl font-light leading-none tracking-[-0.02em] text-white">
        {title}
      </h3>
      <p className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-neutral-400">
        {message}
      </p>
    </div>
  );
};

export default EmptyState;
