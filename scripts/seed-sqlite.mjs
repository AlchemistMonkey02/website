import { Database } from "bun:sqlite";
import fs from "fs";
import path from "path";

const rootDir = process.cwd();
const dataDir = path.join(rootDir, "php_server", "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, "cms.sqlite");
console.log(`[Seed] Initializing SQLite database at: ${dbPath}`);

const db = new Database(dbPath);
db.exec("PRAGMA journal_mode = WAL;");

// 1. Create Tables
db.exec(`
CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    email TEXT DEFAULT '',
    full_name TEXT DEFAULT 'Administrator',
    role TEXT DEFAULT 'super_admin',
    permissions TEXT DEFAULT '["all"]',
    status TEXT DEFAULT 'active',
    last_login DATETIME DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    setting_key TEXT UNIQUE NOT NULL,
    setting_value TEXT DEFAULT '',
    setting_group TEXT DEFAULT 'general'
);

CREATE TABLE IF NOT EXISTS pages_content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    page_slug TEXT UNIQUE NOT NULL,
    page_title TEXT NOT NULL,
    content_json TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    category TEXT DEFAULT 'schemes',
    title TEXT NOT NULL,
    subtitle TEXT DEFAULT '',
    description TEXT DEFAULT '',
    image TEXT DEFAULT '',
    benefits_json TEXT DEFAULT '[]',
    features_json TEXT DEFAULT '[]',
    process TEXT DEFAULT '',
    faqs_json TEXT DEFAULT '[]',
    testimonials_json TEXT DEFAULT '[]',
    cta_title TEXT DEFAULT 'Ready to Elevate Your Startup?',
    cta_desc TEXT DEFAULT 'Speak with our senior funding consultants today.',
    cta_btn_text TEXT DEFAULT 'Book Free Consultation',
    cta_btn_link TEXT DEFAULT '/contact',
    display_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS service_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    subtitle TEXT DEFAULT '',
    description TEXT DEFAULT '',
    icon TEXT DEFAULT 'Layers',
    display_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blog_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    excerpt TEXT DEFAULT '',
    content TEXT DEFAULT '',
    cover_image TEXT DEFAULT '',
    author_name TEXT DEFAULT 'VenturesNodes Team',
    author_role TEXT DEFAULT 'Startup Advisor',
    published_date TEXT DEFAULT '',
    category TEXT DEFAULT 'Government Schemes',
    is_published INTEGER DEFAULT 1,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS team_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    bio TEXT DEFAULT '',
    image TEXT DEFAULT '',
    linkedin_url TEXT DEFAULT '',
    email TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    display_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT DEFAULT 'General',
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pricing_plans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tier_name TEXT NOT NULL,
    price TEXT NOT NULL,
    period TEXT DEFAULT 'Month',
    description TEXT DEFAULT '',
    is_popular INTEGER DEFAULT 0,
    features_json TEXT DEFAULT '[]',
    button_text TEXT DEFAULT 'Get Started',
    button_link TEXT DEFAULT '/contact',
    display_order INTEGER DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source TEXT DEFAULT 'Website',
    first_name TEXT DEFAULT '',
    last_name TEXT DEFAULT '',
    name TEXT DEFAULT '',
    email TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    subject TEXT DEFAULT '',
    message TEXT DEFAULT '',
    company_stage TEXT DEFAULT '',
    goals TEXT DEFAULT '',
    extra_details TEXT DEFAULT '',
    status TEXT DEFAULT 'New',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS media (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL,
    original_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_size INTEGER DEFAULT 0,
    file_type TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url_slug TEXT UNIQUE NOT NULL,
    target_html_file TEXT DEFAULT '',
    meta_title TEXT DEFAULT '',
    meta_description TEXT DEFAULT '',
    keywords TEXT DEFAULT '',
    canonical_url TEXT DEFAULT '',
    og_title TEXT DEFAULT '',
    og_description TEXT DEFAULT '',
    og_image TEXT DEFAULT '',
    robots_meta TEXT DEFAULT 'index, follow',
    custom_head_tags TEXT DEFAULT '',
    focus_keyword TEXT DEFAULT '',
    schema_type TEXT DEFAULT 'WebPage',
    schema_json TEXT DEFAULT '',
    priority TEXT DEFAULT '0.8',
    changefreq TEXT DEFAULT 'weekly',
    is_redirect INTEGER DEFAULT 0,
    redirect_url TEXT DEFAULT ''
);
`);

// 2. Default Super Admin User (admin / admin123)
const adminHash = "admin123";
const checkAdmin = db.query("SELECT id FROM admin_users WHERE username = 'admin'").get();
if (!checkAdmin) {
  const insertUser = db.prepare("INSERT INTO admin_users (username, password_hash, email, full_name, role, permissions, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
  insertUser.run("admin", adminHash, "admin@venturesnodes.com", "Super Administrator", "super_admin", '["all"]', "active");
  console.log("[Seed] Created default super admin user.");
} else {
  const updateUser = db.prepare("UPDATE admin_users SET password_hash = ? WHERE username = 'admin'");
  updateUser.run(adminHash);
  console.log("[Seed] Reset default super admin password to admin123.");
}

// 3. Site Settings
const settingsFile = path.join(rootDir, "content", "site_settings.json");
if (fs.existsSync(settingsFile)) {
  const settings = JSON.parse(fs.readFileSync(settingsFile, "utf8"));
  const insertSetting = db.prepare("INSERT OR REPLACE INTO site_settings (setting_key, setting_value) VALUES (?, ?)");
  for (const [k, v] of Object.entries(settings)) {
    insertSetting.run(k, String(v));
  }
  console.log(`[Seed] Seeded ${Object.keys(settings).length} site settings.`);
}

// 4. Services
const servicesFile = path.join(rootDir, "content", "services.json");
if (fs.existsSync(servicesFile)) {
  const services = JSON.parse(fs.readFileSync(servicesFile, "utf8"));
  const insertService = db.prepare(`
    INSERT OR REPLACE INTO services 
    (slug, category, title, subtitle, description, image, benefits_json, features_json, process, faqs_json, cta_title, cta_desc, cta_btn_text, cta_btn_link, display_order, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  let count = 0;
  for (const s of services) {
    insertService.run(
      s.slug,
      s.category || "schemes",
      s.title,
      s.subtitle || "",
      s.description || "",
      s.image || "/hero-fallback.png",
      JSON.stringify(s.benefits || []),
      JSON.stringify(s.features || []),
      typeof s.process === "string" ? s.process : JSON.stringify(s.process || ""),
      JSON.stringify(s.faqs || []),
      s.cta?.title || "Ready to Elevate Your Startup?",
      s.cta?.desc || "Speak with our senior funding consultants today.",
      s.cta?.buttonText || "Book Free Consultation",
      s.cta?.buttonLink || "/contact",
      count++,
      1
    );
  }
  console.log(`[Seed] Seeded ${services.length} services.`);
}

// 4b. Service Categories
const defaultCategories = [
  { slug: "schemes", name: "Govt. Schemes & Grants", subtitle: "Central & State Subsidies", description: "Central and state government financial schemes, grants, and subsidies.", icon: "Landmark", display_order: 1, is_active: 1 },
  { slug: "it", name: "IT & Digital Services", subtitle: "Web, Mobile & Cloud Platforms", description: "Custom full-stack web platforms, mobile apps, and cloud infrastructure.", icon: "Code", display_order: 2, is_active: 1 },
  { slug: "ai", name: "AI & Automation", subtitle: "Chatbots, RAG & Agents", description: "Custom AI chatbots, workflow automation, and voice calling agents.", icon: "Bot", display_order: 3, is_active: 1 },
  { slug: "marketing", name: "Marketing & Growth", subtitle: "SEO, Ads & B2B Leads", description: "Performance marketing, SEO, B2B lead generation, and brand systems.", icon: "TrendingUp", display_order: 4, is_active: 1 },
  { slug: "legal", name: "Legal & Compliance", subtitle: "Incorporation, DPIIT & IP", description: "Company incorporation, DPIIT registration, GST, and IP protection.", icon: "ShieldCheck", display_order: 5, is_active: 1 }
];

const catJsonFile = path.join(rootDir, "content", "service_categories.json");
let categoriesToSeed = defaultCategories;
if (fs.existsSync(catJsonFile)) {
  try {
    categoriesToSeed = JSON.parse(fs.readFileSync(catJsonFile, "utf8"));
  } catch (e) {}
}

const insertCat = db.prepare(`
  INSERT OR REPLACE INTO service_categories (slug, name, subtitle, description, icon, display_order, is_active)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);
for (const c of categoriesToSeed) {
  insertCat.run(c.slug, c.name, c.subtitle || "", c.description || "", c.icon || "Layers", c.display_order || 0, c.is_active !== undefined ? c.is_active : 1);
}
fs.writeFileSync(catJsonFile, JSON.stringify(categoriesToSeed, null, 2));
console.log(`[Seed] Seeded ${categoriesToSeed.length} service categories.`);

// 5. Blog Posts
const blogFile = path.join(rootDir, "content", "blog.json");
if (fs.existsSync(blogFile)) {
  const blogs = JSON.parse(fs.readFileSync(blogFile, "utf8"));
  const insertBlog = db.prepare(`
    INSERT OR REPLACE INTO blog_posts (slug, title, excerpt, content, cover_image, author_name, author_role, published_date, category, is_published)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const b of blogs) {
    insertBlog.run(b.slug, b.title, b.excerpt || "", b.content || "", b.cover_image || "", b.author_name || "VenturesNodes Team", b.author_role || "Startup Advisor", b.published_date || "2026-10-30", b.category || "Government Schemes", 1);
  }
  console.log(`[Seed] Seeded ${blogs.length} blog posts.`);
}

// 6. Team Members
const teamFile = path.join(rootDir, "content", "team.json");
if (fs.existsSync(teamFile)) {
  const team = JSON.parse(fs.readFileSync(teamFile, "utf8"));
  const insertTeam = db.prepare(`
    INSERT OR REPLACE INTO team_members (slug, name, role, bio, image, linkedin_url, display_order, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  let tIdx = 0;
  for (const t of team) {
    insertTeam.run(t.slug || `member-${tIdx}`, t.name, t.role, t.bio || "", t.image || "", t.linkedin_url || "", tIdx++, 1);
  }
  console.log(`[Seed] Seeded ${team.length} team members.`);
}

// 7. FAQs
const faqsFile = path.join(rootDir, "content", "faqs.json");
if (fs.existsSync(faqsFile)) {
  const faqs = JSON.parse(faqsFile ? fs.readFileSync(faqsFile, "utf8") : "[]");
  const insertFaq = db.prepare("INSERT INTO faqs (category, question, answer, display_order, is_active) VALUES (?, ?, ?, ?, 1)");
  let fIdx = 0;
  for (const f of faqs) {
    insertFaq.run(f.category || "General", f.question, f.answer, fIdx++);
  }
  console.log(`[Seed] Seeded ${faqs.length} FAQs.`);
}

// 8. Pricing Plans
const pricingFile = path.join(rootDir, "content", "pricing.json");
if (fs.existsSync(pricingFile)) {
  const plans = JSON.parse(fs.readFileSync(pricingFile, "utf8"));
  const insertPlan = db.prepare(`
    INSERT OR REPLACE INTO pricing_plans (tier_name, price, period, description, is_popular, features_json, button_text, button_link, display_order, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);
  let pIdx = 0;
  for (const p of plans) {
    insertPlan.run(p.tier_name, p.price, p.period || "Month", p.description || "", p.is_popular ? 1 : 0, JSON.stringify(p.features || []), p.button_text || "Get Started", p.button_link || "/contact", pIdx++);
  }
  console.log(`[Seed] Seeded ${plans.length} pricing plans.`);
}

// 9. Page Contents (Home, About, Contact, etc.)
const pagesDir = path.join(rootDir, "content", "pages");
if (fs.existsSync(pagesDir)) {
  const insertPage = db.prepare("INSERT OR REPLACE INTO pages_content (page_slug, page_title, content_json) VALUES (?, ?, ?)");
  const files = fs.readdirSync(pagesDir).filter(f => f.endsWith(".json"));
  for (const f of files) {
    const slug = f.replace(".json", "");
    const content = fs.readFileSync(path.join(pagesDir, f), "utf8");
    insertPage.run(slug, slug.toUpperCase(), content);
  }
  console.log(`[Seed] Seeded ${files.length} page content records.`);
}

// 10. SEO URLs
const seedSeo = [
  ['/', 'VenturesNodes | Expert Startup Consultation & Government Schemes', 'Expert Indian startup consultancy guiding MSMEs through government schemes, incubation centers, and securing vital seed funding.'],
  ['/about', 'About VenturesNodes | Mission, Vision & Leadership', 'Learn about VenturesNodes, India\'s leading startup consulting firm guiding founders from incubation to national scale.'],
  ['/services', 'Startup Consultation Services | VenturesNodes', 'Explore our comprehensive portfolio of 55+ services covering DPIIT registrations, seed fund schemes, grants, and company incorporation.'],
  ['/pricing', 'Transparent Pricing Plans | VenturesNodes', 'Flexible consulting and corporate advisory packages designed for startups, MSMEs, and growing businesses in India.'],
  ['/team', 'Our Team & Advisory Board | VenturesNodes', 'Meet the veteran startup advisors, legal consultants, and financial strategists at VenturesNodes.'],
  ['/faq', 'Frequently Asked Questions | VenturesNodes', 'Answers to common questions regarding startup funding, DPIIT registration, MSME subsidies, and our consultation process.'],
  ['/contact', 'Contact VenturesNodes | Book a Free Consultation', 'Get in touch with our senior startup consultants in Jaipur, Rajasthan. Available via phone, WhatsApp, and in-person consultations.'],
  ['/location/jaipur', 'Startup Consultation in Jaipur, Rajasthan | VenturesNodes', 'Dedicated startup advisory, DPIIT registration, and funding scheme guidance for Rajasthan founders.'],
  ['/assessment', 'Startup Readiness Assessment | VenturesNodes', 'Free comprehensive evaluation of your startup\'s eligibility for government grants, seed funding, and incubation.'],
  ['/eligibility', 'Scheme Eligibility Checker | VenturesNodes', 'Check your startup\'s eligibility for DPIIT recognition, SISFS, RKVY RAFTAAR, and MSME subsidies in 2 minutes.']
];

const insertSeo = db.prepare("INSERT OR REPLACE INTO pages (url_slug, meta_title, meta_description, canonical_url, og_title, og_description, robots_meta) VALUES (?, ?, ?, ?, ?, ?, 'index, follow')");
for (const s of seedSeo) {
  insertSeo.run(s[0], s[1], s[2], `https://venturesnodes.com${s[0] === '/' ? '' : s[0]}`, s[1], s[2]);
}

// 11. Auto-seed Services & Blogs SEO Entries
const allServices = db.prepare("SELECT slug, title, description, image FROM services").all();
const insertServiceSeo = db.prepare(`
  INSERT OR IGNORE INTO pages (url_slug, target_html_file, focus_keyword, meta_title, meta_description, keywords, canonical_url, og_title, og_description, og_image, robots_meta, schema_type, priority, changefreq)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'index, follow', 'Service', '0.9', 'weekly')
`);
for (const s of allServices) {
  const uSlug = `/services/${s.slug}`;
  const mTitle = `${s.title} | VenturesNodes Scheme Consultancy`.slice(0, 60);
  const mDesc = (s.description || '').replace(/\n/g, ' ').slice(0, 155).trim();
  insertServiceSeo.run(
    uSlug,
    `services/${s.slug}/index.html`,
    s.title.toLowerCase(),
    mTitle,
    mDesc || `Expert consulting and application structuring for ${s.title}.`,
    `${s.title}, startup funding, government scheme, venturesnodes`,
    `https://venturesnodes.com${uSlug}`,
    mTitle,
    mDesc || `Expert consulting and application structuring for ${s.title}.`,
    s.image || 'https://venturesnodes.com/logo.png'
  );
}

const allBlogs = db.prepare("SELECT slug, title, excerpt, cover_image FROM blog_posts").all();
const insertBlogSeo = db.prepare(`
  INSERT OR IGNORE INTO pages (url_slug, target_html_file, focus_keyword, meta_title, meta_description, keywords, canonical_url, og_title, og_description, og_image, robots_meta, schema_type, priority, changefreq)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'index, follow', 'Article', '0.7', 'monthly')
`);
for (const b of allBlogs) {
  const uSlug = `/blog/${b.slug}`;
  const mTitle = `${b.title} | VenturesNodes Guide`.slice(0, 60);
  const mDesc = (b.excerpt || '').replace(/\n/g, ' ').slice(0, 155).trim();
  insertBlogSeo.run(
    uSlug,
    `blog/${b.slug}/index.html`,
    b.slug.replace(/-/g, ' ').slice(0, 30),
    mTitle,
    mDesc || `Read our comprehensive guide on ${b.title}.`,
    `${b.slug}, startup advice, venturesnodes blog`,
    `https://venturesnodes.com${uSlug}`,
    mTitle,
    mDesc || `Read our comprehensive guide on ${b.title}.`,
    b.cover_image || 'https://venturesnodes.com/logo.png'
  );
}

console.log(`[Seed] Seeded core and catalog SEO entries (Total: ${db.prepare("SELECT count(*) as c FROM pages").get().c}).`);

console.log("[Seed] SQLite database seeded successfully!");
db.close();

