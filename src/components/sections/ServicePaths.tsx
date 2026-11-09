"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Landmark, LineChart, Cpu } from "lucide-react";
import Link from "next/link";

const pathsData = [
  {
    id: "incorporation",
    title: "Company Setup & Compliance",
    icon: ShieldCheck,
    iconColor: "text-[#0493B1]",
    dotColor: "bg-[#0493B1]",
    badgeBg: "bg-[#E6F7FA] border-[#B4ECF5]",
    description: "Incorporate with regulatory precision and zero legal friction across India.",
    services: [
      { title: "Startup India Registration", slug: "startup-india" },
      { title: "MSME Udyam Registration", slug: "udyam-registration" },
      { title: "Private Limited Company", slug: "register-private-limited" },
      { title: "GST & Tax Advisory", slug: "gst-registered" },
      { title: "ISO Certifications", slug: "iso-certification" },
    ]
  },
  {
    id: "grants",
    title: "Government Grants & Funds",
    icon: Landmark,
    iconColor: "text-emerald-600",
    dotColor: "bg-emerald-600",
    badgeBg: "bg-emerald-50 border-emerald-100",
    description: "Secure non-dilutive capital and seed grants from verified central schemes.",
    services: [
      { title: "Startup India Seed Fund", slug: "seed-fund" },
      { title: "RKVY RAFTAAR Grant", slug: "rkvy-raftaar" },
      { title: "Textile & Manufacturing Grants", slug: "textile-grants" },
      { title: "PMEGP Scheme", slug: "pmegp-scheme" },
      { title: "Samridh Scheme", slug: "samridh-scheme" },
    ]
  },
  {
    id: "strategy",
    title: "Strategic Consultancy",
    icon: LineChart,
    iconColor: "text-[#0E173C]",
    dotColor: "bg-[#0E173C]",
    badgeBg: "bg-slate-100 border-slate-200",
    description: "Institutional pitch decks, valuation, and executive financial strategy.",
    services: [
      { title: "Pitch Deck Preparation", slug: "pitch-deck" },
      { title: "Financial Modeling", slug: "financial-modeling" },
      { title: "Business Plan Strategy", slug: "business-plan" },
      { title: "DPIIT Recognition Support", slug: "dpiit-recognition" },
      { title: "Valuation Certificates", slug: "valuation" },
    ]
  },
  {
    id: "growth",
    title: "Digital Ecosystem & IT Scale",
    icon: Cpu,
    iconColor: "text-[#0493B1]",
    dotColor: "bg-[#0493B1]",
    badgeBg: "bg-[#E6F7FA] border-[#B4ECF5]",
    description: "Enterprise web, AI workflows, and digital transformation architecture.",
    services: [
      { title: "Custom Web & App Development", slug: "web-development" },
      { title: "AI Automation & Chatbots", slug: "ai-workflow-automation" },
      { title: "Cloud Infrastructure Setup", slug: "cloud-infrastructure" },
      { title: "WhatsApp Green Tick", slug: "whatsapp-green-tick" },
      { title: "Digital Performance Marketing", slug: "performance-marketing" },
    ]
  }
];

interface ServicePathsProps {
  data?: any;
  services?: any[];
}

export const ServicePaths = ({ data, services }: ServicePathsProps) => {
  const isOldData = data && data.length > 0 && data[0]?.title?.toLowerCase().includes("market");

  const displayPaths = data && data.length > 0 && !isOldData ? data.map((d: any, i: number) => ({
    id: d._id || `path-${i}`,
    title: d.title,
    icon: pathsData[i % pathsData.length].icon,
    iconColor: pathsData[i % pathsData.length].iconColor,
    dotColor: pathsData[i % pathsData.length].dotColor,
    badgeBg: pathsData[i % pathsData.length].badgeBg,
    description: d.description,
    services: services && services.length > 0 ? services.slice(i * 5, (i + 1) * 5) : pathsData[i % pathsData.length].services
  })) : pathsData;

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-primary text-xs font-semibold uppercase tracking-wider font-heading mb-4">
            Consulting Pathways
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-secondary font-heading mb-4 tracking-tight leading-tight">
            The Complete Enterprise Advisory Ecosystem
          </h2>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed font-body">
            Navigate your growth through our specialized consulting pillars. From incorporation to non-dilutive capital and enterprise digital infrastructure.
          </p>
        </div>

        {/* 4 Path Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {displayPaths.map((path: any, idx: number) => {
            const Icon = path.icon || ShieldCheck;
            return (
              <motion.div
                key={path.id}
                initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.12, duration: 0.6, ease: "easeOut" }}
                className="group relative p-8 rounded-3xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(7,13,30,0.03)] hover:shadow-[0_20px_50px_rgba(2,132,199,0.1)] hover:-translate-y-1.5 hover:border-primary/40 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Subtle colored glow */}
                <div className={`absolute top-0 right-0 w-36 h-36 rounded-full blur-[60px] opacity-0 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none ${path.dotColor} -translate-y-1/2 translate-x-1/2`} />

                <div className={`mb-6 p-3.5 rounded-2xl w-max border ${path.badgeBg} group-hover:scale-105 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${path.iconColor}`} />
                </div>
                
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 font-heading">
                  Pillar 0{idx + 1}
                </div>

                <h3 className="text-xl font-bold text-secondary font-heading tracking-tight leading-snug mb-3 group-hover:text-primary transition-colors duration-200">
                  {path.title}
                </h3>
                
                <p className="text-[14px] text-slate-600 leading-relaxed mb-8 flex-grow font-body">
                  {path.description}
                </p>
                
                <div className="pt-6 border-t border-slate-100">
                  <ul className="space-y-3">
                    {path.services.map((service: any, sIdx: number) => (
                      <li key={sIdx} className="flex items-center gap-2.5 group/item">
                        <div className={`w-1.5 h-1.5 rounded-full ${path.dotColor} shrink-0 group-hover/item:scale-150 transition-transform duration-200`} />
                        <Link 
                          href={`/services/${service.slug}`}
                          className="text-[13.5px] text-slate-600 group-hover/item:text-primary group-hover/item:font-medium transition-colors duration-200 leading-tight flex-1 flex justify-between items-center font-body"
                        >
                          <span>{service.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1.5 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-200 text-primary" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link 
                      href="/services" 
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary group-hover:text-secondary transition-colors"
                    >
                      <span>View All Services</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
