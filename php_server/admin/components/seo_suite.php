<?php
/**
 * VenturesNodes - Unified SEO Suite & SERP Optimizer Component
 * Reusable on Pages, Services, and Blog Post Content Editors
 *
 * Expected variables passed from parent view:
 *   $seo_data           - Array of existing SEO data for this URL from `pages` table (or null)
 *   $seo_context        - Array with context:
 *                           'url_slug'            => '/services/seed-fund'
 *                           'default_title'       => 'Seed Fund Scheme | VenturesNodes'
 *                           'default_desc'        => 'Overview of Seed Fund...'
 *                           'default_image'       => 'https://...'
 *                           'default_schema_type' => 'Service' | 'WebPage' | 'Article'
 */

$current_slug = $seo_context['url_slug'] ?? ($seo_data['url_slug'] ?? '/');
if (empty($current_slug) || $current_slug === 'home') $current_slug = '/';
if ($current_slug !== '/' && strpos($current_slug, '/') !== 0) $current_slug = '/' . $current_slug;

$meta_title = $seo_data['meta_title'] ?? ($seo_context['default_title'] ?? '');
$meta_desc = $seo_data['meta_description'] ?? ($seo_context['default_desc'] ?? '');
$focus_kw = $seo_data['focus_keyword'] ?? '';
$keywords = $seo_data['keywords'] ?? '';
$canonical_url = $seo_data['canonical_url'] ?? ('https://venturesnodes.com' . ($current_slug === '/' ? '' : $current_slug));
$og_title = $seo_data['og_title'] ?? '';
$og_desc = $seo_data['og_description'] ?? '';
$og_image = $seo_data['og_image'] ?? ($seo_context['default_image'] ?? '');
$robots_meta = $seo_data['robots_meta'] ?? 'index, follow';
$schema_type = $seo_data['schema_type'] ?? ($seo_context['default_schema_type'] ?? 'WebPage');
$schema_json = $seo_data['schema_json'] ?? '';
$custom_head_tags = $seo_data['custom_head_tags'] ?? '';
$priority = $seo_data['priority'] ?? (($current_slug === '/') ? '1.0' : (strpos($current_slug, '/services/') === 0 ? '0.9' : '0.8'));
$changefreq = $seo_data['changefreq'] ?? 'weekly';
$is_redirect = !empty($seo_data['is_redirect']) ? 1 : 0;
$redirect_url = $seo_data['redirect_url'] ?? '';
?>

<!-- Hidden flag confirming SEO suite is embedded in this form submission -->
<input type="hidden" name="seo_submitted" value="1">
<input type="hidden" name="seo_target_slug" value="<?php echo htmlspecialchars($current_slug); ?>">

<!-- SEO Suite Card -->
<div class="card" id="seo-suite-panel" style="margin-top: 32px; border: 1.5px solid #008EA7; border-radius: 16px; background: #ffffff; box-shadow: 0 10px 30px rgba(0, 142, 167, 0.08); overflow: hidden; transition: all 0.3s ease;">
    <!-- Card Header with Brand Colors & Dynamic SEO Score -->
    <div style="background: linear-gradient(135deg, #0E173C 0%, #082F49 60%, #008EA7 100%); color: #ffffff; padding: 20px 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;">
        <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(255, 255, 255, 0.12); display: flex; align-items: center; justify-content: center; font-size: 22px; backdrop-filter: blur(6px); border: 1px solid rgba(255, 255, 255, 0.2);">
                ⚡
            </div>
            <div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <h3 style="font-size: 18px; font-weight: 800; margin: 0; color: #ffffff; letter-spacing: -0.01em;">
                        SEO Suite & On-Page Meta Engine
                    </h3>
                    <span style="font-size: 11px; font-weight: 700; background: #008EA7; color: #ffffff; padding: 2px 8px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.05em;">
                        Yoast & RankMath Mode
                    </span>
                </div>
                <p style="font-size: 12.5px; color: rgba(255, 255, 255, 0.8); margin: 3px 0 0 0;">
                    Live Google SERP preview, focus keyword density, social graph cards, schema markup &amp; instant dual-save.
                </p>
            </div>
        </div>

        <div style="display: flex; align-items: center; gap: 12px;">
            <!-- Live SEO Health Meter -->
            <div id="seo-score-badge" style="background: rgba(255, 255, 255, 0.15); border: 1px solid rgba(255, 255, 255, 0.25); border-radius: 10px; padding: 6px 14px; text-align: center; backdrop-filter: blur(4px);">
                <div style="font-size: 10px; text-transform: uppercase; font-weight: 700; letter-spacing: 0.05em; color: rgba(255, 255, 255, 0.75);">SEO Score</div>
                <div id="seo-score-val" style="font-size: 17px; font-weight: 900; color: #38BDF8;">85 / 100</div>
            </div>

            <!-- Collapse / Expand Toggle Button -->
            <button type="button" id="seo-toggle-btn" onclick="toggleSeoPanel()" style="background: rgba(255, 255, 255, 0.15); border: 1px solid rgba(255, 255, 255, 0.25); color: #ffffff; border-radius: 8px; padding: 8px 14px; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: background 0.2s;">
                <span id="seo-toggle-icon">▼</span> <span id="seo-toggle-text">Collapse</span>
            </button>
        </div>
    </div>

    <!-- Collapsible Body Container -->
    <div id="seo-panel-body" style="padding: 24px;">

        <!-- Notice Banner -->
        <div style="background: #F0FDFE; border: 1px solid #BAE6FD; border-radius: 10px; padding: 12px 16px; margin-bottom: 22px; display: flex; align-items: center; justify-content: space-between; gap: 12px;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 18px;">💡</span>
                <span style="font-size: 13px; color: #0E173C; font-weight: 600;">
                    <strong>Dual-Save Synchronized:</strong> Changes saved on this page will update both your page content and these SEO metadata tags in the exact same click!
                </span>
            </div>
            <span style="font-size: 11.5px; font-weight: 700; color: #008EA7; background: #ffffff; padding: 4px 10px; border-radius: 6px; border: 1px solid #BAE6FD;">
                Target URL: <?php echo htmlspecialchars($current_slug); ?>
            </span>
        </div>

        <!-- Google SERP Snippet Preview Box -->
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 18px; margin-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="font-size: 11.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: #0E173C;">
                        Google Search Result Snippet Preview
                    </div>
                    <span style="font-size: 10px; background: #e0f2fe; color: #0369a1; padding: 1px 6px; border-radius: 4px; font-weight: 700;">Live SERP</span>
                </div>
                <div style="display: flex; gap: 6px;">
                    <button type="button" id="serp-btn-desktop" onclick="setSerpMode('desktop')" style="font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 6px; border: 1px solid #cbd5e1; background: #ffffff; color: #0284c7; cursor: pointer;">
                        🖥️ Desktop
                    </button>
                    <button type="button" id="serp-btn-mobile" onclick="setSerpMode('mobile')" style="font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 6px; border: 1px solid #cbd5e1; background: transparent; color: #64748b; cursor: pointer;">
                        📱 Mobile
                    </button>
                </div>
            </div>

            <!-- Preview Frame -->
            <div id="serp-container" style="background: #ffffff; border: 1px solid #dadce0; border-radius: 10px; padding: 16px 20px; font-family: arial, sans-serif; max-width: 650px; box-shadow: 0 2px 8px rgba(0,0,0,0.04); transition: max-width 0.3s ease;">
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px;">
                    <div style="width: 26px; height: 26px; border-radius: 50%; background: #008EA7; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; box-shadow: 0 2px 4px rgba(0,142,167,0.3);">
                        V
                    </div>
                    <div>
                        <div style="font-size: 13px; color: #202124; line-height: 1.2; font-weight: 500;">VenturesNodes</div>
                        <div id="serp-url-display" style="font-size: 12px; color: #4d5156; line-height: 1.2; word-break: break-all;">
                            https://venturesnodes.com<?php echo htmlspecialchars($current_slug === '/' ? '' : $current_slug); ?>
                        </div>
                    </div>
                </div>
                <div id="serp-title-display" style="font-size: 19px; color: #1a0dab; line-height: 1.3; font-weight: 400; cursor: pointer; text-decoration: none; margin-bottom: 5px;">
                    <?php echo htmlspecialchars($meta_title ?: 'VenturesNodes | Expert Startup Consultation'); ?>
                </div>
                <div id="serp-desc-display" style="font-size: 13.5px; color: #4d5156; line-height: 1.5;">
                    <?php echo htmlspecialchars($meta_desc ?: 'VenturesNodes empowers startups, founders, and MSMEs across India with government funding, seed grants, and strategic advisory.'); ?>
                </div>
            </div>
        </div>

        <!-- Focus Keyword & Main Meta Fields -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 18px;">
            <div>
                <label class="form-label" style="font-weight: 700; color: #0E173C; display: flex; justify-content: space-between;">
                    <span>🎯 Focus Target Keyword</span>
                    <span style="font-size: 11px; font-weight: 600; color: #64748b;">Primary search phrase</span>
                </label>
                <input type="text" name="seo_focus_keyword" id="seo_focus_kw" class="form-control" value="<?php echo htmlspecialchars($focus_kw); ?>" placeholder="e.g. startup seed fund scheme" style="font-size: 14px; font-weight: 600; border-color: #cbd5e1;">
            </div>
            <div>
                <label class="form-label" style="font-weight: 700; color: #0E173C; display: flex; justify-content: space-between;">
                    <span>🏷️ Secondary Meta Keywords</span>
                    <span style="font-size: 11px; font-weight: 600; color: #64748b;">Comma separated</span>
                </label>
                <input type="text" name="seo_keywords" id="seo_keywords" class="form-control" value="<?php echo htmlspecialchars($keywords); ?>" placeholder="startup grants, sisfs, government schemes" style="font-size: 14px; border-color: #cbd5e1;">
            </div>
        </div>

        <!-- SEO Meta Title with Real-Time Counter & Optimal Indicator -->
        <div style="margin-bottom: 18px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <label class="form-label" style="margin: 0; font-weight: 700; color: #0E173C;">
                    SEO Meta Title *
                </label>
                <span id="seo-title-counter" style="font-size: 12px; font-weight: 800; color: #16a34a;">0 / 60 chars (Optimal: 40-60)</span>
            </div>
            <input type="text" name="seo_meta_title" id="seo_meta_title" class="form-control" value="<?php echo htmlspecialchars($meta_title); ?>" placeholder="Catchy Title with Keyword | VenturesNodes" style="font-size: 14.5px; font-weight: 600; border-color: #cbd5e1;">
            <div style="height: 5px; background: #e2e8f0; border-radius: 3px; margin-top: 5px; overflow: hidden;">
                <div id="seo-title-bar" style="height: 100%; width: 0%; background: #16a34a; transition: all 0.25s;"></div>
            </div>
        </div>

        <!-- SEO Meta Description with Real-Time Counter -->
        <div style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <label class="form-label" style="margin: 0; font-weight: 700; color: #0E173C;">
                    SEO Meta Description *
                </label>
                <span id="seo-desc-counter" style="font-size: 12px; font-weight: 800; color: #16a34a;">0 / 160 chars (Optimal: 120-160)</span>
            </div>
            <textarea name="seo_meta_desc" id="seo_meta_desc" rows="3" class="form-control" placeholder="Compelling 140-160 character snippet summarizing this page for search engine users with primary call to action..." style="font-size: 13.5px; line-height: 1.5; border-color: #cbd5e1;"><?php echo htmlspecialchars($meta_desc); ?></textarea>
            <div style="height: 5px; background: #e2e8f0; border-radius: 3px; margin-top: 5px; overflow: hidden;">
                <div id="seo-desc-bar" style="height: 100%; width: 0%; background: #16a34a; transition: all 0.25s;"></div>
            </div>
        </div>

        <!-- Live On-Page SEO Checklist (RankMath & Yoast Engine) -->
        <div style="background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <div style="font-weight: 800; font-size: 13px; color: #166534; display: flex; align-items: center; gap: 6px;">
                    <span>📋</span> Live On-Page Keyword &amp; Content Analyzer
                </div>
                <div id="seo-checklist-summary" style="font-size: 11.5px; font-weight: 700; color: #166534;">
                    Checking...
                </div>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 12.5px;">
                <div id="chk-title" style="display: flex; align-items: center; gap: 6px; color: #64748b;">⚪ Title optimal length (40-60 chars)</div>
                <div id="chk-desc" style="display: flex; align-items: center; gap: 6px; color: #64748b;">⚪ Description optimal length (120-160 chars)</div>
                <div id="chk-kw-title" style="display: flex; align-items: center; gap: 6px; color: #64748b;">⚪ Focus keyword in meta title</div>
                <div id="chk-kw-desc" style="display: flex; align-items: center; gap: 6px; color: #64748b;">⚪ Focus keyword in meta description</div>
            </div>
        </div>

        <!-- Collapsible Tabs for Advanced Settings: Social / Schema / Technical / Redirect -->
        <div style="border-top: 1px solid #e2e8f0; padding-top: 18px;">
            <div style="display: flex; gap: 8px; margin-bottom: 16px; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px; flex-wrap: wrap;">
                <button type="button" class="seo-subtab-btn active" onclick="switchSeoSubtab(event, 'seo-tab-social')" style="padding: 6px 14px; font-size: 12.5px; font-weight: 700; border-radius: 8px; border: none; background: #008EA7; color: #ffffff; cursor: pointer;">
                    📱 Social Share (OG/Twitter)
                </button>
                <button type="button" class="seo-subtab-btn" onclick="switchSeoSubtab(event, 'seo-tab-technical')" style="padding: 6px 14px; font-size: 12.5px; font-weight: 700; border-radius: 8px; border: none; background: #f1f5f9; color: #475569; cursor: pointer;">
                    ⚙️ Technical &amp; Robots
                </button>
                <button type="button" class="seo-subtab-btn" onclick="switchSeoSubtab(event, 'seo-tab-schema')" style="padding: 6px 14px; font-size: 12.5px; font-weight: 700; border-radius: 8px; border: none; background: #f1f5f9; color: #475569; cursor: pointer;">
                    🧬 Schema.org JSON-LD
                </button>
                <button type="button" class="seo-subtab-btn" onclick="switchSeoSubtab(event, 'seo-tab-redirect')" style="padding: 6px 14px; font-size: 12.5px; font-weight: 700; border-radius: 8px; border: none; background: #f1f5f9; color: #475569; cursor: pointer;">
                    🔀 301 Redirect
                </button>
            </div>

            <!-- Subtab 1: Social Sharing (Open Graph) -->
            <div id="seo-tab-social" class="seo-subtab-content" style="display: block;">
                <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
                        <div>
                            <h4 style="margin: 0; font-size: 14px; font-weight: 800; color: #0E173C;">Social Open Graph &amp; Twitter Card</h4>
                            <p style="margin: 2px 0 0 0; font-size: 12px; color: #64748b;">Controls how this page renders when shared on WhatsApp, LinkedIn, Twitter, and Facebook.</p>
                        </div>
                        <button type="button" onclick="copyMetaToSocial()" style="font-size: 11.5px; font-weight: 700; padding: 5px 12px; border-radius: 6px; border: 1px solid #cbd5e1; background: #ffffff; color: #008EA7; cursor: pointer;">
                            📋 Auto-Fill from Meta
                        </button>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 14px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">OG Title</label>
                            <input type="text" name="seo_og_title" id="seo_og_title" class="form-control" value="<?php echo htmlspecialchars($og_title); ?>" placeholder="Leave blank to use SEO Meta Title">
                        </div>
                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                                <label class="form-label" style="font-size: 12px; font-weight: 700; margin: 0;">OG Featured Image URL</label>
                                <button type="button" class="btn btn-sm btn-outline" onclick="openImagePickerModal('seo_og_image', 'og-preview-thumb')" style="padding: 2px 8px; font-size: 11px;">🖼️ Pick Image</button>
                            </div>
                            <div style="display: flex; gap: 8px; align-items: center;">
                                <input type="text" name="seo_og_image" id="seo_og_image" class="form-control" value="<?php echo htmlspecialchars($og_image); ?>" placeholder="https://venturesnodes.com/logo.png" oninput="document.getElementById('og-preview-thumb').src = this.value; document.getElementById('og-preview-thumb').style.display = this.value ? 'block' : 'none';">
                                <img id="og-preview-thumb" src="<?php echo htmlspecialchars($og_image ?: '/logo.png'); ?>" style="width: 40px; height: 38px; object-fit: cover; border-radius: 6px; border: 1px solid #cbd5e1; display: <?php echo !empty($og_image) ? 'block' : 'none'; ?>;">
                            </div>
                        </div>
                    </div>

                    <div>
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">OG Description</label>
                        <textarea name="seo_og_desc" id="seo_og_desc" rows="2" class="form-control" placeholder="Leave blank to use SEO Meta Description"><?php echo htmlspecialchars($og_desc); ?></textarea>
                    </div>
                </div>
            </div>

            <!-- Subtab 2: Technical & Robots -->
            <div id="seo-tab-technical" class="seo-subtab-content" style="display: none;">
                <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px;">
                    <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 16px; margin-bottom: 16px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Canonical URL</label>
                            <input type="text" name="seo_canonical" id="seo_canonical" class="form-control" value="<?php echo htmlspecialchars($canonical_url); ?>" placeholder="https://venturesnodes.com<?php echo htmlspecialchars($current_slug); ?>">
                            <span style="font-size: 11px; color: #64748b;">Prevents duplicate content penalties by designating the authoritative URL to Google.</span>
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Robots Meta Directives</label>
                            <select name="seo_robots" class="form-control">
                                <option value="index, follow" <?php echo $robots_meta === 'index, follow' ? 'selected' : ''; ?>>index, follow (Standard - Recommended)</option>
                                <option value="noindex, follow" <?php echo $robots_meta === 'noindex, follow' ? 'selected' : ''; ?>>noindex, follow (Hide SERP, Follow Links)</option>
                                <option value="noindex, nofollow" <?php echo $robots_meta === 'noindex, nofollow' ? 'selected' : ''; ?>>noindex, nofollow (Complete Staging/Block)</option>
                            </select>
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">XML Sitemap Priority</label>
                            <select name="seo_priority" class="form-control">
                                <option value="1.0" <?php echo $priority === '1.0' ? 'selected' : ''; ?>>1.0 (Highest - Homepage)</option>
                                <option value="0.9" <?php echo $priority === '0.9' ? 'selected' : ''; ?>>0.9 (Core Services &amp; Lead Magnets)</option>
                                <option value="0.8" <?php echo $priority === '0.8' ? 'selected' : ''; ?>>0.8 (Standard Pages)</option>
                                <option value="0.6" <?php echo $priority === '0.6' ? 'selected' : ''; ?>>0.6 (Articles &amp; Legal)</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Sitemap Change Frequency</label>
                            <select name="seo_changefreq" class="form-control">
                                <option value="daily" <?php echo $changefreq === 'daily' ? 'selected' : ''; ?>>daily (Frequently Updated)</option>
                                <option value="weekly" <?php echo $changefreq === 'weekly' ? 'selected' : ''; ?>>weekly (Standard)</option>
                                <option value="monthly" <?php echo $changefreq === 'monthly' ? 'selected' : ''; ?>>monthly</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Subtab 3: Schema.org JSON-LD -->
            <div id="seo-tab-schema" class="seo-subtab-content" style="display: none;">
                <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 10px;">
                        <div>
                            <label class="form-label" style="font-size: 12.5px; font-weight: 700; margin: 0;">Schema.org Primary Entity Type</label>
                            <select name="seo_schema_type" id="seo_schema_type" class="form-control" style="width: auto; display: inline-block; margin-top: 4px;">
                                <option value="WebPage" <?php echo $schema_type === 'WebPage' ? 'selected' : ''; ?>>WebPage</option>
                                <option value="Service" <?php echo $schema_type === 'Service' ? 'selected' : ''; ?>>Service (Consulting / Schemes)</option>
                                <option value="Article" <?php echo $schema_type === 'Article' ? 'selected' : ''; ?>>Article / BlogPosting</option>
                                <option value="Organization" <?php echo $schema_type === 'Organization' ? 'selected' : ''; ?>>Organization</option>
                                <option value="LocalBusiness" <?php echo $schema_type === 'LocalBusiness' ? 'selected' : ''; ?>>LocalBusiness (Jaipur / Branch)</option>
                                <option value="FAQPage" <?php echo $schema_type === 'FAQPage' ? 'selected' : ''; ?>>FAQPage</option>
                            </select>
                        </div>
                        <button type="button" onclick="autoGenerateSchema()" style="font-size: 12px; font-weight: 700; padding: 6px 14px; border-radius: 8px; border: 1px solid #008EA7; background: #008EA7; color: #ffffff; cursor: pointer; display: flex; align-items: center; gap: 6px;">
                            🪄 Auto-Generate Schema JSON-LD
                        </button>
                    </div>

                    <div style="margin-bottom: 14px;">
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Structured JSON-LD Code Block</label>
                        <textarea name="seo_schema_json" id="seo_schema_json" rows="4" class="form-control" style="font-family: monospace; font-size: 12px;" placeholder='{"@context": "https://schema.org", "@type": "Service", "name": "Startup Seed Fund", "provider": {"@type": "Organization", "name": "VenturesNodes"}}'><?php echo htmlspecialchars($schema_json); ?></textarea>
                    </div>

                    <div>
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Custom &lt;head&gt; Injections / Extra Meta Tags</label>
                        <textarea name="seo_custom_head_tags" rows="2" class="form-control" style="font-family: monospace; font-size: 12px;" placeholder="<meta name='custom-tag' content='value'>"><?php echo htmlspecialchars($custom_head_tags); ?></textarea>
                    </div>
                </div>
            </div>

            <!-- Subtab 4: 301 Permanent Redirect -->
            <div id="seo-tab-redirect" class="seo-subtab-content" style="display: none;">
                <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 12px; padding: 18px;">
                    <label style="display: flex; align-items: center; gap: 10px; font-weight: 800; cursor: pointer; color: #92400e; font-size: 14px; margin-bottom: 10px;">
                        <input type="checkbox" name="seo_is_redirect" id="seo_is_redirect" value="1" <?php echo $is_redirect ? 'checked' : ''; ?> onchange="document.getElementById('seo_redirect_container').style.display = this.checked ? 'block' : 'none';" style="accent-color: #d97706; transform: scale(1.3);">
                        Enable 301 Permanent Redirect for this URL
                    </label>
                    <p style="font-size: 12px; color: #b45309; margin: 0 0 12px 28px;">
                        When checked, all visitors and search engine bots requesting this URL will be immediately forwarded with a 301 HTTP status code to the destination below.
                    </p>
                    <div id="seo_redirect_container" style="display: <?php echo $is_redirect ? 'block' : 'none'; ?>; margin-left: 28px;">
                        <label class="form-label" style="font-size: 12px; font-weight: 700; color: #92400e;">Destination Redirect Target URL</label>
                        <input type="text" name="seo_redirect_url" class="form-control" value="<?php echo htmlspecialchars($redirect_url); ?>" placeholder="https://venturesnodes.com/services or /new-slug">
                    </div>
                </div>
            </div>
        </div>

    </div>
</div>

<script>
// Real-time SEO Suite Engine (RankMath & Yoast Logic)
(function() {
    const titleInput = document.getElementById('seo_meta_title');
    const descInput = document.getElementById('seo_meta_desc');
    const kwInput = document.getElementById('seo_focus_kw');

    const serpContainer = document.getElementById('serp-container');
    const serpTitle = document.getElementById('serp-title-display');
    const serpDesc = document.getElementById('serp-desc-display');
    const serpUrl = document.getElementById('serp-url-display');

    const titleCounter = document.getElementById('seo-title-counter');
    const titleBar = document.getElementById('seo-title-bar');
    const descCounter = document.getElementById('seo-desc-counter');
    const descBar = document.getElementById('seo-desc-bar');

    const chkTitle = document.getElementById('chk-title');
    const chkDesc = document.getElementById('chk-desc');
    const chkKwTitle = document.getElementById('chk-kw-title');
    const chkKwDesc = document.getElementById('chk-kw-desc');

    const scoreVal = document.getElementById('seo-score-val');
    const checklistSummary = document.getElementById('seo-checklist-summary');

    function updateSeoAnalyzer() {
        if (!titleInput || !descInput) return;

        const title = titleInput.value.trim() || 'VenturesNodes | Expert Startup Consultation';
        const desc = descInput.value.trim() || 'VenturesNodes empowers startups and MSMEs across India with government funding, seed grants, and strategic advisory.';
        const kw = kwInput ? kwInput.value.trim().toLowerCase() : '';

        // Live SERP updates
        serpTitle.innerText = title;
        serpDesc.innerText = desc;

        let score = 50;
        let checksPassed = 0;
        let totalChecks = 4;

        // 1. Title Analysis (40 - 60 chars optimal)
        const tLen = titleInput.value.length;
        titleCounter.innerText = tLen + ' / 60 chars (Optimal: 40-60)';
        const tPercent = Math.min(100, (tLen / 60) * 100);
        titleBar.style.width = tPercent + '%';

        if (tLen >= 40 && tLen <= 60) {
            titleBar.style.background = '#16a34a';
            titleCounter.style.color = '#16a34a';
            chkTitle.innerHTML = '🟢 Optimal Title Length (' + tLen + ' chars)';
            chkTitle.style.color = '#166534';
            score += 15;
            checksPassed++;
        } else if (tLen > 60) {
            titleBar.style.background = '#dc2626';
            titleCounter.style.color = '#dc2626';
            chkTitle.innerHTML = '🔴 Title is too long (' + tLen + ' chars - will be truncated by Google)';
            chkTitle.style.color = '#991b1b';
            score -= 10;
        } else if (tLen > 0) {
            titleBar.style.background = '#d97706';
            titleCounter.style.color = '#d97706';
            chkTitle.innerHTML = '🟡 Title is too short (' + tLen + ' chars, add more context)';
            chkTitle.style.color = '#854d0e';
        } else {
            titleBar.style.background = '#e2e8f0';
            chkTitle.innerHTML = '⚪ Missing Meta Title';
            chkTitle.style.color = '#64748b';
            score -= 20;
        }

        // 2. Description Analysis (120 - 160 chars optimal)
        const dLen = descInput.value.length;
        descCounter.innerText = dLen + ' / 160 chars (Optimal: 120-160)';
        const dPercent = Math.min(100, (dLen / 160) * 100);
        descBar.style.width = dPercent + '%';

        if (dLen >= 120 && dLen <= 160) {
            descBar.style.background = '#16a34a';
            descCounter.style.color = '#16a34a';
            chkDesc.innerHTML = '🟢 Optimal Description Length (' + dLen + ' chars)';
            chkDesc.style.color = '#166534';
            score += 15;
            checksPassed++;
        } else if (dLen > 160) {
            descBar.style.background = '#dc2626';
            descCounter.style.color = '#dc2626';
            chkDesc.innerHTML = '🔴 Description is too long (' + dLen + ' chars - exceeds Google limit)';
            chkDesc.style.color = '#991b1b';
            score -= 10;
        } else if (dLen > 0) {
            descBar.style.background = '#d97706';
            descCounter.style.color = '#d97706';
            chkDesc.innerHTML = '🟡 Description is short (' + dLen + ' chars, ideal 120-160)';
            chkDesc.style.color = '#854d0e';
        } else {
            descBar.style.background = '#e2e8f0';
            chkDesc.innerHTML = '⚪ Missing Meta Description';
            chkDesc.style.color = '#64748b';
            score -= 20;
        }

        // 3 & 4. Focus Keyword Tests
        if (kw.length > 0) {
            if (title.toLowerCase().includes(kw)) {
                chkKwTitle.innerHTML = '🟢 Focus keyword present in title';
                chkKwTitle.style.color = '#166534';
                score += 10;
                checksPassed++;
            } else {
                chkKwTitle.innerHTML = '🔴 Focus keyword missing from title';
                chkKwTitle.style.color = '#991b1b';
            }

            if (desc.toLowerCase().includes(kw)) {
                chkKwDesc.innerHTML = '🟢 Focus keyword present in description';
                chkKwDesc.style.color = '#166534';
                score += 10;
                checksPassed++;
            } else {
                chkKwDesc.innerHTML = '🔴 Focus keyword missing from description';
                chkKwDesc.style.color = '#991b1b';
            }
        } else {
            chkKwTitle.innerHTML = '⚪ Enter focus keyword to test title';
            chkKwTitle.style.color = '#64748b';
            chkKwDesc.innerHTML = '⚪ Enter focus keyword to test description';
            chkKwDesc.style.color = '#64748b';
        }

        // Final score calculation bounded between 0 and 100
        score = Math.max(10, Math.min(100, score));
        scoreVal.innerText = score + ' / 100';
        if (score >= 80) {
            scoreVal.style.color = '#38BDF8';
            checklistSummary.innerText = 'Excellent (' + checksPassed + '/' + totalChecks + ' criteria met)';
        } else if (score >= 50) {
            scoreVal.style.color = '#FCD34D';
            checklistSummary.innerText = 'Fair (' + checksPassed + '/' + totalChecks + ' criteria met)';
        } else {
            scoreVal.style.color = '#F87171';
            checklistSummary.innerText = 'Needs Work (' + checksPassed + '/' + totalChecks + ' criteria met)';
        }
    }

    if (titleInput) titleInput.addEventListener('input', updateSeoAnalyzer);
    if (descInput) descInput.addEventListener('input', updateSeoAnalyzer);
    if (kwInput) kwInput.addEventListener('input', updateSeoAnalyzer);

    // Initial run
    updateSeoAnalyzer();
})();

// Subtab switcher
window.switchSeoSubtab = function(e, tabId) {
    const tabs = document.querySelectorAll('.seo-subtab-content');
    tabs.forEach(t => t.style.display = 'none');
    
    const btns = document.querySelectorAll('.seo-subtab-btn');
    btns.forEach(b => {
        b.style.background = '#f1f5f9';
        b.style.color = '#475569';
    });

    const targetTab = document.getElementById(tabId);
    if (targetTab) targetTab.style.display = 'block';

    if (e && e.currentTarget) {
        e.currentTarget.style.background = '#008EA7';
        e.currentTarget.style.color = '#ffffff';
    }
};

// Panel Collapse / Expand
window.toggleSeoPanel = function() {
    const body = document.getElementById('seo-panel-body');
    const icon = document.getElementById('seo-toggle-icon');
    const text = document.getElementById('seo-toggle-text');
    if (body.style.display === 'none') {
        body.style.display = 'block';
        icon.innerText = '▼';
        text.innerText = 'Collapse';
    } else {
        body.style.display = 'none';
        icon.innerText = '▲';
        text.innerText = 'Expand';
    }
};

// SERP Mode Toggle (Desktop vs Mobile)
window.setSerpMode = function(mode) {
    const frame = document.getElementById('serp-container');
    const btnD = document.getElementById('serp-btn-desktop');
    const btnM = document.getElementById('serp-btn-mobile');
    if (mode === 'mobile') {
        frame.style.maxWidth = '375px';
        btnM.style.background = '#ffffff';
        btnM.style.color = '#0284c7';
        btnD.style.background = 'transparent';
        btnD.style.color = '#64748b';
    } else {
        frame.style.maxWidth = '650px';
        btnD.style.background = '#ffffff';
        btnD.style.color = '#0284c7';
        btnM.style.background = 'transparent';
        btnM.style.color = '#64748b';
    }
};

// Copy Meta to Social
window.copyMetaToSocial = function() {
    const mTitle = document.getElementById('seo_meta_title');
    const mDesc = document.getElementById('seo_meta_desc');
    const ogTitle = document.getElementById('seo_og_title');
    const ogDesc = document.getElementById('seo_og_desc');
    if (mTitle && ogTitle) ogTitle.value = mTitle.value;
    if (mDesc && ogDesc) ogDesc.value = mDesc.value;
};

// Auto-generate Schema JSON-LD
window.autoGenerateSchema = function() {
    const typeSelect = document.getElementById('seo_schema_type');
    const schemaType = typeSelect ? typeSelect.value : 'WebPage';
    const title = (document.getElementById('seo_meta_title')?.value || 'VenturesNodes').replace(/"/g, '\\"');
    const desc = (document.getElementById('seo_meta_desc')?.value || '').replace(/"/g, '\\"');
    const canonical = document.getElementById('seo_canonical')?.value || window.location.origin;

    let jsonObj = {
        "@context": "https://schema.org",
        "@type": schemaType,
        "name": title,
        "description": desc,
        "url": canonical
    };

    if (schemaType === 'Service') {
        jsonObj.provider = {
            "@type": "Organization",
            "name": "VenturesNodes Business Solution",
            "url": "https://venturesnodes.com"
        };
        jsonObj.areaServed = "IN";
    } else if (schemaType === 'Article') {
        jsonObj.publisher = {
            "@type": "Organization",
            "name": "VenturesNodes",
            "logo": {
                "@type": "ImageObject",
                "url": "https://venturesnodes.com/logo.png"
            }
        };
    } else if (schemaType === 'LocalBusiness') {
        jsonObj.address = {
            "@type": "PostalAddress",
            "addressLocality": "Jaipur",
            "addressRegion": "Rajasthan",
            "addressCountry": "IN"
        };
    }

    const jsonText = JSON.stringify(jsonObj, null, 2);
    const textarea = document.getElementById('seo_schema_json');
    if (textarea) textarea.value = jsonText;
};
</script>

