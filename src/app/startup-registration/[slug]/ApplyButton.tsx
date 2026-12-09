"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

export function StartupRegistrationApplyButton({
  serviceTitle,
}: {
  serviceTitle: string;
}) {
  return (
    <button
      onClick={() =>
        openServiceApplyModal({
          serviceTitle,
          category: "Startup Registration",
        })
      }
      className="inline-flex items-center gap-2 bg-white text-[#0E173C] hover:bg-slate-100 font-bold text-sm px-6 py-3 rounded-xl shadow-md transition-all cursor-pointer"
    >
      <span>Apply for {serviceTitle}</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}
