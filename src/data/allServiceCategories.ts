export interface CategoryServiceItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  timeline: string;
  idealFor: string;
  deliverables: string[];
  documentsRequired: string[];
  steps: string[];
  pdfUrl?: string;
  pdfName?: string;
  whatsappMessage?: string;
}

export interface ServiceCategoryData {
  categorySlug: string;
  categoryTitle: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  items: CategoryServiceItem[];
}

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function makeItem(
  title: string,
  description: string,
  timeline: string,
  idealFor: string,
  deliverables: string[],
  documentsRequired: string[],
  steps: string[],
  imgIdx: number
): CategoryServiceItem {
  return {
    slug: slugify(title),
    title,
    description,
    image: DEFAULT_IMAGES[imgIdx % DEFAULT_IMAGES.length],
    timeline,
    idealFor,
    deliverables,
    documentsRequired,
    steps,
  };
}

export const allServiceCategories: ServiceCategoryData[] = [
  {
    categorySlug: "direct-taxation",
    categoryTitle: "DIRECT TAXATION",
    heroTitle: "Strategic Direct Tax &",
    heroHighlight: "Corporate Advisory",
    heroDescription:
      "End-to-end corporate tax planning, international DTAA structuring, transfer pricing, and litigation representation.",
    items: [
      makeItem(
        "Corporate Tax Advisory & Compliance",
        "Comprehensive corporate income tax planning, MAT optimization, advance tax computation, and annual ITR filing.",
        "3 - 7 Business Days",
        "Pvt Ltd, Public Ltd, LLPs & Enterprises",
        ["Annual Corporate ITR Filing", "Tax Provisioning & MAT Review", "Deduction & Incentive Optimization", "Advance Tax Computation"],
        ["Audited Financial Statements", "Company PAN & TAN", "Previous Year ITR & Assessment Orders", "TDS / 26AS & AIS Statements"],
        ["Financial & Tax Data Review", "Tax Computation & Optimization", "ITR & Form Filing", "Acknowledgement & Compliance Handover"],
        0
      ),
      makeItem(
        "International Tax Advisory & Compliance",
        "Cross-border tax structuring, DTAA relief, permanent establishment analysis, and Form 15CA/15CB certification.",
        "3 - 5 Business Days",
        "MNCs, Indian Subsidiaries & Exporters",
        ["DTAA & Withholding Tax Advisory", "Form 15CA / 15CB Certification", "Permanent Establishment (PE) Risk Audit", "Cross-Border Remittance Compliance"],
        ["Foreign Remittance Invoice / Agreement", "TRC (Tax Residency Certificate)", "Form 10F & No-PE Declaration", "Bank & Remittance Details"],
        ["Transaction & Treaty Analysis", "Form 15CB CA Certification", "Form 15CA Portal Filing", "Bank Remittance Clearance"],
        1
      ),
      makeItem(
        "Transfer Pricing Study & Documentation",
        "Arm's length benchmarking, Master File preparation, and Form 3CEB certification for international & specified domestic transactions.",
        "10 - 15 Business Days",
        "Cross-Border Groups & Subsidiaries",
        ["Transfer Pricing Benchmarking Study", "Form 3CEB Audit & Filing", "Local File & Master File Documentation", "ALP Defense Strategy"],
        ["Inter-Company Agreements", "Related Party Transaction Ledger", "Group Organizational Structure", "Audited Financials"],
        ["FAR Analysis & Benchmarking", "Economic & Comparables Study", "Form 3CEB Certification", "Portal Filing & Documentation"],
        2
      ),
      makeItem(
        "Litigation & Representation Assistance",
        "Expert drafting and representation before Assessing Officers, CIT(A), and ITAT for scrutiny assessments and tax appeals.",
        "Case-Based Timeline",
        "Businesses & HNIs Facing Tax Notices",
        ["Reply Drafting for 143(2) / 148 Notices", "CIT(A) & ITAT Appeal Filing", "Stay of Demand Applications", "Hearing Representation"],
        ["Income Tax Notice / Assessment Order", "Relevant Financial & Bank Records", "Previous ITRs & Submissions", "Authorization (Vakalatnama / POA)"],
        ["Notice & Merits Evaluation", "Legal Submission & Evidence Prep", "E-Proceedings / Hearing Defense", "Order Review & Next Steps"],
        3
      ),
      makeItem(
        "Personal Tax Advisory",
        "Tailored income tax planning, capital gains optimization, ESOP taxation, and ITR filing for founders and HNIs.",
        "2 - 4 Business Days",
        "Founders, Directors, HNIs & NRIs",
        ["ITR-2 / ITR-3 / ITR-4 Filing", "Capital Gains & ESOP Tax Planning", "NRI Taxation & Foreign Asset Reporting", "Advance Tax & TDS Reconciliation"],
        ["PAN, Aadhaar & Bank Statements", "Form 16 / Salary & ESOP Statements", "Broker Capital Gains Report", "AIS & Form 26AS"],
        ["Income & Investment Review", "Tax-Saving Optimization", "ITR Preparation & Verification", "Filing & Refund Tracking"],
        4
      ),
    ],
  },
  {
    categorySlug: "goods-service-tax",
    categoryTitle: "GOODS & SERVICE TAX",
    heroTitle: "Complete GST Registration,",
    heroHighlight: "Returns & Litigation",
    heroDescription:
      "Seamless GSTIN registration, monthly GSTR-1/3B filings, annual GSTR-9/9C reconciliation, refunds, and notice defense.",
    items: [
      makeItem(
        "GST Advisory and Compliance Service",
        "Ongoing monthly GST advisory, HSN/SAC classification, ITC optimization, and GSTR-2B reconciliation.",
        "Ongoing Monthly",
        "B2B, D2C, SaaS & Manufacturing",
        ["Monthly ITC Reconciliation (GSTR-2B)", "HSN / SAC & Rate Structuring", "RCM & Place of Supply Review", "Compliance Health Check"],
        ["Sales & Purchase Registers", "GSTIN Credentials", "Previous GST Returns", "E-Invoice / E-Way Bill Logs"],
        ["Data & Ledger Sync", "2B vs Books Reconciliation", "Advisory & Error Rectification", "Monthly Sign-off"],
        0
      ),
      makeItem(
        "GST Litigation Services",
        "Drafting replies to GST show-cause notices (DRC-01/ASMT-10), departmental audits, and appellate representation.",
        "Case-Based Timeline",
        "Businesses with GST Notices",
        ["Reply to ASMT-10 & DRC-01 Notices", "GST Audit & Investigation Defense", "Appellate Authority Representation", "Penalty & Interest Mitigation"],
        ["GST Notice / Order Copy", "GSTR-1, 3B & 2B Reconciliations", "Invoices & E-Way Bills", "Bank Payment Proofs"],
        ["Notice & Gap Analysis", "Reconciliation & Evidence Prep", "Portal Reply & Personal Hearing", "Order Closure"],
        1
      ),
      makeItem(
        "GST Registration",
        "Fast GSTIN registration for regular, composition, e-commerce, and multi-state business operations.",
        "3 - 7 Business Days",
        "New Startups, Sellers & Traders",
        ["New GSTIN Certificate", "Additional Place of Business Amendment", "Core & Non-Core Field Updates", "HSN/SAC Setup"],
        ["PAN & Aadhaar of Promoters", "COI / Partnership Deed", "Office Electricity Bill & Rent Agreement + NOC", "Bank Cancelled Cheque"],
        ["Document Verification", "GST Portal TRN & ARN Filing", "Officer Query Resolution", "GSTIN Certificate Issuance"],
        2
      ),
      makeItem(
        "GST Returns",
        "Accurate and timely monthly/quarterly GSTR-1, GSTR-3B, and CMP-08 return filing with zero late fees.",
        "Monthly / Quarterly",
        "All GST-Registered Businesses",
        ["GSTR-1 & IFF Filing", "GSTR-3B & Tax Challan Prep", "GSTR-2B ITC Matching", "Nil Return & QRMP Filing"],
        ["Sales Invoices / Tally Export", "Purchase Register", "Credit/Debit Notes", "GST Portal Login"],
        ["Invoice Data Validation", "2B Reconciliation", "Challan & Return Filing", "ARN Confirmation"],
        3
      ),
      makeItem(
        "GST Annual Return",
        "Comprehensive annual GST reconciliation, GSTR-9 filing, and GSTR-9C reconciliation statement.",
        "5 - 10 Business Days",
        "Businesses with Turnover > ₹2 Cr / ₹5 Cr",
        ["GSTR-9 Annual Return", "GSTR-9C Reconciliation Statement", "Books vs GST Turnover Matching", "ITC Reversal & DRC-03 Advisory"],
        ["Audited Financial Statements", "All Monthly GSTR-1 & 3B", "Annual Purchase & Sales Registers", "Electronic Credit/Cash Ledger"],
        ["Annual Books vs Portal Recon", "Draft GSTR-9/9C Review", "DRC-03 Adjustment (if any)", "Final Portal Filing"],
        4
      ),
      makeItem(
        "GST E-Way Bill",
        "E-Way Bill portal registration, bulk generation setup, and goods transit compliance advisory.",
        "1 - 2 Business Days",
        "Manufacturers, Wholesalers & Logistics",
        ["E-Way Bill Portal Activation", "Sub-User & API Setup", "Validity & Distance Compliance", "Transporter ID Mapping"],
        ["GSTIN & Portal Credentials", "Invoice & Consignment Details", "Transporter / Vehicle Number"],
        ["Portal Registration", "API / Sub-User Configuration", "Test Generation & Training", "Go-Live"],
        5
      ),
      makeItem(
        "LUT in GST",
        "Annual Letter of Undertaking (Form GST RFD-11) filing for zero-rated exports without IGST payment.",
        "1 - 2 Business Days",
        "Exporters of Goods & Services, SaaS",
        ["Form GST RFD-11 Filing", "LUT Reference Number (ARN)", "Export Invoice Compliance Guide"],
        ["GSTIN Credentials", "Previous Year LUT (if any)", "2 Witnesses Details"],
        ["Eligibility Check", "RFD-11 Portal Filing", "Instant LUT ARN Generation", "Compliance Handover"],
        0
      ),
      makeItem(
        "GST Cancellation",
        "Smooth voluntary GSTIN surrender and mandatory GSTR-10 final return filing.",
        "7 - 15 Business Days",
        "Closed or Restructured Businesses",
        ["REG-16 Cancellation Application", "Stock & ITC Reversal Calculation", "GSTR-10 Final Return Filing"],
        ["GSTIN Credentials", "Closing Stock Details", "Pending Return Status"],
        ["Pending Returns Clearance", "REG-16 Filing", "Officer Approval", "GSTR-10 Final Return"],
        1
      ),
      makeItem(
        "GST Registration for Foreigners",
        "Specialized GST registration and compliance for Non-Resident Taxable Persons (NRTP) and OIDAR.",
        "7 - 10 Business Days",
        "Foreign Entities & Global SaaS",
        ["NRTP / OIDAR GST Registration", "Authorized Indian Signatory Setup", "Advance Tax Deposit & Return Filing"],
        ["Foreign Entity Incorporation Docs", "Passport of Authorized Signatory", "Indian Bank Account / Signatory PAN"],
        ["Authorized Rep Appointment", "Portal Application", "Advance Tax Challan", "GSTIN Issuance"],
        2
      ),
      makeItem(
        "GST Refunds",
        "End-to-end RFD-01 refund filing for zero-rated exports, inverted duty structure, and excess cash balance.",
        "15 - 30 Business Days",
        "Exporters & Inverted Duty Manufacturers",
        ["RFD-01 Refund Application", "Statement 3 / 1A Preparation", "Deficiency Memo Resolution", "Bank Credit Tracking"],
        ["Export Invoices & Shipping Bills / FIRC", "GSTR-1, 3B & 2B", "CA Certificate (if > ₹2 Lakhs)"],
        ["Refund Eligibility Computation", "RFD-01 Filing", "Officer Query / RFD-03 Handling", "Sanction Order (RFD-06)"],
        3
      ),
      makeItem(
        "Advance Ruling",
        "Drafting and representation before the Authority for Advance Ruling (AAR) for GST rate & classification clarity.",
        "30 - 60 Business Days",
        "Enterprises with Complex Tax Positions",
        ["ARA-01 Application Drafting", "Legal Precedent Research", "AAR Hearing Representation"],
        ["Transaction & Contract Details", "Product / Service Technical Specs", "GSTIN & Fee Challan"],
        ["Legal Feasibility Review", "ARA-01 Filing", "AAR Hearing", "Ruling Implementation"],
        4
      ),
    ],
  },
  {
    categorySlug: "roc-compliances",
    categoryTitle: "ROC COMPLIANCES",
    heroTitle: "Annual MCA, ROC &",
    heroHighlight: "Corporate Secretarial Filings",
    heroDescription:
      "Stay 100% compliant with the Registrar of Companies (MCA) through timely AOC-4, MGT-7, Form 8/11, and entity closure filings.",
    items: [
      makeItem(
        "Annual Compliance for Private Limited Company",
        "Complete annual ROC package including AOC-4, MGT-7/7A, ADT-1, Board Minutes, and DIR-3 KYC.",
        "Annual / Ongoing",
        "All Private Limited Companies",
        ["Form AOC-4 & MGT-7/7A Filing", "Board & AGM Minutes Drafting", "Statutory Registers Maintenance", "DIR-3 KYC for All Directors"],
        ["Audited Financial Statements", "Audit Report & Board Report", "Director DSCs", "Shareholding Pattern"],
        ["AGM & Board Meeting Prep", "Financials & Report Finalization", "AOC-4 & MGT-7 MCA Filing", "Compliance Certificate"],
        0
      ),
      makeItem(
        "Annual Compliance of LLP",
        "Timely filing of Form 8 (Statement of Accounts & Solvency) and Form 11 (Annual Return) with MCA.",
        "Annual",
        "All Registered LLPs",
        ["Form 11 Annual Return", "Form 8 Statement of Accounts", "Designated Partner DIR-3 KYC", "ITR-5 Coordination"],
        ["LLP Financial Statements", "Partner Contribution Details", "Designated Partner DSCs"],
        ["Form 11 Filing (May 30)", "Accounts Finalization", "Form 8 Filing (Oct 30)", "Acknowledgement Handover"],
        1
      ),
      makeItem(
        "Nidhi Company Compliance",
        "Half-yearly and annual Nidhi Company statutory filings including NDH-1, NDH-2, NDH-3, and AOC-4.",
        "Half-Yearly & Annual",
        "Registered Nidhi Companies",
        ["NDH-1 & NDH-3 Statutory Filings", "Net Owned Fund Ratio Audit", "Deposit & Member Register Review"],
        ["Member Register & Deposit Ledger", "Audited Financials", "Director DSCs"],
        ["Member & NOF Ratio Check", "NDH-3 Half-Yearly Filing", "Annual AOC-4 / MGT-7", "Compliance Sign-off"],
        2
      ),
      makeItem(
        "Section 8 Company Compliance",
        "Annual ROC, 12A/80G renewal, CSR-1, and donor compliance for Section 8 non-profit companies.",
        "Annual",
        "NGOs & Section 8 Foundations",
        ["AOC-4 & MGT-7 Filing", "12A / 80G & Form 10BD Filing", "Donor Receipt & Darpan Updates"],
        ["Audited Income & Expenditure", "Donor List & PANs", "Director DSCs"],
        ["Annual Audit & Board Prep", "ROC Filing", "Income Tax & 10BD Filing", "Compliance Handover"],
        3
      ),
      makeItem(
        "NBFC Compliance",
        "Periodic RBI returns, NBS filings, CKYC, and MCA statutory compliance for registered NBFCs.",
        "Monthly / Quarterly / Annual",
        "RBI-Registered NBFCs",
        ["RBI XBRL / DNBS Returns", "CIC & CKYC Reporting", "Annual Statutory & ROC Filings"],
        ["Loan & Asset Portfolio Data", "RBI Portal Credentials", "Audited Financials"],
        ["Data Extraction & Validation", "RBI Portal Filing", "MCA Annual Filings", "Board Compliance Report"],
        4
      ),
      makeItem(
        "Winding Private Limited Company",
        "Fast-track exit (STK-2) and voluntary strike-off of inactive Private Limited companies.",
        "30 - 60 Business Days",
        "Inactive / Non-Operational Companies",
        ["Form STK-2 Strike-Off Filing", "Statement of Accounts (CA Certified)", "Indemnity Bond & Affidavit Drafting"],
        ["Zero-Balance Bank Closure Letter", "Director PAN, Aadhaar & DSC", "Nil Liability Statement"],
        ["Bank Closure & Accounts Prep", "Board & Shareholder Approval", "STK-2 Filing with ROC", "Gazette Strike-Off"],
        5
      ),
      makeItem(
        "Closure of LLP",
        "Complete LLP strike-off and closure filing via Form 24 with the Registrar of Companies.",
        "30 - 60 Business Days",
        "Inactive / Dormant LLPs",
        ["Form 24 Strike-Off Application", "CA-Certified Statement of Accounts", "Partner Affidavits & Indemnity"],
        ["Bank Account Closure Proof", "Partner PAN, Aadhaar & DSC", "Pending Form 8/11 Status"],
        ["Pending Filings Check", "Statement of Accounts Prep", "Form 24 Filing", "ROC Strike-Off Approval"],
        0
      ),
      makeItem(
        "Revival of Struck Off Companies",
        "NCLT petition drafting and representation for restoration of struck-off companies and DIN activation.",
        "60 - 90 Business Days",
        "Struck-Off Companies with Assets/Business",
        ["NCLT Restoration Petition (Section 252)", "Hearing Representation", "Pending AOC-4/MGT-7 Filing"],
        ["Strike-Off Notice (STK-7)", "Bank Statements & Active Business Proof", "Pending Financial Statements"],
        ["Petition Drafting & Filing", "ROC & Income Tax Notice Service", "NCLT Hearing & Order", "DIN & Company Revival"],
        1
      ),
    ],
  },
  {
    categorySlug: "ecommerce-marketplaces",
    categoryTitle: "E-COMMERCE & MARKETPLACES",
    heroTitle: "GeM Portal, Marketplace &",
    heroHighlight: "Quick Commerce Onboarding",
    heroDescription:
      "Launch and scale across GeM, Amazon, Flipkart, Meesho, Myntra, Zomato, Swiggy, Toing, and 10-minute quick commerce.",
    items: [
      makeItem(
        "GeM Portal Registration & Services",
        "Complete Government e-Marketplace (GeM) seller registration, OEM panel setup, product cataloguing, and bid participation.",
        "3 - 7 Business Days",
        "B2G Suppliers, MSMEs & Manufacturers",
        ["GeM Seller Account & Vendor Assessment", "OEM Panel & Brand Approval", "Product / Service Cataloguing", "Tender & Bid Participation Support"],
        ["Udyam / Incorporation Certificate", "GSTIN & PAN", "Bank Account & ITR Details", "Product Specs & Images"],
        ["Account & KYC Setup", "Caution Money & Vendor Assessment", "Catalog & Brand Listing", "Bid & Order Readiness"],
        0
      ),
      makeItem(
        "Amazon Seller Onboarding & Listing",
        "End-to-end Amazon India seller setup, FBA onboarding, Brand Registry, A+ content, and catalog optimization.",
        "3 - 5 Business Days",
        "D2C Brands, Wholesalers & Manufacturers",
        ["Seller Central Account Setup", "GTIN Exemption / Barcode Listing", "A+ Content & Brand Storefront", "FBA & Easy Ship Configuration"],
        ["GSTIN & PAN", "Bank Account Details", "Trademark (for Brand Registry)", "Product Photos & MRP Details"],
        ["Seller Verification", "Category & Brand Approval", "SEO-Optimized Listing", "Launch & Ad Setup"],
        1
      ),
      makeItem(
        "Flipkart Seller Setup & Management",
        "Complete Flipkart seller onboarding, cataloguing, Flipkart Assured readiness, and marketplace growth.",
        "3 - 5 Business Days",
        "Retailers, Brands & Distributors",
        ["Flipkart Seller Hub Setup", "Brand Approval & Catalog Listing", "Pricing & Inventory Sync", "Flipkart Ads Management"],
        ["GSTIN & PAN", "Cancelled Cheque", "Trademark / Authorization Letter", "Product Images"],
        ["Account Registration", "Brand & Category Approval", "Catalog Upload", "Go-Live"],
        2
      ),
      makeItem(
        "Meesho, Myntra & Limeroad Listing",
        "Multi-platform fashion and lifestyle marketplace onboarding, brand approval, and cataloguing.",
        "5 - 10 Business Days",
        "Fashion, Apparel & Lifestyle Brands",
        ["Meesho Supplier Onboarding", "Myntra & Limeroad Partner Application", "Size Chart & Catalog Formatting", "Return & Margin Optimization"],
        ["GSTIN & PAN", "Trademark Certificate", "Lookbook & Product Catalog"],
        ["Brand Pitch & Application", "Partner Portal Onboarding", "Catalog & QC Approval", "Live Selling"],
        3
      ),
      makeItem(
        "Ajio, Nykaa & JioMart Onboarding",
        "Curated brand onboarding, compliance verification, and catalog listing on Ajio, Nykaa, and JioMart.",
        "7 - 14 Business Days",
        "Beauty, Fashion, FMCG & Retail Brands",
        ["Brand Deck & Onboarding Application", "Marketplace Compliance & QC", "Catalog & Inventory Integration"],
        ["GSTIN, Trademark & FSSAI (for FMCG)", "Brand Lookbook & MRP List", "Company Incorporation Docs"],
        ["Brand Submission", "Commercial Terms & Agreement", "Catalog & Warehouse Sync", "Launch"],
        4
      ),
      makeItem(
        "Zomato & Swiggy Partner Setup",
        "Fast restaurant and cloud kitchen onboarding on Zomato and Swiggy with FSSAI linking and menu setup.",
        "3 - 5 Business Days",
        "Restaurants, Cafes & Cloud Kitchens",
        ["Zomato & Swiggy Partner Registration", "Menu Digitization & Pricing", "FSSAI & GST Linking", "Packaging & Offer Setup"],
        ["FSSAI License", "GSTIN (or Declaration)", "PAN & Bank Cancelled Cheque", "Menu & Dish Photos"],
        ["Partner Application", "FSSAI & Bank Verification", "Menu Upload & Photoshoot", "Live Orders"],
        5
      ),
      makeItem(
        "Toing Shop Setup & Listing",
        "Complete Toing storefront setup, product catalog listing, and payment gateway integration.",
        "2 - 4 Business Days",
        "Local & D2C Merchants",
        ["Toing Merchant Account Setup", "Catalog & Inventory Listing", "Payment & Delivery Configuration"],
        ["PAN, Aadhaar & Bank Details", "GSTIN / Udyam", "Product Photos & Pricing"],
        ["Storefront Creation", "Catalog Upload", "Payment & Shipping Test", "Launch"],
        0
      ),
      makeItem(
        "Quick Commerce (Blinkit, Zepto, Instamart)",
        "10-minute delivery onboarding, dark-store inventory listing, and brand launch on Blinkit, Zepto, and Instamart.",
        "10 - 20 Business Days",
        "FMCG, Beverages, Snacks & Daily Essentials",
        ["Quick Commerce Brand Application", "Dark-Store & Warehouse Onboarding", "EAN Barcode & FSSAI Compliance", "PO & Margin Structuring"],
        ["Company Docs & GSTIN", "FSSAI & GS1 Barcodes", "Product Pitch & Margin Sheet"],
        ["Brand Pitch & Approval", "Warehouse & PO Setup", "Inventory Inwarding", "10-Min Live Delivery"],
        1
      ),
      makeItem(
        "Brand Registry & Trademark Filing",
        "Protect your brand on marketplaces with Trademark filing and Amazon/Flipkart Brand Registry approval.",
        "2 - 4 Business Days",
        "D2C & Private Label Sellers",
        ["Trademark Search & TM-A Filing", "Amazon Brand Registry Enrollment", "Flipkart Brand Protection"],
        ["Brand Logo & Name", "Udyam / Company Docs", "Product Packaging Photos"],
        ["TM Class Search", "Trademark Application Filing", "Marketplace Brand Registry", "A+ & Protection Active"],
        2
      ),
    ],
  },
  {
    categorySlug: "audit-assurance",
    categoryTitle: "AUDIT & ASSURANCE",
    heroTitle: "Independent Statutory,",
    heroHighlight: "Tax & GST Audits",
    heroDescription:
      "Thorough, audit-ready financial reporting, Section 44AB tax audits, and GST reconciliation reviews.",
    items: [
      makeItem(
        "Statutory Audit",
        "Independent statutory audit and financial statement reporting under the Companies Act, 2013.",
        "10 - 20 Business Days",
        "Pvt Ltd, Public Ltd, Section 8 & NBFCs",
        ["Independent Auditor's Report", "Balance Sheet, P&L & Cash Flow Review", "CARO Reporting & IFC Verification", "Board & AGM Audit Support"],
        ["Trial Balance & General Ledger", "Bank Statements & Reconciliations", "Fixed Asset & Inventory Registers", "Previous Audit Reports"],
        ["Audit Planning & Risk Assessment", "Vouching & Ledger Verification", "Draft Financial Review", "Final Signed Audit Report"],
        0
      ),
      makeItem(
        "Tax Audit",
        "Comprehensive income tax audit under Section 44AB with Form 3CA/3CB and Form 3CD filing.",
        "7 - 12 Business Days",
        "Businesses Crossing Tax Audit Thresholds",
        ["Form 3CA / 3CB & Form 3CD", "44AB Compliance Verification", "TDS, 43B & Depreciation Schedule Check"],
        ["Audited / Finalized Books", "TDS Returns & Challans", "Bank & Loan Statements", "GST Reconciliation"],
        ["Books & Clause-by-Clause Review", "Form 3CD Preparation", "CA Certification & Portal Upload", "Client Approval & Filing"],
        1
      ),
      makeItem(
        "GST Audit",
        "Detailed GST audit, ITC verification, and annual reconciliation review for GSTR-9/9C readiness.",
        "7 - 12 Business Days",
        "GST-Registered Enterprises",
        ["Books vs GSTR-1/3B/2B Audit", "Ineligible ITC & RCM Review", "GSTR-9C Reconciliation Support"],
        ["Sales & Purchase Registers", "All GST Returns & Ledgers", "Audited Financial Statements"],
        ["Data & Return Extraction", "Discrepancy & ITC Audit", "Reconciliation Report", "Corrective Filing"],
        2
      ),
    ],
  },
  {
    categorySlug: "it-ai-solutions",
    categoryTitle: "IT & AI SOLUTIONS",
    heroTitle: "Custom Software, ERP,",
    heroHighlight: "AI Agents & Voice Bots",
    heroDescription:
      "Modern full-stack web platforms, custom e-commerce, ERP/CRM systems, accounting software, and autonomous AI & Voice agents.",
    items: [
      makeItem(
        "Website & Web App Development",
        "High-converting corporate websites, SaaS dashboards, and custom full-stack Next.js / React web applications.",
        "2 - 6 Weeks",
        "Startups, D2C Brands & Enterprises",
        ["Custom UI/UX Design (Figma)", "Next.js / React Full-Stack Build", "SEO, Speed & Mobile Optimization", "CMS & Admin Dashboard"],
        ["Brand Guidelines & Logo", "Content & Reference Sites", "Domain & Hosting Access"],
        ["Discovery & Wireframing", "UI/UX & Frontend Build", "Backend & API Integration", "QA Testing & Launch"],
        4
      ),
      makeItem(
        "Custom E-Commerce Platforms",
        "Scalable custom D2C storefronts and headless e-commerce platforms with payment gateways and inventory sync.",
        "3 - 6 Weeks",
        "D2C Brands, Wholesalers & B2B Portals",
        ["Custom Storefront & Checkout", "Razorpay / Stripe / Cashfree Integration", "Shiprocket & Inventory Sync", "Admin & Order Management"],
        ["Product Catalog & Pricing", "Payment Gateway & GST Details", "Shipping Partner Credentials"],
        ["Store Architecture", "UI & Cart/Checkout Build", "Payment & Logistics Sync", "Launch & Training"],
        2
      ),
      makeItem(
        "ERP & CRM Software Solutions",
        "Tailored ERP and CRM systems for sales pipelines, inventory, HR, billing, and multi-branch operations.",
        "4 - 8 Weeks",
        "Growing SMEs, Manufacturers & Agencies",
        ["Custom CRM & Lead Pipeline", "Inventory, Purchase & Vendor ERP", "Role-Based Access & Analytics", "WhatsApp & Email Automation"],
        ["Current Workflow & SOPs", "User Roles & Reporting Needs", "Existing Excel / Legacy Data"],
        ["Workflow Mapping", "Database & Module Build", "Data Migration & UAT", "Team Onboarding"],
        1
      ),
      makeItem(
        "Accounting & Billing Software",
        "Custom GST-ready invoicing, automated ledger management, and financial reporting software.",
        "3 - 6 Weeks",
        "Traders, Service Firms & Multi-Branch SMEs",
        ["GST Invoicing & E-Invoice Ready", "Automated Ledgers & P&L Reports", "Multi-User & Branch Sync", "Tally / Excel Export"],
        ["Invoice Format & Tax Rules", "Chart of Accounts", "User & Branch Structure"],
        ["Requirement & Tax Logic Setup", "Core Billing & Ledger Build", "Testing & GST Validation", "Deployment"],
        0
      ),
      makeItem(
        "AI Agents & Workflow Automation",
        "Custom autonomous AI agents for lead qualification, document processing, RAG knowledge bases, and zero-touch RPA.",
        "2 - 4 Weeks",
        "High-Growth Startups & Ops Teams",
        ["Custom AI Agents (LangGraph / OpenAI)", "Document & DPR Extraction Bots", "CRM & Slack/Email Auto-Sync", "Private RAG Knowledge Base"],
        ["SOPs & Repetitive Workflow List", "Sample Documents / FAQs", "API / CRM Credentials"],
        ["Workflow Audit & Agent Design", "RAG & Tool Integration", "Accuracy Testing & Guardrails", "Production Deployment"],
        4
      ),
      makeItem(
        "AI Voice Agents & Calling Bots",
        "24/7 human-like AI voice agents for inbound customer support, appointment booking, reminders, and sales calls.",
        "2 - 4 Weeks",
        "Healthcare, Real Estate, EdTech & D2C",
        ["Multilingual Voice AI (Hindi/English)", "Inbound & Outbound Calling Setup", "CRM Call Logging & Transcripts", "Real-Time Calendar Booking"],
        ["Call Scripts & FAQs", "Telephony / SIP Trunk Details", "CRM Webhook Info"],
        ["Voice Persona & Script Design", "Telephony & LLM Integration", "Latency & Accent Tuning", "Live Call Rollout"],
        5
      ),
      makeItem(
        "WhatsApp Business API & Chatbots",
        "Official WhatsApp Business API integration with automated AI chatbots, order updates, and broadcast campaigns.",
        "1 - 2 Weeks",
        "D2C, EdTech, Clinics & Service Brands",
        ["Official Meta WhatsApp API Setup", "AI-Powered Support & Lead Bot", "Automated Payment & Order Alerts", "Broadcast Campaign Dashboard"],
        ["Meta Business Manager Access", "Dedicated Phone Number", "Website & GST/Company Docs"],
        ["Meta Verification & Number Setup", "Chatbot Flow & AI Training", "CRM / Store Integration", "Go-Live"],
        3
      ),
      makeItem(
        "Cloud & SaaS Engineering",
        "Scalable AWS / GCP cloud architecture, DevOps CI/CD pipelines, and mission-critical API platforms.",
        "2 - 6 Weeks",
        "SaaS Startups & Enterprise Tech",
        ["AWS / GCP Cloud Architecture", "Docker, Kubernetes & CI/CD", "High-Availability APIs & Security", "Cost & Performance Optimization"],
        ["Current Repo / Architecture", "Cloud Account Access", "Traffic & Compliance Goals"],
        ["Infrastructure Audit", "IaC & Pipeline Setup", "Migration & Load Testing", "Monitoring & Handover"],
        2
      ),
    ],
  },
  {
    categorySlug: "licenses",
    categoryTitle: "LICENSES & REGISTRATIONS",
    heroTitle: "Business Licenses &",
    heroHighlight: "Statutory Registrations",
    heroDescription:
      "Fast, end-to-end processing for 33+ central, state, municipal, and industry-specific licenses across India.",
    items: [
      makeItem("Provident Fund Registration", "Mandatory EPFO employer registration and monthly ECR compliance for growing teams.", "3 - 5 Business Days", "Businesses with 20+ Employees", ["EPFO Establishment Code", "Digital Signature Mapping", "Monthly ECR Setup"], ["PAN & COI / Partnership Deed", "Bank Cancelled Cheque", "Employee Details & DSC"], ["Portal Registration", "Document Upload & DSC", "EPFO Code Allotment", "Compliance Briefing"], 0),
      makeItem("ESIC Registration", "Employee State Insurance employer registration and medical benefit compliance.", "3 - 5 Business Days", "Establishments with 10+ Employees", ["ESIC 17-Digit Employer Code", "Employee Pehchan Card Setup", "Monthly Challan Guide"], ["PAN & COI", "Address Proof & Bank Details", "Employee List & Salary"], ["Portal Filing", "KYC Verification", "ESIC Code Issuance", "Handover"], 1),
      makeItem("Shops & Establishment Registration", "State Labour Act Gumasta / Shop & Establishment license for offices and retail stores.", "3 - 7 Business Days", "Offices, Shops, Cafes & Warehouses", ["State Shop & Establishment Certificate", "Labour Law Display Compliance"], ["PAN & Aadhaar", "Shop / Office Photo with Signboard", "Rent Agreement & Electricity Bill"], ["State Portal Application", "Fee Payment", "Inspector Verification", "Certificate Issuance"], 2),
      makeItem("Udyam Registration", "Official MSME Udyam certificate unlocking priority lending, subsidies, and tender benefits.", "1 - 2 Business Days", "Micro, Small & Medium Enterprises", ["Udyam Registration Certificate", "NIC Code Classification", "MSME Samadhaan & Subsidy Access"], ["Aadhaar & PAN of Promoter", "GSTIN (if applicable)", "Bank Account & Turnover Info"], ["Aadhaar OTP Verification", "NIC Code & Investment Filing", "Instant Udyam Certificate", "Download"], 3),
      makeItem("NSIC Registration", "Single Point Registration Scheme (SPRS) for government tender EMD exemption.", "10 - 15 Business Days", "MSMEs Participating in Govt. Tenders", ["NSIC SPRS Certificate", "EMD Exemption in Govt. Tenders", "Technical Capability Report"], ["Udyam Certificate", "Audited Financials (3 Years)", "Plant & Machinery List"], ["Application & Fee Filing", "Inspection Agency Audit", "NSIC Approval", "Certificate Delivery"], 4),
      makeItem("FSSAI Registration/License", "Basic, State, and Central FSSAI food safety license for restaurants, cloud kitchens, and FMCG.", "5 - 15 Business Days", "F&B, Cloud Kitchens, FMCG & Exporters", ["FSSAI Registration / License Certificate", "FoSCoS Portal Compliance", "Product Category Mapping"], ["PAN, Aadhaar & Photo", "Kitchen / Premise Proof & NOC", "Food Safety Management Plan"], ["FoSCoS Application", "Document & Premises Review", "Query Resolution", "FSSAI License Issuance"], 5),
      makeItem("Eating House License", "Police and municipal Eating House approval for restaurants, cafes, and hospitality venues.", "15 - 30 Business Days", "Restaurants, Cafes & Lounges", ["Eating House License", "Fire & Health Trade NOC Guidance"], ["FSSAI License & Trade License", "Premises Layout & Fire NOC", "CCTV & Police Verification Docs"], ["Online Police Portal Filing", "Document & Site Inspection", "License Approval", "Delivery"], 0),
      makeItem("Trademark Registration", "Complete TM search, class selection, and TM-A filing to protect your brand name and logo.", "1 - 3 Business Days", "Startups, D2C Brands & Enterprises", ["Trademark Search Report", "TM-A Application & ™ Symbol Usage", "Objection & Hearing Advisory"], ["Brand Logo & Name", "Udyam / Startup India Certificate (for 50% fee rebate)", "Signed TM-48 Authorization"], ["TM Class & Conflict Search", "TM-A Portal Filing", "Application Number & ™ Usage", "Examination Tracking"], 1),
      makeItem("Import Export Code", "Lifetime DGFT Import Export Code (IEC) for international trade, customs, and global SaaS.", "2 - 3 Business Days", "Importers, Exporters & Global Brands", ["DGFT IEC Certificate", "AD Code Registration Guidance"], ["PAN & Aadhaar", "Bank Cancelled Cheque", "Office Address Proof"], ["DGFT Portal Setup", "IEC Application Filing", "Instant IEC Allotment", "Handover"], 2),
      makeItem("ISO Certification", "Fast-track ISO 9001, 27001, 22000, and 14001 quality and security management certification.", "5 - 10 Business Days", "IT, Manufacturing, Healthcare & Tenderers", ["Accredited ISO Certificate", "Quality Manual & SOP Templates"], ["Company Registration Docs", "Scope of Business", "Sample Invoices"], ["Gap Assessment", "Documentation & Audit", "Accreditation Review", "ISO Certificate Issuance"], 3),
      makeItem("RERA Registration", "State RERA registration for real estate projects, builders, and property agents.", "15 - 30 Business Days", "Real Estate Developers & Agents", ["State RERA Registration Certificate", "Quarterly RERA Compliance Setup"], ["Land Title & Sanctioned Plans", "CA, Architect & Engineer Certificates", "Promoter KYC & Financials"], ["Portal Onboarding", "Technical & Financial Filing", "Authority Review", "RERA Number Allotment"], 4),
      makeItem("Trade License", "Local Municipal Corporation trade permit for commercial, retail, and industrial premises.", "7 - 15 Business Days", "Retailers, Offices & Warehouses", ["Municipal Trade License", "Annual Renewal Support"], ["Property Tax Receipt / Rent Agreement", "PAN, Aadhaar & NOC", "Premises Layout"], ["Municipal Portal Filing", "Fee Payment & Inspection", "License Issuance", "Handover"], 5),
      makeItem("Professional Tax", "State PTRC and PTEC registration and periodic return filing for employers and professionals.", "3 - 5 Business Days", "Employers, Directors & Professionals", ["PTEC & PTRC Registration Certificates", "Monthly/Annual Return Filing"], ["PAN, COI & Address Proof", "Employee Salary Register", "Bank Details"], ["State Tax Portal Filing", "Document Verification", "PTIN Allotment", "Compliance Setup"], 0),
      makeItem("DOT OSP License", "Department of Telecommunications OSP registration for BPOs, call centers, and ITES.", "7 - 15 Business Days", "BPOs, Call Centers & ITES", ["DOT OSP Registration", "Network Diagram & Compliance"], ["COI, MOA & AOA", "Network Architecture Diagram", "Director KYC"], ["Saral Sanchar Portal Filing", "Technical Document Review", "DOT Approval", "Certificate Delivery"], 1),
      makeItem("Barcode Registration", "Official GS1 India GTIN / EAN barcode registration for retail, Amazon, and quick commerce.", "3 - 5 Business Days", "FMCG, Retail & D2C Brands", ["GS1 India Barcode Allotment", "GTIN-13 / EAN Numbers"], ["PAN, GSTIN & COI / Udyam", "Product List & Turnover Proof"], ["GS1 Application", "Fee Payment", "Barcode Prefix Allotment", "Dashboard Training"], 2),
      makeItem("Copyright Registration", "Legal copyright protection for software source code, books, music, and digital content.", "15 - 30 Business Days", "Software Companies, Creators & Authors", ["Copyright Diary Number & Certificate", "NOC & Work Submission"], ["Source Code / Literary Work PDF", "Author & Applicant KYC", "NOC (if applicable)"], ["Application Filing", "30-Day Waiting Period", "Scrutiny & Approval", "Copyright Certificate"], 3),
      makeItem("Design Registration", "Industrial design protection for unique product shapes, packaging, and UI/UX.", "15 - 30 Business Days", "Product & Packaging Designers", ["Design Registration Certificate", "Representation Sheets Prep"], ["7-View Product Drawings/Photos", "Applicant KYC & Udyam"], ["Novelty Search", "Form-1 Filing", "Examination & Approval", "Certificate"], 4),
      makeItem("Provisional Patent", "Fast-track provisional patent specification filing to lock your invention priority date.", "5 - 10 Business Days", "DeepTech, Hardware & R&D Startups", ["Provisional Patent Application Number", "12-Month Priority Protection"], ["Invention Disclosure", "Technical Drawings / Flowcharts", "Applicant KYC"], ["Prior Art Check", "Provisional Drafting", "IPO Portal Filing", "Priority Date Secured"], 5),
      makeItem("Patent Registration", "Complete patent specification drafting, filing, and examination response.", "15 - 30 Business Days", "Inventors & Tech Companies", ["Complete Patent Filing", "Form 1, 2, 3, 5 & 18A (Expedited)"], ["Invention Details & Claims", "Startup India / MSME Certificate"], ["Patentability Search", "Complete Specification Drafting", "IPO Filing & Publication", "Examination Defense"], 0),
      makeItem("Drug License", "State Drug Control retail, wholesale, and manufacturing license for pharma.", "20 - 35 Business Days", "Pharmacies & Medical Distributors", ["Retail / Wholesale Drug License", "Pharmacist & Premises Compliance"], ["Pharmacist Registration & Degree", "Premises Layout & Cold Storage Proof", "Rent Agreement & KYC"], ["State Drug Portal Filing", "Inspector Site Visit", "Approval", "License Issuance"], 1),
      makeItem("PSARA License", "Private Security Agencies Regulation Act (PSARA) license for security firms.", "30 - 60 Business Days", "Private Security Agencies", ["PSARA State License", "Police Verification & Training MOU"], ["MOU with Recognized Training Institute", "Director Police Clearance", "Office & Uniform Details"], ["Training MOU & Docs", "Home Dept Filing", "Police Verification", "PSARA License"], 2),
      makeItem("APEDA Registration", "APEDA RCMC registration for agricultural and processed food exporters.", "5 - 10 Business Days", "Agri & Food Exporters", ["APEDA RCMC Certificate", "Export Subsidy Eligibility"], ["IEC Certificate", "Bank Certificate", "GSTIN & PAN"], ["APEDA Portal Application", "Fee & Document Upload", "RCMC Issuance", "Handover"], 3),
      makeItem("Ayush License", "AYUSH manufacturing, loan, and GMP license for Ayurveda, herbal, and wellness brands.", "25 - 45 Business Days", "Ayurveda & Herbal Brands", ["AYUSH Manufacturing / Loan License", "Formulation & Label Approval"], ["Product Formula & Ingredients", "GMP Premise / Third-Party MOU", "Technical Staff Qualification"], ["State AYUSH Filing", "Technical Scrutiny & Inspection", "License Approval", "Delivery"], 4),
      makeItem("Factory License", "Factory plan approval and manufacturing license under the Factories Act, 1948.", "20 - 40 Business Days", "Manufacturing Units", ["Factory Plan Approval", "Factory Registration License"], ["Building Plan & Machinery Layout", "Pollution NOC & Fire NOC", "Promoter KYC"], ["Plan Approval Filing", "Site Inspection", "Factory License Issuance", "Annual Renewal Setup"], 5),
      makeItem("Liquor License", "State excise advisory and permit filing for bars, restaurants, hotels, and retail.", "30 - 60 Business Days", "Hospitality, Hotels & Lounges", ["State Excise Liquor Permit", "Compliance & Renewal Support"], ["Premises Ownership / Lease", "FSSAI, Fire & Eating House NOCs", "Promoter Solvency & KYC"], ["Excise Feasibility Check", "Application & NOCs Submission", "Excise Inspection", "Permit Issuance"], 0),
      makeItem("FCRA Registration", "Foreign Contribution Regulation Act registration and prior permission for NGOs.", "45 - 90 Business Days", "NGOs, Trusts & Section 8 Companies", ["FCRA Registration / Prior Permission", "SBI Main FCRA Account Setup"], ["3-Year Audited Financials & Activity Report", "Darpan ID & 12A/80G", "SBI FCRA Bank Details"], ["FC-3A/3B Portal Filing", "MHA Scrutiny & Field Inquiry", "FCRA Certificate", "Annual FC-4 Setup"], 1),
      makeItem("BIS Registration", "Bureau of Indian Standards (ISI & CRS) product safety certification.", "15 - 30 Business Days", "Electronics & Manufacturing Brands", ["BIS CRS / ISI Registration", "Lab Testing Coordination"], ["Product Technical Specs", "Factory Audit / Lab Test Report", "Trademark & Brand Letter"], ["BIS Lab Sample Testing", "Portal Application", "Grant of License", "ISI/CRS Marking"], 2),
      makeItem("CE Registration", "European Conformity (CE) marking advisory for products exported to the EEA.", "10 - 20 Business Days", "Exporters to Europe", ["CE Technical File & Declaration", "EN Standard Testing Guidance"], ["Product Specs & Circuit/Design", "ISO / Quality Docs"], ["Directive Identification", "Testing & Technical File", "CE Declaration of Conformity", "Marking"], 3),
      makeItem("FDA Certification", "US FDA facility registration and product compliance for food, cosmetics, and medical exports.", "5 - 10 Business Days", "Exporters to the USA", ["US FDA Facility Registration Number", "US Agent Designation Support"], ["Company & Manufacturing Unit Info", "Product Category & DUNS Number"], ["DUNS & Portal Prep", "FDA Registration Filing", "Registration Number", "Renewal Alerts"], 4),
      makeItem("GMP Certification", "WHO-GMP Good Manufacturing Practice certification for pharma and nutraceuticals.", "15 - 30 Business Days", "Pharma, Cosmetics & Nutraceuticals", ["WHO-GMP Certificate", "Quality & Hygiene Audit"], ["Manufacturing License", "SOPs & Facility Layout", "QC Lab Records"], ["Gap Audit", "Documentation & Inspection", "Certification", "Handover"], 5),
      makeItem("Music License", "PPL, IPRS, and Novex public performance music licensing for cafes, hotels, and events.", "3 - 7 Business Days", "Cafes, Restaurants, Hotels & Events", ["PPL / IPRS / Novex License", "Copyright Infringement Protection"], ["Venue Area & Seating Capacity", "Event / Premise Details", "GSTIN & PAN"], ["License Scope Assessment", "Fee Calculation & Filing", "Certificate Issuance", "Handover"], 0),
      makeItem("NOC Pollution Control Board", "State Pollution Control Board Consent to Establish (CTE) and Consent to Operate (CTO).", "20 - 40 Business Days", "Factories, Clinics, Hotels & Warehouses", ["CTE & CTO Environmental NOC", "Category (Red/Orange/Green) Filing"], ["Site Plan & Process Flow", "Water/Air Emission Details", "Land/Lease Docs"], ["Category Assessment", "OCMMS Portal Filing", "Inspection & Approval", "CTE/CTO Certificate"], 1),
      makeItem("FIEO Registration", "Federation of Indian Export Organisations (FIEO) RCMC membership for exporters.", "3 - 5 Business Days", "Multi-Product Exporters", ["FIEO RCMC Certificate", "Export Promotion & Market Access"], ["IEC Certificate", "GSTIN & PAN", "Turnover / CA Certificate"], ["FIEO Portal Application", "Fee Payment", "RCMC Issuance", "Handover"], 2),
    ],
  },
  {
    categorySlug: "gst",
    categoryTitle: "GST PORTAL & RESOURCES",
    heroTitle: "GST Acts, Portals &",
    heroHighlight: "Compliance Resources",
    heroDescription:
      "Quick access to GST Acts, Rules, Circulars, Notifications, HSN/SAC rate finders, and official GST & E-Way Bill portals.",
    items: [
      makeItem("GST Act and Rules", "Complete CGST, SGST, IGST, and UTGST Acts with updated statutory rules.", "Updated 2026", "CAs, Tax Teams & Businesses", ["Updated CGST/IGST Act Reference", "Section-Wise Commentary & Advisory"], ["Query / Section Reference"], ["Select Act / Section", "Review Statutory Text", "Consult Tax Expert"], 0),
      makeItem("GST Portal", "Guided assistance for official GSTN portal login, challans, returns, and grievance redressal.", "Instant Support", "All GST Taxpayers", ["GSTN Portal Navigation & Filing", "DRC-03 & Ledger Reconciliation"], ["GSTIN & Portal Credentials"], ["Portal Health Check", "Return / Challan Filing", "ARN Confirmation"], 1),
      makeItem("E way bill portal", "End-to-end E-Way Bill portal setup, transporter ID mapping, and bulk JSON generation.", "1 - 2 Business Days", "Logistics, Traders & Manufacturers", ["E-Way Bill Portal Setup", "API & Bulk Generation Guide"], ["GSTIN & E-Way Bill Login"], ["Portal Activation", "Sub-User Setup", "Live Generation"], 2),
      makeItem("Acts", "Consolidated central and state GST Acts, Finance Act amendments, and compensation cess laws.", "Updated 2026", "Legal & Tax Professionals", ["Finance Act Amendments", "CGST / IGST / UTGST Acts"], ["Specific Section / Query"], ["Search Act", "Review Amendments", "Advisory Support"], 3),
      makeItem("Rules", "Updated CGST Rules 2017 covering registration, invoicing, ITC, e-way bill, and refunds.", "Updated 2026", "Compliance & Finance Teams", ["CGST Rules 2017", "Rule 36(4) & 88C Compliance"], ["Rule Reference"], ["Check Applicable Rule", "Verify Compliance", "Implement"], 4),
      makeItem("Circulars", "CBIC GST Circulars clarifying taxability, ITC eligibility, and procedural guidelines.", "Updated 2026", "Tax Practitioners & CFOs", ["CBIC Circular Summaries", "Impact Analysis on Your Industry"], ["Circular Number / Topic"], ["Review Circular", "Assess Business Impact", "Apply Guidance"], 5),
      makeItem("Notifications", "Latest Central Tax, Rate, and IGST Notifications issued by CBIC.", "Updated 2026", "All Registered Businesses", ["Rate & Exemption Notifications", "Due Date Extensions"], ["Notification Number / Date"], ["Check Notification", "Verify Effective Date", "Update Billing"], 0),
      makeItem("Forms", "Downloadable GST REG, GSTR, RFD, DRC, and LUT forms with filing instructions.", "Instant Access", "Taxpayers & Consultants", ["All GST Statutory Forms", "Step-by-Step Filing Guide"], ["Form Code (e.g. RFD-01, REG-01)"], ["Select Form", "Prepare Data", "File on Portal"], 1),
      makeItem("Orders", "Removal of Difficulty Orders and CBIC administrative orders under GST.", "Updated 2026", "Litigation & Advisory Teams", ["CBIC Orders Archive", "Compliance Deadline Orders"], ["Order Reference"], ["Locate Order", "Review Applicability", "Comply"], 2),
      makeItem("Instructions", "CBIC departmental instructions for GST officers, audits, and scrutiny.", "Updated 2026", "Businesses Facing Audits", ["Audit & Scrutiny Instructions", "SOPs for Departmental Officers"], ["Instruction Number"], ["Review SOP", "Prepare Audit Defense", "Respond"], 3),
      makeItem("HSN Code With Rate", "Searchable HSN code directory with applicable CGST, SGST, and IGST rates for goods.", "Instant Lookup", "Manufacturers, Traders & D2C", ["4/6/8-Digit HSN Classification", "Applicable GST Rate Verification"], ["Product Description"], ["Search Product", "Verify HSN & Rate", "Update Invoice"], 4),
      makeItem("SAC Code", "Complete Services Accounting Code (SAC) directory with GST rates for all services.", "Instant Lookup", "IT, SaaS, Agencies & Consultants", ["6-Digit SAC Classification", "GST Rate & RCM Check"], ["Service Description"], ["Search Service", "Verify SAC & Rate", "Update Invoice"], 5),
    ],
  },
];
