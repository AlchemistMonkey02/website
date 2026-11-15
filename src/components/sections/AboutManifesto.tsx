"use client";

import React from "react";
import { ShieldCheck, CheckCircle2, XCircle, Scale, Lock, HeartHandshake } from "lucide-react";

export const AboutManifesto = () => {
  return (
    <section className="py-20 md:py-28 bg-[#0E173C] text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <Scale className="w-3.5 h-3.5 text-white" />
            <span>The Founder Advisory Manifesto</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading leading-[1.15] mb-5">
            Our Uncompromising Ethical Standards
          </h2>

          <p className="text-white/70 text-base md:text-lg leading-relaxed font-body">
            In an industry frequently tainted by aggressive brokers, fake guarantee promises, and predatory cuts, VenturesNodes was founded on total institutional integrity.
          </p>
        </div>

        {/* 2-Column Manifesto Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* What We Refuse To Do */}
          <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
                <XCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading text-white">
                  What VenturesNodes Refuses To Do
                </h3>
                <span className="text-xs text-white/60">Practices common among unlicensed middlemen</span>
              </div>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/80 font-body">
                <span className="text-white/60 font-bold shrink-0 mt-0.5">✕</span>
                <span>We never make false &quot;100% Guaranteed Funding&quot; promises to extract advance token fees from ineligible ventures.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/80 font-body">
                <span className="text-white/60 font-bold shrink-0 mt-0.5">✕</span>
                <span>We never copy-paste generic AI or internet templates that get flagged and permanently blacklisted by incubator screening desks.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/80 font-body">
                <span className="text-white/60 font-bold shrink-0 mt-0.5">✕</span>
                <span>We never demand illegal 10%–20% cash cuts on disbursed government grant funds or pressure founders to dilute equity early.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/80 font-body">
                <span className="text-white/60 font-bold shrink-0 mt-0.5">✕</span>
                <span>We never abandon founders after initial portal submission, leaving them stranded during milestone audits and Utilization Certificate filings.</span>
              </li>
            </ul>
          </div>

          {/* What We Guarantee To Deliver */}
          <div className="bg-white/10 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/15">
              <div className="w-10 h-10 rounded-xl bg-white text-[#0E173C] flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5 text-[#0E173C]" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading text-white">
                  What VenturesNodes Delivers
                </h3>
                <span className="text-xs text-white/70 font-medium">Our binding commitment to every partner founder</span>
              </div>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white font-body">
                <span className="text-white font-bold shrink-0 mt-0.5">✓</span>
                <span>Rigorously honest 36-point pre-screening. If your company is not ready, we provide a concrete roadmap instead of false promises.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white font-body">
                <span className="text-white font-bold shrink-0 mt-0.5">✓</span>
                <span>Bespoke bank-grade Detailed Project Reports (DPR) with defensible financial models and unit economics reviewed by Chartered professionals.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white font-body">
                <span className="text-white font-bold shrink-0 mt-0.5">✓</span>
                <span>100% transparent, milestone-linked advisory invoicing. We prioritize sovereign non-dilutive capital to preserve your cap table.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white font-body">
                <span className="text-white font-bold shrink-0 mt-0.5">✓</span>
                <span>Full-lifecycle support including simulated ISMC mock jury pitches, CA-certified Utilization Certificates, and milestone tranche guidance.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* 3 Core Trust Guarantees */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/15">
          <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl">
            <Lock className="w-8 h-8 text-white shrink-0" />
            <div>
              <div className="text-sm font-bold font-heading text-white">100% Confidentiality NDA</div>
              <div className="text-xs text-white/60 font-body">Your IP &amp; technology remain completely protected.</div>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl">
            <ShieldCheck className="w-8 h-8 text-white shrink-0" />
            <div>
              <div className="text-sm font-bold font-heading text-white">Ministry Compliance</div>
              <div className="text-xs text-white/60 font-body">DPIIT, MCA, MSME &amp; Income Tax Act aligned.</div>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl">
            <HeartHandshake className="w-8 h-8 text-white shrink-0" />
            <div>
              <div className="text-sm font-bold font-heading text-white">Founder-First Alignment</div>
              <div className="text-xs text-white/60 font-body">Milestone-linked transparent accountability.</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
