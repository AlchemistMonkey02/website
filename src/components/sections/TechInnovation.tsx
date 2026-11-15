"use client";

import React, { useState } from "react";
import { 
  Bot, 
  Mic, 
  MessageSquareCode, 
  Workflow, 
  Cloud, 
  Cpu, 
  ArrowRight, 
  CheckCircle2, 
  Terminal, 
  Zap 
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface TechCapability {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  tagline: string;
  badge: string;
  description: string;
  keyFeatures: string[];
  stack: string[];
}

const CAPABILITIES: TechCapability[] = [
  {
    id: "genai",
    name: "AI & Generative AI",
    icon: Bot,
    tagline: "Custom LLMs & Enterprise Intelligence",
    badge: "Foundation Models & RAG",
    description: "Engineering tailored Generative AI architectures, proprietary domain LLMs, and Retrieval-Augmented Generation (RAG) engines that unlock your enterprise data.",
    keyFeatures: [
      "Custom domain-tuned LLMs & embedding pipelines",
      "Private enterprise knowledge-base search (RAG)",
      "Automated document synthesis & DPR generation",
      "Strict data privacy & self-hosted model security"
    ],
    stack: ["OpenAI", "Anthropic Claude", "Llama 3", "LangChain", "Vector DBs (Pinecone/Milvus)"]
  },
  {
    id: "voice",
    name: "Voice Agents",
    icon: Mic,
    tagline: "Human-Like Conversational Voice Bots",
    badge: "Sub-Second Latency Speech AI",
    description: "Ultra-responsive conversational voice agents capable of handling inbound calls, booking consultations, and providing 24/7 vernacular support in English, Hindi, and regional dialects.",
    keyFeatures: [
      "Natural multilingual conversational turn-taking",
      "Inbound customer support & appointment scheduling",
      "Outbound lead qualification & payment reminders",
      "Seamless CRM & telephony telephony integration"
    ],
    stack: ["LiveKit", "Whisper", "ElevenLabs", "Deepgram", "Twilio SIP Trunking"]
  },
  {
    id: "chatbots",
    name: "AI Chatbots & Conversational Commerce",
    icon: MessageSquareCode,
    tagline: "Omnichannel Intelligent Assistants",
    badge: "WhatsApp Business API",
    description: "Autonomous AI chatbots that engage prospects across WhatsApp, web portals, and social channels, automating sales qualification and immediate customer care.",
    keyFeatures: [
      "Official WhatsApp Green Tick Business API integration",
      "Interactive product catalogs & automated checkout",
      "Context-aware intent resolution & human handoff",
      "Real-time ticket logging in HubSpot / Zoho CRM"
    ],
    stack: ["Meta WhatsApp Cloud API", "Botpress", "FastAPI", "Redis", "WebSockets"]
  },
  {
    id: "automation",
    name: "Intelligent Automation (RPA)",
    icon: Workflow,
    tagline: "Zero-Touch Workflow Orchestration",
    badge: "Enterprise RPA & Data Pipelines",
    description: "Eliminating manual bottlenecks across accounting, GST filing, compliance audits, and invoicing with autonomous robotic process automation.",
    keyFeatures: [
      "Automated invoice OCR & Tally/Zoho data sync",
      "Govt portal scraping & compliance status crawlers",
      "Cross-platform webhook & API synchronization",
      "Audit trail logging with zero human error"
    ],
    stack: ["Python RPA", "Airflow", "n8n", "Docker", "PostgreSQL"]
  },
  {
    id: "cloud",
    name: "Cloud & Modern Architecture",
    icon: Cloud,
    tagline: "Scalable, High-Availability Cloud",
    badge: "AWS & Google Cloud DevOps",
    description: "Architecting resilient, ISO-compliant cloud foundations with microservices, auto-scaling Kubernetes clusters, and bank-grade data encryption.",
    keyFeatures: [
      "Multi-region high availability & disaster recovery",
      "SOC2 & ISO 27001-aligned security configurations",
      "Automated CI/CD deployment pipelines",
      "Cost optimization & FinOps infrastructure audits"
    ],
    stack: ["AWS", "Google Cloud", "Kubernetes", "Terraform", "Next.js 16 / TypeScript"]
  }
];

export const TechInnovation = () => {
  const [activeTab, setActiveTab] = useState<string>(CAPABILITIES[0].id);
  const activeCap = CAPABILITIES.find(c => c.id === activeTab) || CAPABILITIES[0];
  const IconComp = activeCap.icon;

  return (
    <section id="technology" className="py-20 md:py-28 bg-[#0E173C] text-white relative overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/3 w-[700px] h-[450px] bg-white/5 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading backdrop-blur-md">
            <Cpu className="w-4 h-4 text-white" />
            <span>10 &bull; Modern Enterprise Tech Stack</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading leading-[1.18] mb-4 text-white">
            Technology &amp; Innovation
          </h2>

          <p className="text-white/70 text-base md:text-lg leading-relaxed font-body max-w-2xl mx-auto">
            Leveraging cutting-edge AI, autonomous voice agents, robotic automation, and sovereign cloud infrastructure to future-proof Indian enterprises.
          </p>
        </div>

        {/* Capability Pill Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12">
          {CAPABILITIES.map((cap) => {
            const CapIcon = cap.icon;
            const isSelected = cap.id === activeTab;
            return (
              <button
                key={cap.id}
                onClick={() => setActiveTab(cap.id)}
                className={`flex items-center gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold font-heading transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-white text-[#0E173C] shadow-lg scale-[1.03]"
                    : "bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                <CapIcon className={`w-4 h-4 ${isSelected ? "text-[#0E173C]" : "text-white"}`} />
                <span>{cap.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Technology Showcase Card */}
        <div className="bg-white/5 rounded-3xl p-6 sm:p-10 lg:p-12 border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center shrink-0 border border-white/20 shadow-inner">
                  <IconComp className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold tracking-wider uppercase text-white/80">
                    {activeCap.badge}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
                    {activeCap.name}
                  </h3>
                </div>
              </div>

              <p className="text-white/70 text-sm sm:text-base leading-relaxed font-body mb-6">
                {activeCap.description}
              </p>

              {/* 4 Feature Points */}
              <div className="space-y-3 mb-8">
                {activeCap.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-white/90 font-medium">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>

              {/* Consultation Button */}
              <button
                onClick={() => openServiceApplyModal({ serviceTitle: `${activeCap.name} Advisory & Deployment`, category: "Technology Innovation" })}
                className="py-3 px-6 sm:px-8 rounded-full font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer bg-white text-[#0E173C] hover:bg-white/90"
              >
                <span>Deploy {activeCap.name.split("&")[0].trim()} For Your Business</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Tech Stack & Architecture Card */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="rounded-2xl bg-white/5 p-6 sm:p-7 border border-white/10 relative overflow-hidden shadow-xl">
                
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/70 mb-4 pb-3 border-b border-white/10">
                  <Terminal className="w-4 h-4 text-white" />
                  <span>Technology Stack &amp; Protocols</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {activeCap.stack.map((item, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-white/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                  <div className="flex items-center gap-2 text-white text-xs font-bold font-heading uppercase tracking-wide mb-1">
                    <Zap className="w-4 h-4" />
                    <span>Deployment Benchmark</span>
                  </div>
                  <p className="text-white/70 text-xs leading-relaxed">
                    Zero-lockin modular architecture, complete IP ownership delivered to your organization, and enterprise SLA-backed reliability.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
