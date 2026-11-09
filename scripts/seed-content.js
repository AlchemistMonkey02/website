const fs = require('fs');
const path = require('path');

const contentDir = path.join(__dirname, '..', 'content');
const pagesDir = path.join(contentDir, 'pages');

if (!fs.existsSync(contentDir)) fs.mkdirSync(contentDir, { recursive: true });
if (!fs.existsSync(pagesDir)) fs.mkdirSync(pagesDir, { recursive: true });

// 1. Site Settings
const siteSettings = {
  site_title: "VenturesNodes | Expert Startup Consultation",
  tagline: "A Focused Startup Consultancy",
  logo_text: "Ventures ",
  logo_text_highlight: "Nodes",
  logo_image: "/logo.png",
  favicon_image: "/icon.jpg",
  phone: "+91 70231 49122",
  whatsapp: "+91 70231 49122",
  whatsapp_message: "Hi VenturesNodes, I would like to know more about your services.",
  email: "Contact@venturesnodes.com",
  address: "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan, 302020",
  working_hours: "Monday - Saturday: 9:30 AM - 6:30 PM",
  header_cta_text: "Book Consultation",
  header_cta_link: "/contact",
  footer_description: "We guide and consult Indian startups and MSMEs to build an Atmanirbhar Bharat.",
  footer_copyright: "© 2026 VenturesNodes. All rights reserved.",
  footer_disclaimer: "VenturesNodes is a consultancy service provider specializing in startup consultation. We are not associated or in collaboration with any Government/Non-Government Agency / Institutions / Organisation / Department. For service payments, please ensure all transactions are made directly to our official company account.",
  social_linkedin: "https://linkedin.com/company/venturesnodes",
  social_twitter: "https://twitter.com/venturesnodes",
  social_instagram: "https://instagram.com/venturesnodes",
  social_facebook: "https://facebook.com/venturesnodes",
  social_youtube: "https://youtube.com/@venturesnodes",
  modal_enabled: "1",
  modal_delay_ms: "3000",
  modal_title: "Get Expert Startup Guidance",
  modal_subtitle: "Connect with our senior consultants for government schemes, DPIIT registration, and funding.",
  modal_badge: "Incubation Support 2026",
  modal_cta_text: "Claim Free Consultation",
  modal_footer_text: "Direct official support for Indian founders",
  modal_footer_link: "/about"
};
fs.writeFileSync(path.join(contentDir, 'site_settings.json'), JSON.stringify(siteSettings, null, 2));

// 2. Home Page Content
const homeData = {
  hero: {
    badge: "Strategic IT & Business Advisory",
    title: "A Focused Startup Consultancy",
    description: "Helping Indian founders navigate registrations, grants, incubation, and growth opportunities with expert precision.",
    primaryBtnText: "Explore Our Services",
    primaryBtnLink: "/services",
    secondaryBtnText: "Book Strategic Consultation",
    secondaryBtnLink: "/contact"
  },
  stats: [
    { value: "100+ Cr", label: "Disbursed via Govt Schemes", icon: "bank" },
    { value: "5,000+", label: "Startup India Certificates", icon: "file" },
    { value: "10,000+", label: "Startups Funded", icon: "users" },
    { value: "95%", label: "MSME Success Rate", icon: "shield" }
  ],
  process: [
    { id: "incorporation", title: "Company Setup & Compliance", description: "Launch your business correctly with zero compliance headaches." },
    { id: "grants", title: "Government Grants & Funds", description: "Unlock seed funding and non-dilutive capital for your venture." },
    { id: "strategy", title: "Strategic Consultancy", description: "Expert guidance for pitch decks and scalable business models." },
    { id: "growth", title: "Digital Ecosystem & Scale", description: "Accelerate your market reach with digital transformation." }
  ],
  about: {
    subtitle: "Ecosystem Support",
    title: "The Strongest Support Ecosystem for Startups & MSMEs",
    description: "Providing pan-India guidance. Connect with institutional support, receive expert training, and nurture your startup from idea to scale.",
    centersCount: "Pan-India",
    presenceText: "Reach",
    trustedText: "Empowering MSMEs",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
  },
  reels: [
    { platform: "youtube", videoUrl: "https://www.youtube.com/shorts/3iZk3zJ2N-8" },
    { platform: "youtube", videoUrl: "https://www.youtube.com/shorts/7N_7T3f_Tf8" },
    { platform: "youtube", videoUrl: "https://www.youtube.com/shorts/3iZk3zJ2N-8" }
  ],
  leadMagnet: {
    badge: "Free Founder Resource",
    title: "Get The 2026 Startup Grants & Seed Funding Blueprint",
    description: "Download our exclusive 35-page guide covering all 40+ central and state schemes, eligibility matrices, and pitch deck templates.",
    btnText: "Download Free Blueprint",
    fileUrl: "/contact"
  }
};
fs.writeFileSync(path.join(pagesDir, 'home.json'), JSON.stringify(homeData, null, 2));

// 3. About Page Content
const aboutData = {
  hero: {
    title: "About Us",
    subtitle: "Our mission and story of empowering Indian founders"
  },
  story: {
    title: "Empowering Your Business Journey",
    subtitle: "Our Story",
    description: "VenturesNodes is dedicated to building a robust ecosystem for startups and MSMEs. We simplify complex government schemes, handle your compliances, and prepare you for scaling and securing funds.",
    experienceYears: "10+",
    features: [
      "Expert Consultation",
      "End-to-end Compliance",
      "Government Grants Strategy",
      "Seed Funding Access"
    ],
    mainImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
  },
  benefits: [
    { title: "Tailored Solutions", description: "Custom strategies designed specifically for your industry and stage of growth.", icon: "briefcase" },
    { title: "Nationwide Reach", description: "Access a network of resources and incubation centers across India.", icon: "globe" },
    { title: "Proven Success", description: "Dedicated to driving high success rates for MSMEs.", icon: "shield" }
  ],
  schemesBanner: {
    title: "Ready to Explore Government Funding for Your Startup?",
    description: "Our dedicated consultants will evaluate your eligibility across 20+ schemes within 24 hours.",
    btnText: "Check Eligibility Now",
    btnLink: "/eligibility"
  }
};
fs.writeFileSync(path.join(pagesDir, 'about.json'), JSON.stringify(aboutData, null, 2));

// 4. Contact Page Content
const contactData = {
  hero: {
    title: "Contact Us",
    subtitle: "Get in touch with our expert startup consultants"
  },
  form: {
    title: "Send Us a Message",
    subtitle: "Fill out the form below and our consulting team will get back to you within 24 hours.",
    submitBtnText: "Send Message",
    successMessage: "Thank you! Your message has been sent successfully. Our team will contact you shortly."
  },
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.882194883446!2d75.7686884761405!3d26.84368596309859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db5f2842bb5ab%3A0x6b77259f93ee74f4!2sMansarovar%20Plaza!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
};
fs.writeFileSync(path.join(pagesDir, 'contact.json'), JSON.stringify(contactData, null, 2));

// 5. FAQs Content
const faqsData = [
  {
    category: "Incorporation",
    question: "What types of business structures can I register with VenturesNodes?",
    answer: "We provide end-to-end registration services for Private Limited Companies (Pvt Ltd), Limited Liability Partnerships (LLP), One Person Companies (OPC), Section 8 Companies (NGOs), Partnership Firms, and Sole Proprietorships. Our expert consultants handle all DSC, DIN, name approvals, and SPICe+ Ministry filings."
  },
  {
    category: "Government Schemes",
    question: "How does VenturesNodes help in securing startup government funding like the Seed Fund Scheme?",
    answer: "We assist startups in obtaining DPIIT Recognition, drafting detailed project reports (DPRs), preparing pitch decks, choosing appropriate government schemes (like the Startup India Seed Fund, RKVY RAFTAAR, or Samridh Scheme), and navigating incubator presentation rounds successfully."
  },
  {
    category: "Agri-Tech",
    question: "What is the RKVY RAFTAAR scheme, and is my agribusiness eligible?",
    answer: "RKVY RAFTAAR is a flagship government grant offering up to ₹20 Lakhs to ₹50 Lakhs for agribusinesses, agricultural startups, and allied activities. If your startup introduces innovation, smart farming, food tech, or post-harvest value addition, you are highly eligible! We guide you step-by-step from screening to grant sanction."
  },
  {
    category: "Timeline",
    question: "How long does it typically take to incorporate a Private Limited Company?",
    answer: "The entire incorporation process typically takes between 10 to 15 business days. This timeframe includes obtaining digital signatures (DSC), securing name approval via the MCA, and receiving the official Certificate of Incorporation (COI) along with PAN and TAN."
  },
  {
    category: "Compliance",
    question: "What are ZED and ISO Certifications, and why does my business need them?",
    answer: "ZED (Zero Defect Zero Effect) is an MSME rating certification indicating high manufacturing standards with minimal environmental footprint, unlocking substantial capital subsidies. ISO Certifications (like ISO 9001, 14001) demonstrate global operational quality. Both are crucial for bidding on government tenders and earning customer trust."
  },
  {
    category: "Office Address",
    question: "Do I need a commercial physical office address to register a company in India?",
    answer: "Yes, you must declare a registered office address during incorporation. However, it does not have to be commercial; you can legally use a residential address (like your home) with a recent utility bill and NOC, or set up a virtual office space with our assistance."
  }
];
fs.writeFileSync(path.join(contentDir, 'faqs.json'), JSON.stringify(faqsData, null, 2));

// 6. Pricing Plans
const pricingData = [
  {
    tier_name: "Starter Plan",
    price: "₹4,999",
    period: "One-time",
    description: "Ideal for early-stage founders beginning their compliance and registration journey.",
    is_popular: 0,
    features: [
      { text: "Startup India DPIIT Recognition", included: true },
      { text: "MSME Udyam Registration", included: true },
      { text: "Government Scheme Eligibility Report", included: true },
      { text: "Dedicated Consultant Support", included: true },
      { text: "Pitch Deck & Financial Modeling", included: false },
      { text: "Incubator Presentation Coaching", included: false }
    ],
    button_text: "Get Started",
    button_link: "/contact"
  },
  {
    tier_name: "Growth Accelerator",
    price: "₹14,999",
    period: "One-time",
    description: "Comprehensive grant preparation and seed funding application support.",
    is_popular: 1,
    features: [
      { text: "All Starter Plan Features", included: true },
      { text: "Startup India Seed Fund (SISFS) Application", included: true },
      { text: "Professional 12-Slide Pitch Deck Prep", included: true },
      { text: "3-Year Financial Model & Valuation Sheet", included: true },
      { text: "Incubator Matching & Pitch Rehearsals", included: true },
      { text: "Post-Sanction Compliance Guidance", included: true }
    ],
    button_text: "Accelerate Funding",
    button_link: "/contact"
  },
  {
    tier_name: "Enterprise / Scale",
    price: "₹29,999",
    period: "One-time",
    description: "Full-spectrum institutional funding advisory, RKVY grants, and corporate setup.",
    is_popular: 0,
    features: [
      { text: "Complete Pvt Ltd Company Incorporation", included: true },
      { text: "High-Value Grant Applications (RKVY / Textile / Samridh)", included: true },
      { text: "Comprehensive Detailed Project Report (DPR)", included: true },
      { text: "Direct VC & Angel Network Outreach", included: true },
      { text: "1-on-1 Virtual CFO Advisory", included: true },
      { text: "Priority 24/7 WhatsApp Hotline", included: true }
    ],
    button_text: "Scale Your Venture",
    button_link: "/contact"
  }
];
fs.writeFileSync(path.join(contentDir, 'pricing.json'), JSON.stringify(pricingData, null, 2));

// 7. Blog Posts
const blogData = [
  {
    slug: "secure-startup-india-seed-fund",
    title: "How to Secure the Startup India Seed Fund in 2026",
    excerpt: "A comprehensive guide for Indian founders to navigate the Startup India Seed Fund Scheme (SISFS) and secure up to ₹50 Lakhs.",
    content: "<p>The Startup India Seed Fund Scheme (SISFS) aims to provide financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization.</p><p>Working with a specialized startup consultancy like VenturesNodes significantly increases your chances of securing this non-dilutive grant by structuring your incubator presentation and milestones.</p><h3>Key Eligibility Criteria:</h3><ul><li>Must be a DPIIT-recognized startup incorporated not more than 2 years ago.</li><li>Must have a business idea to develop a product or service with market fit.</li><li>Startup should not have received more than ₹10 Lakhs of monetary support under any other central or state government scheme.</li></ul>",
    cover_image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop",
    published_date: "2026-07-15",
    category: "Government Schemes"
  },
  {
    slug: "msme-udyam-registration-rajasthan",
    title: "Step-by-Step Guide to MSME Udyam Registration in Rajasthan",
    excerpt: "Everything you need to know about registering your MSME in Rajasthan, finding a consultant near Jaipur, and unlocking state subsidies.",
    content: "<p>MSME registration is crucial for businesses in Rajasthan to access various government subsidies, lower interest rates on bank loans, and municipal tax exemptions.</p><p>If you are looking for an MSME registration consultant near Jaipur, VenturesNodes provides end-to-end assistance from Aadhaar verification to Certificate generation.</p>",
    cover_image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1200&auto=format&fit=crop",
    published_date: "2026-07-10",
    category: "MSME Registration"
  },
  {
    slug: "pitch-deck-checklist-indian-startups",
    title: "The Ultimate Pitch Deck Checklist for Indian Startups",
    excerpt: "Learn what Indian angel investors and VCs are looking for in a pitch deck before you start your funding rounds.",
    content: "<p>A strong pitch deck is your key to unlocking seed funding. It must clearly outline your problem statement, solution, market size, business model, and competitive advantage.</p><p>At VenturesNodes, we specialize in crafting investor-ready pitch decks and financial models for Indian startups across tech, manufacturing, and agri-tech.</p>",
    cover_image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop",
    published_date: "2026-07-05",
    category: "Fundraising"
  }
];
fs.writeFileSync(path.join(contentDir, 'blog.json'), JSON.stringify(blogData, null, 2));

// 8. Team Members
const teamData = [
  {
    slug: "kaushal",
    name: "Kaushal",
    role: "CEO & Managing Director",
    bio: "Extensive experience in the Indian startup ecosystem, guiding 500+ startups from ideation to successful seed grant disbursements.",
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
fs.writeFileSync(path.join(contentDir, 'team.json'), JSON.stringify(teamData, null, 2));

console.log('Successfully seeded JSON content in /content directory!');

