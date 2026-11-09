"use client";

import React from "react";
import { Users2, Mail, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface TeamMember {
  slug?: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin_url?: string;
  email?: string;
}

const DEFAULT_TEAM: TeamMember[] = [
  {
    slug: "kaushal",
    name: "Kaushal",
    role: "CEO & Managing Director",
    bio: "Passionate about the Indian startup ecosystem, dedicated to assisting early-stage entrepreneurs with incorporation, regulatory compliance, and seed grant roadmaps.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    linkedin_url: "https://linkedin.com",
    email: "kaushal@venturesnodes.com"
  },
  {
    slug: "ravi",
    name: "Ravi",
    role: "Head of Business Development & Growth",
    bio: "Specializes in MSME expansion, channel partnerships, and strategic fundraising for manufacturing and tech businesses.",
    image: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?auto=format&fit=crop&q=80&w=400",
    linkedin_url: "https://linkedin.com",
    email: "ravi@venturesnodes.com"
  },
  {
    slug: "vinod",
    name: "Vinod",
    role: "CTO & Technology Lead",
    bio: "Leads IT development, AI automation workflows, and digital infrastructure for portfolio startups.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
    linkedin_url: "https://linkedin.com",
    email: "vinod@venturesnodes.com"
  },
  {
    slug: "priya",
    name: "Priya",
    role: "Head of Government Schemes & Compliance",
    bio: "Expert on central and state subsidy schemes, DPIIT recognitions, and Ministry grant documentations.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    linkedin_url: "https://linkedin.com",
    email: "priya@venturesnodes.com"
  }
];

interface AboutLeadershipProps {
  team?: TeamMember[];
}

export const AboutLeadership = ({ team }: AboutLeadershipProps) => {
  const displayTeam = (team && team.length > 0) ? team : DEFAULT_TEAM;

  return (
    <section className="py-20 md:py-28 bg-slate-50 relative overflow-hidden border-t border-slate-200/80">
      <div className="container-custom relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-primary text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <Users2 className="w-3.5 h-3.5 text-primary" />
            <span>Executive Leadership &amp; Advisory Council</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-secondary tracking-tight font-heading leading-[1.15] mb-5">
            Meet the Strategists Guiding Your Venture
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body">
            Our cross-disciplinary team brings together senior chartered analysts, venture strategists, tech architects, and regulatory experts dedicated to your growth.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {displayTeam.map((member, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/90 hover:border-primary/40 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Photo */}
                <div className="h-64 sm:h-72 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-secondary font-heading group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <div className="text-xs font-bold text-primary uppercase tracking-wider font-heading mt-1 mb-3">
                    {member.role}
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body line-clamp-3">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Card Footer Links */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => openServiceApplyModal({ serviceTitle: `Advisory Consultation with ${member.name}`, category: "Leadership Desk" })}
                  className="text-xs font-bold text-primary hover:text-blue-700 transition flex items-center gap-1 cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2 text-slate-400">
                  {member.linkedin_url && (
                    <a
                      href={member.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition"
                      aria-label={`${member.name} LinkedIn Profile`}
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  )}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="hover:text-primary transition"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Advisory Council Banner */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-secondary mb-2">
              Looking for a confidential 1-on-1 strategy session?
            </h3>
            <p className="text-slate-600 text-sm sm:text-base font-body leading-relaxed">
              Our partners conduct executive evaluations under full NDA protection. Visit our Jaipur office or schedule a pan-India virtual briefing.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
            <button
              onClick={() => openServiceApplyModal({ serviceTitle: "Executive Founder Briefing", category: "Advisory Council" })}
              className="btn-primary w-full sm:w-auto py-3.5 px-8 text-sm font-bold shadow-lg shadow-primary/25 cursor-pointer !rounded-xl"
            >
              Schedule Founder Briefing
            </button>
            <Link
              href="/contact"
              className="btn-outline w-full sm:w-auto py-3.5 px-6 text-sm font-bold !rounded-xl text-secondary hover:text-primary"
            >
              Visit Jaipur Plaza
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

