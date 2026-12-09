export interface KnowledgeArticleSection {
  heading: string;
  paragraphs: string[];
  keyPoints?: string[];
}

export interface KnowledgeArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  updatedAt: string;
  summary: string;
  sections: KnowledgeArticleSection[];
}

export const knowledgeArticles: KnowledgeArticle[] = [
  {
    slug: "government-scheme-grant-guides",
    title: "Government Scheme & Grant Guides",
    category: "Sovereign Capital",
    readTime: "6 min read",
    updatedAt: "Updated 2026",
    summary:
      "A comprehensive founder's guide to non-dilutive central and state government grants, seed funds, and credit-linked subsidies in India.",
    sections: [
      {
        heading: "Why Non-Dilutive Government Grants Matter",
        paragraphs: [
          "For early-stage Indian startups and MSMEs, raising institutional equity too early often results in excessive dilution before product-market fit. Central and State Government schemes bridge this gap by offering non-dilutive capital—grants, soft loans, and interest subsidies—that allow founders to retain 100% ownership while validating technology and scaling operations.",
          "Programs such as the Startup India Seed Fund Scheme (SISFS), RKVY-RAFTAAR for agri-tech, SAMRIDH for software products, and PMEGP for manufacturing provide anywhere from ₹10 Lakhs to ₹50 Lakhs in direct financial backing.",
        ],
        keyPoints: [
          "100% equity retention with zero dilution to external investors.",
          "Validation from accredited incubators and nodal ministries boosts private VC credibility.",
          "Covers prototype development, clinical/field trials, IP filing, and initial commercialization.",
        ],
      },
      {
        heading: "Key Eligibility & Preparation Checklist",
        paragraphs: [
          "Most central grant programs require your entity to be incorporated as a Private Limited Company, LLP, or Registered Partnership, and recognized by DPIIT under Startup India. Additionally, the startup should typically be less than 2 to 10 years old depending on the specific scheme.",
          "Before applying, founders must prepare a bank-grade Detailed Project Report (DPR), a 3-year financial projection, a clear use-of-funds milestone table, and a concise pitch deck demonstrating innovation and scalability.",
        ],
      },
    ],
  },
  {
    slug: "dpr-detailed-project-report-templates",
    title: "DPR (Detailed Project Report) Templates",
    category: "Financial Modeling",
    readTime: "5 min read",
    updatedAt: "Updated 2026",
    summary:
      "How to structure an institutional, bank-grade Detailed Project Report (DPR) for PMEGP, CGTMSE, Mudra, and central ministry grants.",
    sections: [
      {
        heading: "What is a Detailed Project Report (DPR)?",
        paragraphs: [
          "A Detailed Project Report (DPR) is the single most important technical and financial document evaluated by banks, SIDBI, DICs, and government grant committees. It translates your business idea into a structured 3-to-5-year operational and financial blueprint.",
          "Unlike a casual investor pitch deck, a DPR requires precise capital expenditure (CapEx) breakdowns, working capital cycle calculations, Debt Service Coverage Ratio (DSCR), Break-Even Point (BEP), and statutory compliance roadmaps.",
        ],
        keyPoints: [
          "Executive Summary & Promoter Background",
          "Market Feasibility, Demand Analysis & Unit Economics",
          "Machinery, Equipment & Infrastructure CapEx Schedule",
          "5-Year Projected P&L, Balance Sheet, Cash Flow & DSCR",
        ],
      },
      {
        heading: "Common Mistakes That Cause Rejection",
        paragraphs: [
          "Many applications are rejected not because the business is weak, but because the DPR contains mismatched financial assumptions, missing machinery quotations, or unrealistic revenue projections without supporting unit economics.",
          "At VenturesNodes, our CA and financial modeling team builds audit-ready DPRs tailored to the exact format required by nationalized banks and nodal agencies.",
        ],
      },
    ],
  },
  {
    slug: "startup-india-tax-exemptions-80-iac",
    title: "Startup India Tax Exemptions (80-IAC)",
    category: "Tax & DPIIT",
    readTime: "5 min read",
    updatedAt: "Updated 2026",
    summary:
      "Everything founders need to know about securing DPIIT recognition and claiming a 100% income tax holiday for 3 consecutive years under Section 80-IAC.",
    sections: [
      {
        heading: "Understanding Section 80-IAC Tax Holiday",
        paragraphs: [
          "Section 80-IAC of the Income Tax Act allows eligible DPIIT-recognized startups to claim a 100% deduction on profits for any 3 consecutive assessment years out of their first 10 years since incorporation.",
          "This tax holiday significantly improves early-stage cash flows, allowing profitable startups to reinvest 100% of their earnings back into R&D, hiring, and market expansion.",
        ],
        keyPoints: [
          "100% income tax exemption on business profits for 3 consecutive years.",
          "Available to Private Limited Companies and LLPs incorporated on or after April 1, 2016.",
          "Annual turnover must not exceed ₹100 Crore in any previous financial year.",
        ],
      },
      {
        heading: "Inter-Ministerial Board (IMB) Approval Process",
        paragraphs: [
          "Simply having a DPIIT Startup India certificate is not enough to claim Section 80-IAC. The startup must separately apply to the Inter-Ministerial Board (IMB) with a pitch deck, video demonstration, audited financials, and a clear explanation of technological innovation or employment generation.",
        ],
      },
    ],
  },
  {
    slug: "angel-tax-valuation-advisory",
    title: "Angel Tax & Valuation Advisory",
    category: "Fundraising & Valuation",
    readTime: "6 min read",
    updatedAt: "Updated 2026",
    summary:
      "Navigating startup equity fundraising, Rule 11UA valuation methodologies, Merchant Banker / CA reports, and cap-table compliance.",
    sections: [
      {
        heading: "Why Fair Market Valuation (FMV) Matters",
        paragraphs: [
          "Whenever a Private Limited Company raises equity capital from angel investors, family offices, or VCs, the share issue price must be backed by a defensible Fair Market Value (FMV) report under Rule 11UA of the Income Tax Rules.",
          "Using Discounted Cash Flow (DCF) or Net Asset Value (NAV) methods accurately protects both the company and its investors from scrutiny during tax assessments and due diligence.",
        ],
        keyPoints: [
          "DCF valuation reports certified by a SEBI-registered Merchant Banker.",
          "FEMA & RBI FC-GPR compliance for foreign angel/VC investments.",
          "ESOP valuation and cap-table structuring for key employees.",
        ],
      },
      {
        heading: "Preparing for Institutional Due Diligence",
        paragraphs: [
          "Clean valuation records, properly stamped share certificates, and timely PAS-3 filings with the Registrar of Companies ensure smooth follow-on rounds without legal bottlenecks.",
        ],
      },
    ],
  },
  {
    slug: "due-diligence-checklists",
    title: "Due Diligence Checklists",
    category: "Investor Readiness",
    readTime: "7 min read",
    updatedAt: "Updated 2026",
    summary:
      "A complete pre-funding legal, financial, tax, and secretarial due diligence checklist for Indian startups raising Seed to Series A rounds.",
    sections: [
      {
        heading: "What Investors Check Before Signing a Term Sheet",
        paragraphs: [
          "Before wiring capital, institutional investors and acquirers conduct a thorough Due Diligence (DD) across four pillars: Corporate Secretarial (ROC), Financial & Tax, Intellectual Property (IP), and Employment/Contracts.",
          "Even a minor gap—such as unfiled AOC-4/MGT-7, missing founder IP assignment agreements, or unreconciled GST credits—can delay closing by months or reduce your valuation.",
        ],
        keyPoints: [
          "ROC & Secretarial: Updated statutory registers, board/AGM minutes, and PAS-3 filings.",
          "Tax & GST: Timely ITRs, TDS returns (26Q/24Q), and GSTR-2B vs books reconciliation.",
          "IP & Brand: Trademark ownership in the company's name (not personal founder name).",
          "HR & Contracts: Signed employment agreements, NDAs, and ESOP grant letters.",
        ],
      },
    ],
  },
  {
    slug: "corporate-compliance-calendar-2025-26",
    title: "Corporate Compliance Calendar 2025-26",
    category: "Statutory Calendar",
    readTime: "5 min read",
    updatedAt: "FY 2025-26",
    summary:
      "Month-by-month statutory due dates for GST returns, TDS/TCS payments, Advance Tax, and MCA/ROC annual filings.",
    sections: [
      {
        heading: "Key Monthly & Quarterly Deadlines",
        paragraphs: [
          "Staying ahead of statutory due dates eliminates late fees, interest penalties (1.5% per month on TDS/GST), and director disqualifications.",
        ],
        keyPoints: [
          "7th of every month: TDS / TCS payment for the previous month.",
          "11th of every month: GSTR-1 filing (monthly taxpayers).",
          "15th of every month: PF & ESIC monthly ECR payment.",
          "20th of every month: GSTR-3B filing & GST tax payment.",
          "15th Jun, 15th Sep, 15th Dec, 15th Mar: Quarterly Advance Tax installments.",
        ],
      },
      {
        heading: "Annual MCA / ROC & Income Tax Milestones",
        paragraphs: [
          "LLPs must file Form 11 by May 30 and Form 8 by October 30. Private Limited Companies must hold their AGM by September 30, file AOC-4 within 30 days of AGM, and file MGT-7/7A within 60 days of AGM, alongside DIR-3 KYC by September 30.",
        ],
      },
    ],
  },
  {
    slug: "founder-insights-articles",
    title: "Founder Insights & Articles",
    category: "Editorial & Strategy",
    readTime: "5 min read",
    updatedAt: "Updated 2026",
    summary:
      "Practical playbooks, policy breakdowns, and growth strategies curated by VenturesNodes' startup, tax, and AI advisory teams.",
    sections: [
      {
        heading: "Building Capital-Efficient Indian Businesses",
        paragraphs: [
          "From choosing between a Private Limited Company and an LLP on Day 1, to combining non-dilutive government grants with AI-driven operational automation, our Knowledge Base brings together actionable insights from 190+ incubator partnerships and hundreds of founder engagements.",
          "Explore our full blog archive for deep dives into state startup policies, e-commerce marketplace scaling, and AI voice agent deployment.",
        ],
      },
    ],
  },
  {
    slug: "business-certifications",
    title: "Business Certifications Guide",
    category: "Certifications & Quality",
    readTime: "6 min read",
    updatedAt: "Updated 2026",
    summary:
      "A complete guide to essential Indian and international business certifications—ISO, ZED, BIS, FSSAI, CE, FDA, GMP, and DPIIT.",
    sections: [
      {
        heading: "Quality & Management Certifications",
        paragraphs: [
          "Accredited quality and security certifications establish institutional trust with enterprise buyers, government tender committees, and global importers.",
        ],
        keyPoints: [
          "ISO 9001 (Quality Management), ISO 27001 (Information Security), ISO 22000 (Food Safety), & ISO 14001 (Environmental).",
          "ZED Certification (Zero Defect Zero Effect) by the Ministry of MSME with up to 80% subsidy for micro/small units.",
          "WHO-GMP (Good Manufacturing Practice) for pharmaceutical, Ayurvedic, and nutraceutical manufacturers.",
        ],
      },
      {
        heading: "Product Safety, Export & Regulatory Certifications",
        paragraphs: [
          "Selling regulated products in India or exporting to the US and Europe requires mandatory product-level certifications.",
        ],
        keyPoints: [
          "BIS Registration (ISI & CRS) for electronics, appliances, and industrial goods sold in India.",
          "FSSAI Basic, State & Central License for all food, beverage, cloud kitchen, and FMCG businesses.",
          "CE Marking for European Economic Area exports & US FDA Facility Registration for US exports.",
          "DPIIT Startup India & MSME Udyam Certificates for tax holidays and tender preferences.",
        ],
      },
    ],
  },
  {
    slug: "msme-benefits",
    title: "Benefits of MSME (Udyam) Registration",
    category: "MSME & Subsidies",
    readTime: "5 min read",
    updatedAt: "Updated 2026",
    summary:
      "Unlock collateral-free credit, 1%–1.5% interest subsidies, government tender EMD exemptions, and delayed-payment protection with Udyam Registration.",
    sections: [
      {
        heading: "Financial, Credit & Subsidy Advantages",
        paragraphs: [
          "Registering your business under the Ministry of MSME (Udyam) classifies your enterprise as Micro, Small, or Medium, unlocking priority sector lending and direct central/state subsidies.",
        ],
        keyPoints: [
          "Collateral-Free Loans under CGTMSE up to ₹5 Crore without third-party guarantees.",
          "Lower Interest Rates (1% to 1.5% concession) on bank overdrafts and term loans.",
          "Credit-Linked Capital Subsidies & State Industrial Investment Subsidies.",
          "100% Reimbursement of ISO Certification fees and ZED subsidy support.",
        ],
      },
      {
        heading: "Government Tenders, IP & Legal Protection",
        paragraphs: [
          "Beyond bank credit, MSMEs receive strong statutory protection and procurement preferences across GeM and PSU tenders.",
        ],
        keyPoints: [
          "100% Exemption from Earnest Money Deposit (EMD) in government and PSU tenders.",
          "Protection Against Delayed Payments under MSME Samadhaan (mandatory 45-day payment rule with compound interest).",
          "50% Fee Rebate on Trademark Registration and 80% Rebate on Patent Filing.",
          "Electricity Bill Concessions and Bar Code (GS1) registration fee subsidies.",
        ],
      },
    ],
  },
];
