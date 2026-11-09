<?php
/**
 * VenturesNodes CMS - Dynamic Router, SEO Engine & Server-Side Hydrator
 * Ensures 100% Google Indexability, Real-time CMS Content, Dynamic Images & Schema Markup
 */

// Global HTTP Response Headers for High SEO Ranking
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
header('Content-Type: text/html; charset=UTF-8');

$request_uri = $_SERVER['REQUEST_URI'];
$path = parse_url($request_uri, PHP_URL_PATH);
if ($path !== '/' && rtrim($path, '/') !== '') {
    $path = rtrim($path, '/');
}

// 1. Direct Pass-Through for Admin, API, Uploads, and Static Media
if (strpos($path, '/admin') === 0 || 
    strpos($path, '/seo-admin') === 0 || 
    strpos($path, '/api') === 0 || 
    strpos($path, '/uploads') === 0) {
    return false;
}

require_once __DIR__ . '/db.php';
$db = get_db_connection();

// 2. Real-Time Dynamic XML Sitemap & Robots.txt
if ($path === '/sitemap.xml') {
    header('Content-Type: application/xml; charset=utf-8');
    echo generate_live_sitemap_xml($db);
    exit;
}

if ($path === '/robots.txt') {
    header('Content-Type: text/plain; charset=utf-8');
    echo get_live_robots_txt($db);
    exit;
}

// 3. Lookup Custom SEO & 301 Redirects Table
$seo_data = null;
try {
    $stmt = $db->prepare("SELECT * FROM pages WHERE url_slug = ?");
    $stmt->execute([$path]);
    $seo_data = $stmt->fetch();
} catch (Exception $e) {}

// Handle 301 Permanent Redirects
if ($seo_data && $seo_data['is_redirect'] == 1 && !empty($seo_data['redirect_url'])) {
    header("Location: " . $seo_data['redirect_url'], true, 301);
    exit;
}

// 4. Resolve Target Pre-Rendered HTML File
$target_html = $path;
if ($seo_data && !empty($seo_data['target_html_file'])) {
    $target_html = $seo_data['target_html_file'];
}

$html_file = __DIR__ . $target_html;
if (is_dir($html_file)) {
    $html_file .= '/index.html';
} elseif (!str_ends_with($html_file, '.html')) {
    $html_file .= '.html';
}

// Dynamic Template Fallback for CMS-created blogs and services
if (!file_exists($html_file)) {
    $trimmed_check = trim($path, '/');
    if (strpos($trimmed_check, 'blog/') === 0) {
        $blg_slug_check = substr($trimmed_check, 5);
        $check_stmt = $db->prepare("SELECT * FROM blog_posts WHERE slug = ? AND is_published = 1");
        $check_stmt->execute([$blg_slug_check]);
        if ($check_stmt->fetch()) {
            $templates = glob(__DIR__ . '/blog/*/index.html');
            if (!empty($templates)) {
                $html_file = $templates[0];
            }
        }
    } elseif (strpos($trimmed_check, 'services/') === 0) {
        $srv_slug_check = substr($trimmed_check, 9);
        $check_stmt = $db->prepare("SELECT * FROM services WHERE slug = ? AND is_active = 1");
        $check_stmt->execute([$srv_slug_check]);
        if ($check_stmt->fetch()) {
            $templates = glob(__DIR__ . '/services/*/index.html');
            if (!empty($templates)) {
                $html_file = $templates[0];
            }
        }
    } else {
        $custom_slug_check = str_replace('/', '-', $trimmed_check);
        $check_page = $db->prepare("SELECT * FROM pages_content WHERE page_slug = ?");
        $check_page->execute([$custom_slug_check]);
        if ($check_page->fetch()) {
            if (file_exists(__DIR__ . '/about/index.html')) {
                $html_file = __DIR__ . '/about/index.html';
            } elseif (file_exists(__DIR__ . '/contact/index.html')) {
                $html_file = __DIR__ . '/contact/index.html';
            }
        }
    }
}

if (!file_exists($html_file)) {
    $html_file = __DIR__ . '/404.html';
    if (!file_exists($html_file)) {
        http_response_code(404);
        echo "<!DOCTYPE html><html><head><title>404 Not Found</title></head><body><h1>404 Not Found</h1><p>The requested page could not be found.</p></body></html>";
        exit;
    }
    http_response_code(404);
}

$html = file_get_contents($html_file);

// 5. Fetch Global Site Settings
$settings = get_all_site_settings($db);
$site_domain = rtrim($settings['site_canonical_url'] ?? 'https://venturesnodes.com', '/');
$canonical_url = $site_domain . ($path === '/' ? '' : $path);

// 6. Determine Page Context & Content
$page_slug = 'home';
$is_service = false;
$is_blog = false;
$service_data = null;
$blog_data = null;

if ($path === '/' || $path === '') {
    $page_slug = 'home';
} else {
    $trimmed = trim($path, '/');
    if (strpos($trimmed, 'services/') === 0) {
        $is_service = true;
        $srv_slug = substr($trimmed, 9);
        $page_slug = 'service-' . $srv_slug;

        $stmt = $db->prepare("SELECT * FROM services WHERE slug = ? AND is_active = 1");
        $stmt->execute([$srv_slug]);
        $service_data = $stmt->fetch();
        if ($service_data) {
            $service_data['benefits'] = json_decode($service_data['benefits_json'] ?? '[]', true) ?: [];
            $service_data['features'] = json_decode($service_data['features_json'] ?? '[]', true) ?: [];
            $service_data['faqs'] = json_decode($service_data['faqs_json'] ?? '[]', true) ?: [];
            $service_data['documents'] = json_decode($service_data['documents_json'] ?? '[]', true) ?: [];
            $service_data['process_steps'] = json_decode($service_data['process_json'] ?? '[]', true) ?: [];
            $service_data['custom_blocks'] = json_decode($service_data['custom_blocks_json'] ?? '[]', true) ?: [];
        }
    } elseif (strpos($trimmed, 'blog/') === 0) {
        $is_blog = true;
        $blg_slug = substr($trimmed, 5);
        $page_slug = 'blog-' . $blg_slug;

        $stmt = $db->prepare("SELECT * FROM blog_posts WHERE slug = ? AND is_published = 1");
        $stmt->execute([$blg_slug]);
        $blog_data = $stmt->fetch();
    } else {
        $page_slug = str_replace('/', '-', $trimmed);
    }
}

$page_content = get_page_content($db, $page_slug);
if (!$page_content && $page_slug === 'home') {
    $page_content = get_page_content($db, 'home');
}

// 7. Server-Side Dynamic Content & Image Replacements
// A. Global Logo & Favicon
if (!empty($settings['logo_image']) && $settings['logo_image'] !== '/logo.png') {
    $html = str_replace('src="/logo.png"', 'src="' . htmlspecialchars($settings['logo_image']) . '"', $html);
}
if (!empty($settings['favicon_image']) && $settings['favicon_image'] !== '/icon.jpg') {
    $html = preg_replace('/href="\/icon\.jpg"/i', 'href="' . htmlspecialchars($settings['favicon_image']) . '"', $html);
}

// B. Global Phone & WhatsApp
if (!empty($settings['phone'])) {
    $new_phone = htmlspecialchars($settings['phone']);
    $raw_phone = preg_replace('/[^0-9+]/', '', $new_phone);
    $html = preg_replace('/href="tel:[^"]*"/', 'href="tel:' . $raw_phone . '"', $html);
    $html = str_replace('+91 70231 49122', $new_phone, $html);
}

if (!empty($settings['whatsapp'])) {
    $wa_phone = preg_replace('/[^0-9]/', '', $settings['whatsapp']);
    $default_wa_msg = urlencode($settings['whatsapp_message'] ?? 'Hi VenturesNodes, I would like to consult with you.');
    $html = preg_replace('/href="https:\/\/wa\.me\/[0-9]+(\?[^"]*)?"/', 'href="https://wa.me/' . $wa_phone . '?text=' . $default_wa_msg . '"', $html);
}

// C. Global Email & Address
if (!empty($settings['email'])) {
    $new_email = htmlspecialchars($settings['email']);
    $html = preg_replace('/href="mailto:[^"]*"/', 'href="mailto:' . $new_email . '"', $html);
    $html = str_replace('Contact@venturesnodes.com', $new_email, $html);
}

if (!empty($settings['address'])) {
    $default_address = "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan, 302020";
    $html = str_replace($default_address, htmlspecialchars($settings['address']), $html);
}

// D. Dynamic Service Detail Replacements (Heading, Subtitle, Description, Hero Image, Pricing, Documents)
if ($is_service && $service_data) {
    // Dynamic Service Title
    if (!empty($service_data['title'])) {
        $html = preg_replace('/<h1[^>]*>.*?<\/h1>/is', '<h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight leading-[1.15] mb-5" data-cms-field="service_title">' . htmlspecialchars($service_data['title']) . '</h1>', $html, 1);
        $html = preg_replace('/(<span[^>]*data-cms-field="service_breadcrumb"[^>]*>).*?(<\/span>)/is', '$1' . htmlspecialchars($service_data['title']) . '$2', $html, 1);
    }
    // Dynamic Subtitle / Badge
    if (!empty($service_data['subtitle'])) {
        $html = preg_replace('/<span[^>]*data-cms-field="service_subtitle"[^>]*>.*?<\/span>/is', '<span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/20 text-[#38BDF8] border border-primary/30 shadow-sm" data-cms-field="service_subtitle">' . htmlspecialchars($service_data['subtitle']) . '</span>', $html, 1);
    }
    // Dynamic Pricing / Funding value in Specifications Matrix
    $effective_pricing = !empty($service_data['pricing']) ? $service_data['pricing'] : (!empty($service_data['subtitle']) ? $service_data['subtitle'] : 'Up to ₹50 Lakhs');
    $html = preg_replace('/(<span[^>]*data-cms-field="service_pricing"[^>]*>).*?(<\/span>)/is', '$1' . htmlspecialchars($effective_pricing) . '$2', $html, 1);
    
    // Dynamic Service Hero Image
    if (!empty($service_data['image'])) {
        $html = preg_replace('/<div[^>]*class="[^"]*aspect-\[16\/9\][^"]*"[^>]*>\s*<img[^>]*>/is', '<div class="relative aspect-[16/9] w-full"><img src="' . htmlspecialchars($service_data['image']) . '" alt="' . htmlspecialchars($service_data['title']) . '" class="w-full h-full object-cover">', $html, 1);
    }
    // Dynamic Service Description
    if (!empty($service_data['description'])) {
        $html = preg_replace('/<p class="whitespace-pre-line"[^>]*>.*?<\/p>/is', '<p class="whitespace-pre-line" data-cms-field="service_description">' . htmlspecialchars($service_data['description']) . '</p>', $html, 1);
        $lead_text = htmlspecialchars(mb_substr($service_data['description'], 0, 220) . (mb_strlen($service_data['description']) > 220 ? '...' : ''));
        $html = preg_replace('/(<p[^>]*data-cms-field="service_lead"[^>]*>).*?(<\/p>)/is', '$1' . $lead_text . '$2', $html, 1);
    }
}

// E. Dynamic Blog Article Replacements (Headline, Cover Image, Content, Category, Date)
if ($is_blog && $blog_data) {
    if (!empty($blog_data['title'])) {
        $html = preg_replace('/<h1[^>]*>.*?<\/h1>/is', '<h1 class="text-3xl md:text-5xl font-bold font-heading text-white tracking-tight">' . htmlspecialchars($blog_data['title']) . '</h1>', $html, 1);
    }
    if (!empty($blog_data['cover_image'])) {
        $html = preg_replace('/<img[^>]*class="[^"]*object-cover[^"]*"[^>]*>/is', '<img src="' . htmlspecialchars($blog_data['cover_image']) . '" alt="' . htmlspecialchars($blog_data['title']) . '" class="w-full h-full object-cover">', $html, 1);
    }
    if (!empty($blog_data['content'])) {
        $html = preg_replace('/<div[^>]*class="[^"]*prose[^"]*"[^>]*>.*?<\/div>/is', '<div class="prose prose-lg max-w-none text-muted-foreground leading-relaxed">' . $blog_data['content'] . '</div>', $html, 1);
    }
    if (!empty($blog_data['category'])) {
        $html = preg_replace('/<span[^>]*class="[^"]*text-primary font-semibold[^"]*"[^>]*>.*?<\/span>/is', '<span class="text-primary font-semibold">' . htmlspecialchars($blog_data['category']) . '</span>', $html, 1);
    }
    if (!empty($blog_data['published_date'])) {
        $html = preg_replace('/Published on [^<]*/is', 'Published on ' . htmlspecialchars($blog_data['published_date']), $html, 1);
    }
}

// F. Dynamic Homepage Replacements
if ($page_slug === 'home' && !empty($page_content)) {
    if (!empty($page_content['hero'])) {
        $hero = $page_content['hero'];
        if (!empty($hero['badge'])) {
            $html = preg_replace('/<span[^>]*class="[^"]*tracking-\[0\.18em\] uppercase text-xs md:text-sm[^"]*"[^>]*>.*?<\/span>/is', '<span class="text-sky-400 font-heading font-bold tracking-[0.18em] uppercase text-xs md:text-sm">' . htmlspecialchars($hero['badge']) . '</span>', $html, 1);
        }
        if (!empty($hero['description'])) {
            $html = preg_replace('/(<div[^>]*class="[^"]*text-slate-300 text-lg md:text-xl max-w-xl leading-relaxed[^"]*"[^>]*><p>).*?(<\/p><\/div>)/is', '$1' . htmlspecialchars($hero['description']) . '$2', $html, 1);
        }
    }
    if (!empty($page_content['leadMagnet'])) {
        $lm = $page_content['leadMagnet'];
        if (!empty($lm['title'])) {
            $html = preg_replace('/<h2[^>]*class="[^"]*text-\[32px\] md:text-\[42px\] lg:text-\[52px\][^"]*"[^>]*>.*?<\/h2>/is', '<h2 class="text-[32px] md:text-[42px] lg:text-[52px] font-bold font-heading leading-[1.12] mb-6 text-white tracking-tight">' . htmlspecialchars($lm['title']) . '</h2>', $html, 1);
        }
    }
}

// G. Dynamic Services Catalog Replacements
if ($path === '/services' || $path === '/services/') {
    $srv_content = get_page_content($db, 'services');
    if ($srv_content) {
        if (!empty($srv_content['hero']['title'])) {
            $html = preg_replace('/(<h1[^>]*data-cms-field="services_hero_title"[^>]*>).*?(<\/h1>)/is', '$1' . htmlspecialchars($srv_content['hero']['title']) . '$2', $html, 1);
        }
        if (!empty($srv_content['hero']['badge'])) {
            $html = preg_replace('/(<span[^>]*data-cms-field="services_hero_badge"[^>]*>).*?(<\/span>)/is', '$1' . htmlspecialchars($srv_content['hero']['badge']) . '$2', $html, 1);
        }
        if (!empty($srv_content['hero']['description'])) {
            $html = preg_replace('/(<p[^>]*data-cms-field="services_hero_desc"[^>]*>).*?(<\/p>)/is', '$1' . htmlspecialchars($srv_content['hero']['description']) . '$2', $html, 1);
        }
    }
}

// H. Universal Modular Custom Blocks Injection
$blocks_to_render = [];
if (!empty($page_content['custom_blocks']) && is_array($page_content['custom_blocks'])) {
    $blocks_to_render = $page_content['custom_blocks'];
} elseif ($is_service && !empty($service_data['custom_blocks']) && is_array($service_data['custom_blocks'])) {
    $blocks_to_render = $service_data['custom_blocks'];
}

if (!empty($blocks_to_render)) {
    $rendered_blocks = render_custom_blocks_html($blocks_to_render);
    if (!empty($rendered_blocks)) {
        if (strpos($html, 'id="ventures-custom-blocks"') !== false) {
            $html = preg_replace('/<div[^>]*id=["\']ventures-custom-blocks["\'][^>]*>.*?<\/div>/is', '<div id="ventures-custom-blocks" class="w-full flex flex-col gap-12 md:gap-16 py-8 md:py-14">' . $rendered_blocks . '</div>', $html, 1);
        } else {
            $html = str_ireplace('</main>', '<div id="ventures-custom-blocks" class="w-full flex flex-col gap-12 md:gap-16 py-8 md:py-14">' . $rendered_blocks . '</div></main>', $html);
        }
    }
}

// 8. Generate Automated & Custom Meta Tags (Yoast / Rank Math Grade)
$meta_title = '';
$meta_desc = '';
$og_img = $site_domain . '/logo.png';
$keywords = 'startup funding, msme registration, startup grants, seed fund scheme, business incubation, Jaipur consultancy';
$robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

// Check DB SEO table first
if ($seo_data) {
    if (!empty($seo_data['meta_title'])) $meta_title = $seo_data['meta_title'];
    if (!empty($seo_data['meta_description'])) $meta_desc = $seo_data['meta_description'];
    if (!empty($seo_data['keywords'])) $keywords = $seo_data['keywords'];
    if (!empty($seo_data['og_image'])) $og_img = $seo_data['og_image'];
    if (!empty($seo_data['robots_meta'])) $robots = $seo_data['robots_meta'];
    if (!empty($seo_data['canonical_url'])) $canonical_url = $seo_data['canonical_url'];
}

// Dynamic fallbacks if not manually customized
if (empty($meta_title)) {
    if ($is_service && $service_data) {
        $meta_title = $service_data['title'] . ' | ' . ($service_data['subtitle'] ? $service_data['subtitle'] . ' | ' : '') . 'VenturesNodes';
        $meta_desc = !empty($service_data['description']) ? substr(strip_tags($service_data['description']), 0, 160) : 'Apply for ' . $service_data['title'] . ' with VenturesNodes. End-to-end consultancy and advisory support.';
        if (!empty($service_data['image'])) $og_img = $service_data['image'];
    } elseif ($is_blog && $blog_data) {
        $meta_title = $blog_data['title'] . ' | VenturesNodes Blog';
        $meta_desc = !empty($blog_data['excerpt']) ? $blog_data['excerpt'] : substr(strip_tags($blog_data['content']), 0, 160);
        if (!empty($blog_data['cover_image'])) $og_img = $blog_data['cover_image'];
    } else {
        $meta_title = $settings['site_title'] ?? 'VenturesNodes | Expert Startup Consultation';
        $meta_desc = $settings['footer_description'] ?? 'VenturesNodes guides and consults Indian startups and MSMEs from incubation to grants and venture capital.';
    }
}

// 9. Structured Data (Schema.org JSON-LD Rich Results)
$schemas = [];

// Organization & WebSite Schema
$schemas[] = [
    "@context" => "https://schema.org",
    "@type" => "Organization",
    "name" => "VenturesNodes",
    "url" => $site_domain,
    "logo" => $site_domain . ($settings['logo_image'] ?? '/logo.png'),
    "contactPoint" => [
        "@type" => "ContactPoint",
        "telephone" => $settings['phone'] ?? "+91 70231 49122",
        "contactType" => "customer support",
        "areaServed" => "IN",
        "availableLanguage" => ["en", "Hindi"]
    ],
    "address" => [
        "@type" => "PostalAddress",
        "streetAddress" => "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar",
        "addressLocality" => "Jaipur",
        "addressRegion" => "Rajasthan",
        "postalCode" => "302020",
        "addressCountry" => "IN"
    ],
    "sameAs" => array_filter([
        $settings['social_linkedin'] ?? null,
        $settings['social_twitter'] ?? null,
        $settings['social_instagram'] ?? null,
        $settings['social_facebook'] ?? null,
        $settings['social_youtube'] ?? null
    ])
];

// Breadcrumbs Schema for Google Search
if ($path !== '/' && $path !== '') {
    $segments = explode('/', trim($path, '/'));
    $itemListElement = [
        [
            "@type" => "ListItem",
            "position" => 1,
            "name" => "Home",
            "item" => $site_domain . "/"
        ]
    ];
    $accum = '';
    $pos = 2;
    foreach ($segments as $idx => $seg) {
        $accum .= '/' . $seg;
        $name = ucwords(str_replace('-', ' ', $seg));
        if ($is_service && $idx === 1 && $service_data) $name = $service_data['title'];
        if ($is_blog && $idx === 1 && $blog_data) $name = $blog_data['title'];
        $itemListElement[] = [
            "@type" => "ListItem",
            "position" => $pos++,
            "name" => $name,
            "item" => $site_domain . $accum
        ];
    }
    $schemas[] = [
        "@context" => "https://schema.org",
        "@type" => "BreadcrumbList",
        "itemListElement" => $itemListElement
    ];
}

// Service Schema
if ($is_service && $service_data) {
    $schemas[] = [
        "@context" => "https://schema.org",
        "@type" => "Service",
        "name" => $service_data['title'],
        "description" => $service_data['description'],
        "provider" => [
            "@type" => "Organization",
            "name" => "VenturesNodes",
            "url" => $site_domain
        ],
        "areaServed" => "IN",
        "hasOfferCatalog" => [
            "@type" => "OfferCatalog",
            "name" => "Startup Consultation Services"
        ]
    ];

    // FAQPage Schema for Services with FAQs (Unlocks Google FAQ Accordion Snippet!)
    if (!empty($service_data['faqs']) && is_array($service_data['faqs'])) {
        $faqEntities = [];
        foreach ($service_data['faqs'] as $faq) {
            if (!empty($faq['question']) && !empty($faq['answer'])) {
                $faqEntities[] = [
                    "@type" => "Question",
                    "name" => $faq['question'],
                    "acceptedAnswer" => [
                        "@type" => "Answer",
                        "text" => strip_tags($faq['answer'])
                    ]
                ];
            }
        }
        if (!empty($faqEntities)) {
            $schemas[] = [
                "@context" => "https://schema.org",
                "@type" => "FAQPage",
                "mainEntity" => $faqEntities
            ];
        }
    }
}

// BlogPosting Schema
if ($is_blog && $blog_data) {
    $schemas[] = [
        "@context" => "https://schema.org",
        "@type" => "BlogPosting",
        "headline" => $blog_data['title'],
        "description" => $blog_data['excerpt'] ?: substr(strip_tags($blog_data['content']), 0, 160),
        "image" => $blog_data['cover_image'] ? (strpos($blog_data['cover_image'], 'http') === 0 ? $blog_data['cover_image'] : $site_domain . $blog_data['cover_image']) : $og_img,
        "author" => [
            "@type" => "Person",
            "name" => $blog_data['author_name'] ?: "VenturesNodes Team"
        ],
        "publisher" => [
            "@type" => "Organization",
            "name" => "VenturesNodes",
            "logo" => [
                "@type" => "ImageObject",
                "url" => $site_domain . '/logo.png'
            ]
        ],
        "datePublished" => !empty($blog_data['published_date']) ? date('c', strtotime($blog_data['published_date'])) : date('c'),
        "dateModified" => !empty($blog_data['updated_at']) ? date('c', strtotime($blog_data['updated_at'])) : date('c'),
        "mainEntityOfPage" => [
            "@type" => "WebPage",
            "@id" => $canonical_url
        ]
    ];
}

// 10. Inject SEO Meta & Schemas into <head>
$head_tags = "";

// Title
if (preg_match('/<title>.*?<\/title>/i', $html)) {
    $html = preg_replace('/<title>.*?<\/title>/i', '<title>' . htmlspecialchars($meta_title) . '</title>', $html);
} else {
    $head_tags .= "<title>" . htmlspecialchars($meta_title) . "</title>\n";
}

// Canonical
$html = preg_replace('/<link\s+rel=["\']canonical["\'].*?\/?>/i', '', $html);
$head_tags .= '<link rel="canonical" href="' . htmlspecialchars($canonical_url) . '">' . "\n";

// Meta Tags
$html = preg_replace('/<meta\s+name=["\'](description|keywords|robots)["\'].*?\/?>/i', '', $html);
$head_tags .= '<meta name="description" content="' . htmlspecialchars($meta_desc) . '">' . "\n";
$head_tags .= '<meta name="keywords" content="' . htmlspecialchars($keywords) . '">' . "\n";
$head_tags .= '<meta name="robots" content="' . htmlspecialchars($robots) . '">' . "\n";

// Open Graph Tags
$html = preg_replace('/<meta\s+property=["\']og:[^"\']*["\'].*?\/?>/i', '', $html);
$head_tags .= '<meta property="og:title" content="' . htmlspecialchars($meta_title) . '">' . "\n";
$head_tags .= '<meta property="og:description" content="' . htmlspecialchars($meta_desc) . '">' . "\n";
$head_tags .= '<meta property="og:url" content="' . htmlspecialchars($canonical_url) . '">' . "\n";
$head_tags .= '<meta property="og:image" content="' . htmlspecialchars($og_img) . '">' . "\n";
$head_tags .= '<meta property="og:site_name" content="VenturesNodes">' . "\n";
$head_tags .= '<meta property="og:type" content="' . ($is_blog ? 'article' : 'website') . '">' . "\n";
$head_tags .= '<meta property="og:locale" content="en_IN">' . "\n";

// Twitter Card Tags
$html = preg_replace('/<meta\s+name=["\']twitter:[^"\']*["\'].*?\/?>/i', '', $html);
$head_tags .= '<meta name="twitter:card" content="summary_large_image">' . "\n";
$head_tags .= '<meta name="twitter:title" content="' . htmlspecialchars($meta_title) . '">' . "\n";
$head_tags .= '<meta name="twitter:description" content="' . htmlspecialchars($meta_desc) . '">' . "\n";
$head_tags .= '<meta name="twitter:image" content="' . htmlspecialchars($og_img) . '">' . "\n";

// Inject Schemas
foreach ($schemas as $s) {
    $head_tags .= '<script type="application/ld+json">' . json_encode($s, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>' . "\n";
}

// Custom Head Tags / Scripts from SEO entry
if ($seo_data && !empty($seo_data['custom_head_tags'])) {
    $head_tags .= $seo_data['custom_head_tags'] . "\n";
}

// 11. Google Search Console, Tag Manager & Analytics Dynamic Injections
$tracking_enabled = ($settings['tracking_enabled'] ?? '1') !== '0';

if ($tracking_enabled) {
    // A. Google Search Console Verification Tag
    if (!empty($settings['google_search_console_code'])) {
        $gsc = trim($settings['google_search_console_code']);
        if (stripos($gsc, '<meta') !== false) {
            $head_tags .= $gsc . "\n";
        } else {
            $head_tags .= '<meta name="google-site-verification" content="' . htmlspecialchars($gsc) . '">' . "\n";
        }
    }

    // B. Bing Webmaster Tools Verification Tag
    if (!empty($settings['bing_verification_code'])) {
        $bing = trim($settings['bing_verification_code']);
        if (stripos($bing, '<meta') !== false) {
            $head_tags .= $bing . "\n";
        } else {
            $head_tags .= '<meta name="msvalidate.01" content="' . htmlspecialchars($bing) . '">' . "\n";
        }
    }

    // C. Google Tag Manager (GTM) Head Snippet
    if (!empty($settings['gtm_container_id'])) {
        $gtm_id = htmlspecialchars(trim($settings['gtm_container_id']));
        $head_tags .= "<!-- Google Tag Manager -->\n" .
                      "<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':\n" .
                      "new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],\n" .
                      "j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=\n" .
                      "'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);\n" .
                      "})(window,document,'script','dataLayer','{$gtm_id}');</script>\n" .
                      "<!-- End Google Tag Manager -->\n";
    }

    // D. Google Analytics 4 (gtag.js)
    if (!empty($settings['google_analytics_id'])) {
        $ga_id = htmlspecialchars(trim($settings['google_analytics_id']));
        $head_tags .= "<!-- Google tag (gtag.js) -->\n" .
                      "<script async src=\"https://www.googletagmanager.com/gtag/js?id={$ga_id}\"></script>\n" .
                      "<script>\n" .
                      "  window.dataLayer = window.dataLayer || [];\n" .
                      "  function gtag(){dataLayer.push(arguments);}\n" .
                      "  gtag('js', new Date());\n" .
                      "  gtag('config', '{$ga_id}');\n" .
                      "</script>\n";
    }

    // E. Google Ads Conversion Tracking
    if (!empty($settings['google_ads_id'])) {
        $gads_id = htmlspecialchars(trim($settings['google_ads_id']));
        $head_tags .= "<!-- Google Ads -->\n" .
                      "<script>\n" .
                      "  gtag('config', '{$gads_id}');\n" .
                      "</script>\n";
    }

    // F. Custom Head Scripts (Injected verbatim from CMS)
    if (!empty($settings['custom_head_scripts'])) {
        $head_tags .= $settings['custom_head_scripts'] . "\n";
    }
}

// Preconnect to Fonts for Speed
$head_tags .= '<link rel="preconnect" href="https://fonts.googleapis.com">' . "\n";
$head_tags .= '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' . "\n";

$html = str_ireplace('</head>', $head_tags . '</head>', $html);

// 12. GTM Noscript Injection (Immediately inside <body>)
if ($tracking_enabled && !empty($settings['gtm_container_id'])) {
    $gtm_id = htmlspecialchars(trim($settings['gtm_container_id']));
    $gtm_noscript = "<!-- Google Tag Manager (noscript) -->\n" .
                    "<noscript><iframe src=\"https://www.googletagmanager.com/ns.html?id={$gtm_id}\"\n" .
                    "height=\"0\" width=\"0\" style=\"display:none;visibility:hidden\"></iframe></noscript>\n" .
                    "<!-- End Google Tag Manager (noscript) -->\n";
    
    if (preg_match('/<body[^>]*>/i', $html)) {
        $html = preg_replace('/(<body[^>]*>)/i', '$1' . "\n" . $gtm_noscript, $html, 1);
    }
}

// 13. Client Hydration Payload (window.__VENTURES_CMS__) & Body Scripts
$cms_bundle = [
    'pageSlug' => $page_slug,
    'settings' => $settings,
    'pageContent' => $page_content
];
if ($service_data) $cms_bundle['serviceData'] = $service_data;
if ($blog_data) $cms_bundle['blogData'] = $blog_data;

$body_tags = '<script id="__VENTURES_CMS_DATA__">window.__VENTURES_CMS__ = ' . json_encode($cms_bundle, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) . ';</script>' . "\n";

$body_tags .= <<<'HYDRATOR'
<script id="__VENTURES_CMS_HYDRATOR__">
(function() {
  function syncCmsElements() {
    var cms = window.__VENTURES_CMS__;
    if (!cms) return;

    // 1. Service Detail Live Hydration
    if (cms.serviceData) {
      var s = cms.serviceData;
      var elTitle = document.querySelector('[data-cms-field="service_title"]');
      if (elTitle && s.title) elTitle.textContent = s.title;

      var elBread = document.querySelector('[data-cms-field="service_breadcrumb"]');
      if (elBread && s.title) elBread.textContent = s.title;

      var elBadge = document.querySelector('[data-cms-field="service_subtitle"]');
      if (elBadge && s.subtitle) {
        var svg = elBadge.querySelector('svg');
        elBadge.textContent = '';
        if (svg) elBadge.appendChild(svg);
        elBadge.appendChild(document.createTextNode(' ' + s.subtitle));
      }

      var elPrice = document.querySelector('[data-cms-field="service_pricing"]');
      if (elPrice && (s.pricing || s.subtitle)) elPrice.textContent = s.pricing || s.subtitle;

      var elDesc = document.querySelector('[data-cms-field="service_description"]');
      if (elDesc && s.description) elDesc.textContent = s.description;

      var elLead = document.querySelector('[data-cms-field="service_lead"]');
      if (elLead && s.description) {
        elLead.textContent = s.description.length > 220 ? s.description.substring(0, 220) + '...' : s.description;
      }

      var heroPdf = document.getElementById('hero-pdf-download-btn');
      if (heroPdf && s.brochure_pdf_url) {
        heroPdf.href = s.brochure_pdf_url;
      }

      var pdfSection = document.getElementById('service-pdf-brochure-section');
      if (pdfSection && s.brochure_pdf_url) {
        pdfSection.classList.remove('hidden');
        var pdfLink = document.getElementById('service-pdf-brochure-link') || pdfSection.querySelector('a');
        if (pdfLink) pdfLink.href = s.brochure_pdf_url;
        var pdfH3 = document.getElementById('service-pdf-brochure-heading') || pdfSection.querySelector('h3');
        if (pdfH3 && s.brochure_pdf_name) pdfH3.textContent = s.brochure_pdf_name;
      }

      var sidePdfLink = document.getElementById('sidebar-pdf-brochure-link');
      if (sidePdfLink && s.brochure_pdf_url) {
        sidePdfLink.href = s.brochure_pdf_url;
        var sidePdfH4 = document.getElementById('sidebar-pdf-brochure-heading');
        if (sidePdfH4 && s.brochure_pdf_name) sidePdfH4.textContent = s.brochure_pdf_name;
      }
    }

    // 2. Services Catalog Live Hydration
    if (cms.pageSlug === 'services' && cms.pageContent && cms.pageContent.hero) {
      var elSrvBadge = document.querySelector('[data-cms-field="services_hero_badge"]');
      if (elSrvBadge && cms.pageContent.hero.badge) {
        var svg2 = elSrvBadge.querySelector('svg');
        elSrvBadge.textContent = '';
        if (svg2) elSrvBadge.appendChild(svg2);
        elSrvBadge.appendChild(document.createTextNode(' ' + cms.pageContent.hero.badge));
      }
      var elSrvTitle = document.querySelector('[data-cms-field="services_hero_title"]');
      if (elSrvTitle && cms.pageContent.hero.title) elSrvTitle.textContent = cms.pageContent.hero.title;

      var elSrvDesc = document.querySelector('[data-cms-field="services_hero_desc"]');
      if (elSrvDesc && cms.pageContent.hero.description) elSrvDesc.textContent = cms.pageContent.hero.description;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncCmsElements);
  } else {
    syncCmsElements();
  }
  window.addEventListener('load', function() {
    setTimeout(syncCmsElements, 100);
    setTimeout(syncCmsElements, 500);
  });
})();
</script>
HYDRATOR;
$body_tags .= "\n";

if ($tracking_enabled && !empty($settings['custom_body_scripts'])) {
    $body_tags .= $settings['custom_body_scripts'] . "\n";
}

if (stripos($html, '</body>') !== false) {
    $html = str_ireplace('</body>', $body_tags . '</body>', $html);
} else {
    $html .= $body_tags;
}

echo $html;
?>
