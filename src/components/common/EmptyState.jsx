import React from "react";
import { Inbox } from "lucide-react";

const EmptyState = ({
  title = "Nothing here yet",
  message = "Items will appear here when available.",
}) => {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center border border-white/15 bg-[#0F0F0F] px-6 py-16 text-center text-white">
      <div className="mb-5 flex h-14 w-14 items-center justify-center bg-[#C8F135] text-[#0A0A0A]">
        <Inbox size={24} strokeWidth={2.4} />
      </div>
      <span className="h-[2px] w-8 bg-[#C8F135]" />
      <h3 className="mt-4 text-xl font-black uppercase italic leading-none tracking-[-0.03em] text-white">
        {title}
      </h3>
      <p className="mt-3 text-xs font-bold uppercase leading-relaxed tracking-[0.12em] text-neutral-400">
        {message}
      </p>
    </div>
  );
};

export default EmptyState;
