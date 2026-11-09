"use client";

import React from "react";
import { Coins, Sparkles, TrendingUp, ShieldCheck, Landmark, Award } from "lucide-react";
import Link from "next/link";

interface SchemeTickerItem {
  title: string;
  quantum: string;
  nature: string;
  slug: string;
}

const TICKER_ITEMS: SchemeTickerItem[] = [
  { title: "Startup India Seed Fund (SISFS)", quantum: "Up to ₹50 Lakhs", nature: "Non-Dilutive Capital", slug: "seed-fund" },
  { title: "PMEGP Central Scheme", quantum: "Up to 35% Capital Subsidy", nature: "Micro-Enterprise Subsidy", slug: "pmegp-scheme" },
  { title: "BIRAC BIG Biotechnology Grant", quantum: "Up to ₹50 Lakhs", nature: "100% Equity-Free", slug: "services" },
  { title: "Section 80-IAC Tax Exemption", quantum: "3-Year 100% Tax Holiday", nature: "Statutory Relief", slug: "dpiit-recognition" },
  { title: "CGTMSE Credit Guarantee", quantum: "Up to ₹5 Crore", nature: "Collateral-Free Institutional Credit", slug: "cgtmse-scheme" },
  { title: "RKVY RAFTAAR Agribusiness", quantum: "Up to ₹25 Lakhs", nature: "Grant-in-Aid", slug: "rkvy-raftaar" },
  { title: "MSME ZED Certification", quantum: "Up to 80% Govt Subsidy", nature: "Quality & Testing Concession", slug: "zed-certification" },
  { title: "Patent & Trademark Rebates", quantum: "80% Govt Fee Rebate", nature: "IP Protection Scheme", slug: "services" }
];

export const LiveSchemeTicker = () => {
  return (
    <div className="bg-[linear-gradient(90deg,rgba(4,147,177,0.92)_0%,rgba(14,23,60,0.96)_40%,rgba(37,33,34,0.98)_100%)] border-y border-[#0493B1]/40 py-3.5 overflow-hidden relative z-20 text-white select-none">
      <div className="flex items-center">
        {/* Static Prefix on Desktop */}
        <div className="hidden lg:flex items-center gap-2 pl-6 pr-4 border-r border-[#0493B1]/40 bg-[#0E173C] z-10 shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#38D2F0] font-heading">
            Live Central Schemes
          </span>
        </div>

        {/* Marquee Ticker Track */}
        <div className="flex overflow-hidden w-full mask-linear-fade">
          <div className="flex shrink-0 animate-marquee items-center gap-8 py-0.5">
            {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, idx) => (
              <Link
                key={idx}
                href={item.slug.startsWith("services") ? `/${item.slug}` : `/services/${item.slug}`}
                className="flex items-center gap-2.5 hover:text-blue-300 transition-colors group shrink-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary/80" />
                <span className="text-xs font-semibold text-slate-200 group-hover:text-white font-body">
                  {item.title}
                </span>
                <span className="text-[11px] font-bold text-sky-400 bg-blue-950/80 border border-blue-800/60 px-2 py-0.5 rounded font-heading">
                  {item.quantum}
                </span>
                <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
                  ({item.nature})
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

