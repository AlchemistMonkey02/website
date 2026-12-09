export interface StartupRegistrationItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  timeline: string;
  idealFor: string;
  deliverables: string[];
  documentsRequired: string[];
  steps: string[];
}

export const startupRegistrations: StartupRegistrationItem[] = [
  {
    slug: "proprietorship",
    title: "Proprietorship",
    description:
      "Fastest business setup for solo founders and freelancers with minimal compliance, MSME Udyam, and bank account advisory.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200&auto=format&fit=crop",
    timeline: "2 - 4 Business Days",
    idealFor: "Solo Founders, Freelancers, Local Traders & Consultants",
    deliverables: [
      "MSME / Udyam Registration Certificate",
      "GST Registration (if applicable)",
      "Shop & Establishment / Trade License Advisory",
      "Current Bank Account Opening Support",
    ],
    documentsRequired: [
      "PAN Card & Aadhaar Card of Proprietor",
      "Passport-size Photograph",
      "Registered Office Address Proof (Electricity Bill / Rent Agreement + NOC)",
      "Bank Statement / Cancelled Cheque",
    ],
    steps: [
      "Document Verification & Business Name Check",
      "Udyam & GST / Local License Filing",
      "Certificate Issuance & Bank Account Setup",
      "Post-Setup Compliance Briefing",
    ],
  },
  {
    slug: "partnership",
    title: "Partnership",
    description:
      "Structured partnership firm deed drafting, notarization, PAN/TAN allotment, and Registrar of Firms filing for co-founders.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
    timeline: "5 - 7 Business Days",
    idealFor: "Co-founders, Family Businesses & Professional Firms",
    deliverables: [
      "Custom Partnership Deed Drafting & Notarization",
      "Firm PAN & TAN Allotment",
      "Registrar of Firms (ROF) Registration",
      "MSME Udyam & Current Account Assistance",
    ],
    documentsRequired: [
      "PAN & Aadhaar of All Partners",
      "Address Proof of Registered Office",
      "Profit-Sharing & Capital Contribution Terms",
      "Passport-size Photos of All Partners",
    ],
    steps: [
      "Drafting Custom Partnership Deed",
      "Stamp Duty & Notarization Execution",
      "PAN/TAN & ROF Filing",
      "Delivery of Registered Deed & Certificates",
    ],
  },
  {
    slug: "one-person-company",
    title: "One Person Company",
    description:
      "Incorporate an OPC with full corporate limited liability, single-promoter control, DIN, DSC, MOA/AOA, and nominee setup.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    timeline: "7 - 10 Business Days",
    idealFor: "Solo Entrepreneurs Seeking Limited Liability & Corporate Credibility",
    deliverables: [
      "Certificate of Incorporation (COI)",
      "1 Director Identification Number (DIN) & DSC",
      "MOA, AOA & Nominee Consent (INC-3)",
      "Company PAN, TAN & Bank Account Kit",
    ],
    documentsRequired: [
      "PAN, Aadhaar & Photo of Director and Nominee",
      "Latest Bank Statement / Utility Bill (under 2 months)",
      "Registered Office Proof & Landlord NOC",
    ],
    steps: [
      "DSC & Name Reservation (SPICe+ Part A)",
      "MOA/AOA & Nominee Filing (SPICe+ Part B)",
      "MCA Approval & COI Issuance",
      "PAN, TAN & Bank Account Activation",
    ],
  },
  {
    slug: "limited-liability-partnership",
    title: "Limited Liability Partnership",
    description:
      "Flexible corporate structure combining partnership agility with limited liability protection, DPIN, and LLP agreement drafting.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
    timeline: "7 - 10 Business Days",
    idealFor: "Agencies, Consulting Firms, Tech Startups & Joint Ventures",
    deliverables: [
      "LLP Certificate of Incorporation",
      "2 DPINs & 2 Digital Signatures (DSC)",
      "Custom LLP Agreement (Form 3 Filing)",
      "LLP PAN, TAN & MSME Registration",
    ],
    documentsRequired: [
      "PAN & Aadhaar of All Designated Partners",
      "Bank Statement / Utility Bill of Partners",
      "Registered Office Electricity Bill & NOC",
    ],
    steps: [
      "DSC & RUN-LLP Name Approval",
      "FiLLiP Incorporation Filing with MCA",
      "LLP Agreement Drafting & Form 3 Filing",
      "PAN/TAN & Compliance Handover",
    ],
  },
  {
    slug: "private-limited-company",
    title: "Private Limited Company",
    description:
      "Investor-ready corporate incorporation with SPICe+ filing, PAN, TAN, ESOP readiness, and seamless VC/angel fundraising.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    timeline: "7 - 10 Business Days",
    idealFor: "High-Growth Startups, SaaS, D2C Brands & VC-Backed Ventures",
    deliverables: [
      "Certificate of Incorporation (COI)",
      "2 DINs & 2 Class-3 DSCs",
      "e-MOA, e-AOA, PAN & TAN",
      "EPFO, ESIC & Bank Account Opening Kit",
    ],
    documentsRequired: [
      "PAN, Aadhaar & Photos of All Directors/Shareholders",
      "Personal Bank Statement / Utility Bill (under 2 months)",
      "Registered Office Proof + Rent Agreement & NOC",
    ],
    steps: [
      "Name Reservation & DSC Procurement",
      "SPICe+ Incorporation & e-MOA/e-AOA Filing",
      "MCA Approval, COI, PAN & TAN Issuance",
      "INC-20A Commencement & Share Certificates",
    ],
  },
  {
    slug: "public-limited-company",
    title: "Public Limited Company",
    description:
      "Scale-ready public limited incorporation for large enterprises planning institutional capital raises or future IPO listings.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop",
    timeline: "12 - 15 Business Days",
    idealFor: "Large Enterprises, NBFCs & IPO-Bound Companies",
    deliverables: [
      "Public Limited Certificate of Incorporation",
      "3 DINs & DSCs for Directors",
      "Custom MOA & AOA, PAN & TAN",
      "Statutory Register & INC-20A Filing",
    ],
    documentsRequired: [
      "PAN & Aadhaar of Minimum 3 Directors & 7 Shareholders",
      "Address Proof of All Promoters",
      "Registered Office Utility Bill & NOC",
    ],
    steps: [
      "DSC & Name Approval with MCA",
      "SPICe+ Filing for 3 Directors & 7 Subscribers",
      "COI, PAN & TAN Allotment",
      "Commencement of Business (INC-20A)",
    ],
  },
  {
    slug: "nidhi-company",
    title: "Nidhi Company",
    description:
      "Mutual benefit NBFC-style incorporation and NDH compliance advisory designed for member-based thrift and lending.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
    timeline: "12 - 15 Business Days",
    idealFor: "Community Thrift, Credit & Mutual Benefit Societies",
    deliverables: [
      "Nidhi Company Certificate of Incorporation",
      "3 DINs & DSCs",
      "Nidhi-Compliant MOA & AOA",
      "NDH-1 / NDH-4 Roadmap & Compliance Guide",
    ],
    documentsRequired: [
      "PAN & Aadhaar of Minimum 3 Directors & 7 Members",
      "Address Proof & Photos of Promoters",
      "Registered Office Proof & NOC",
    ],
    steps: [
      "Name Approval ('Nidhi Limited' suffix)",
      "SPICe+ Incorporation Filing",
      "COI, PAN & TAN Issuance",
      "200-Member & Net Owned Fund Compliance Setup",
    ],
  },
  {
    slug: "producer-company",
    title: "Producer Company",
    description:
      "Empowering agricultural, dairy, and artisan collectives with a formal corporate Producer Company structure and subsidy access.",
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop",
    timeline: "12 - 18 Business Days",
    idealFor: "Farmer Producer Organizations (FPOs), Agri-Collectives & Artisans",
    deliverables: [
      "Producer Company COI",
      "5 DINs & DSCs for Directors",
      "Producer-Specific MOA & AOA",
      "PAN, TAN & FPO Grant Readiness",
    ],
    documentsRequired: [
      "PAN, Aadhaar & Producer Certificate of 10+ Producers / 2+ Institutions",
      "Address Proof of 5 Directors",
      "Registered Office Proof & NOC",
    ],
    steps: [
      "Producer Verification & DSC Procurement",
      "Name Reservation ('Producer Company Limited')",
      "SPICe+ Incorporation & MCA Approval",
      "FPO & NABARD / SFAC Scheme Onboarding",
    ],
  },
  {
    slug: "section-8-company",
    title: "Section 8 Company",
    description:
      "Non-profit NGO incorporation under the Companies Act with 12A, 80G tax exemption, and CSR-1 funding eligibility.",
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1200&auto=format&fit=crop",
    timeline: "12 - 15 Business Days",
    idealFor: "Foundations, Non-Profits, Social Enterprises & CSR Arms",
    deliverables: [
      "Section 8 License (INC-16) & COI",
      "2 DINs & DSCs",
      "Non-Profit MOA & AOA",
      "12A, 80G & CSR-1 Registration Roadmap",
    ],
    documentsRequired: [
      "PAN, Aadhaar & Photos of Minimum 2 Directors",
      "3-Year Projected Income & Expenditure Statement",
      "Registered Office Proof & NOC",
    ],
    steps: [
      "DSC & Name Approval",
      "INC-12 License & SPICe+ Filing",
      "Section 8 COI, PAN & TAN Issuance",
      "NITI Aayog Darpan, 12A & 80G Filing",
    ],
  },
  {
    slug: "trust-registration",
    title: "Trust Registration",
    description:
      "Charitable and private trust deed drafting, sub-registrar registration, and income tax exemption advisory.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200&auto=format&fit=crop",
    timeline: "7 - 10 Business Days",
    idealFor: "Charitable Trusts, Educational Institutions & Family Trusts",
    deliverables: [
      "Custom Trust Deed Drafting",
      "Sub-Registrar Registration",
      "Trust PAN & Bank Account Support",
      "12A & 80G Exemption Advisory",
    ],
    documentsRequired: [
      "PAN & Aadhaar of Settlor, Trustees & 2 Witnesses",
      "Registered Office Proof & Landlord NOC",
      "Trust Objectives & Corpus Details",
    ],
    steps: [
      "Trust Deed Drafting & Stamp Duty",
      "Appointment with Sub-Registrar",
      "Biometric Execution & Deed Registration",
      "PAN Allotment & 12A/80G Filing",
    ],
  },
  {
    slug: "society-registration",
    title: "Society Registration",
    description:
      "Registered welfare, educational, or cultural society setup under the Societies Registration Act with complete bye-laws.",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
    timeline: "15 - 25 Business Days",
    idealFor: "Welfare Associations, Schools, Clubs & Cultural Bodies",
    deliverables: [
      "Society Registration Certificate",
      "Memorandum of Association & Rules/Bye-Laws",
      "Society PAN & Bank Account Kit",
    ],
    documentsRequired: [
      "PAN & Aadhaar of Minimum 7 Governing Body Members",
      "Covering Letter & Minutes of First Meeting",
      "Registered Office Proof & NOC",
    ],
    steps: [
      "Name Search & Bye-Laws Drafting",
      "Submission to Registrar of Societies",
      "Verification & Certificate Issuance",
      "PAN & Darpan Registration",
    ],
  },
  {
    slug: "indian-subsidiary",
    title: "Indian Subsidiary",
    description:
      "End-to-end Indian market entry for foreign companies with wholly-owned subsidiary setup, FDI/FEMA, and RBI compliance.",
    image:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1200&auto=format&fit=crop",
    timeline: "15 - 20 Business Days",
    idealFor: "Foreign Corporations & Global Startups Expanding to India",
    deliverables: [
      "Indian Subsidiary COI, PAN & TAN",
      "Resident Director & Foreign Director DIN/DSC",
      "Apostilled/Notarized Documentation Support",
      "RBI FC-GPR & FEMA Compliance Filing",
    ],
    documentsRequired: [
      "Parent Company COI, MOA/AOA & Board Resolution (Apostilled)",
      "Passport & Address Proof of Foreign Directors",
      "PAN & Aadhaar of 1 Resident Indian Director",
    ],
    steps: [
      "Apostille & DSC Procurement",
      "Name Approval & SPICe+ Incorporation",
      "FDI Capital Inward & FC-GPR Filing",
      "GST, IEC & Post-Incorporation Compliance",
    ],
  },
  {
    slug: "startup-india-registration",
    title: "Startup India Registration",
    description:
      "Official DPIIT Startup India recognition unlocking 80-IAC tax holiday, fast-track patents, and Seed Fund eligibility.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop",
    timeline: "3 - 5 Business Days",
    idealFor: "Innovative Pvt Ltd, LLP & Partnership Startups",
    deliverables: [
      "DPIIT Startup India Recognition Certificate",
      "Innovation & Scalability Brief Drafting",
      "80-IAC Tax Exemption & SISFS Eligibility",
      "80% Patent & 50% Trademark Fee Rebate Access",
    ],
    documentsRequired: [
      "Certificate of Incorporation / Partnership Deed",
      "Pitch Deck / Website / Product Brief",
      "Director/Partner PAN & Authorized Signatory Letter",
    ],
    steps: [
      "NSWS & Startup India Portal Onboarding",
      "Innovation & Scalability Write-up",
      "DPIIT Application Submission",
      "Recognition Certificate & Benefit Activation",
    ],
  },
];
