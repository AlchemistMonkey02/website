<?php
$page_title = "Google Search Console & Tag Manager";
require_once __DIR__ . '/header.php';
require_permission(['seo', 'settings']);

// Handle Form Submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $keys = [
        'google_search_console_code',
        'gtm_container_id',
        'google_analytics_id',
        'google_ads_id',
        'bing_verification_code',
        'custom_head_scripts',
        'custom_body_scripts',
        'tracking_enabled'
    ];

    $stmt = $db->prepare("INSERT OR REPLACE INTO site_settings (setting_key, setting_value) VALUES (?, ?)");
    foreach ($keys as $k) {
        $val = trim($_POST[$k] ?? '');
        if ($k === 'tracking_enabled') {
            $val = isset($_POST['tracking_enabled']) ? '1' : '0';
        }
        $stmt->execute([$k, $val]);
    }

    // Auto-sync to JSON cache
    sync_all_to_json($db);

    set_flash_message('success', 'Tracking and Google integration settings updated successfully! All tags are now active on your live site.');
    header("Location: tracking.php");
    exit;
}

$s = get_all_site_settings($db);
$gsc_val = $s['google_search_console_code'] ?? '';
$gtm_val = $s['gtm_container_id'] ?? '';
$ga4_val = $s['google_analytics_id'] ?? '';
$gads_val = $s['google_ads_id'] ?? '';
$bing_val = $s['bing_verification_code'] ?? '';
$head_val = $s['custom_head_scripts'] ?? '';
$body_val = $s['custom_body_scripts'] ?? '';
$tracking_enabled = ($s['tracking_enabled'] ?? '1') !== '0';
?>

<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; background:#ffffff; border:1px solid var(--border-color); padding:16px 20px; border-radius:12px; flex-wrap:wrap; gap:12px;">
    <div>
        <h2 style="font-size:18px; font-weight:800; color:var(--secondary); margin:0 0 4px 0;">
            Google Search Console, Tag Manager & Analytics Tracking
        </h2>
        <p style="color:var(--text-muted); font-size:13px; margin:0;">
            Paste tracking codes from Google or any third-party provider to connect your site dynamically without touching any code.
        </p>
    </div>
    <div style="display:flex; gap:10px;">
        <a href="seo.php" class="btn btn-outline" style="font-size:13px;">&larr; Back to SEO Suite</a>
        <a href="../" target="_blank" class="btn btn-outline" style="font-size:13px;">View Live Site &rarr;</a>
    </div>
</div>

<form method="POST">
    <div class="form-grid-2" style="display:grid; grid-template-columns: 1.25fr 1fr; gap:24px; align-items:start;">
        <!-- Left: Setup Fields -->
        <div>
            <!-- Master Toggle -->
            <div class="card" style="margin-bottom:20px; padding:18px 24px; display:flex; align-items:center; justify-content:space-between; background:#f0fdf4; border-color:#bbf7d0;">
                <div>
                    <div style="font-weight:700; font-size:15px; color:#166534;">Tracking Scripts Status</div>
                    <div style="font-size:12.5px; color:#15803d;">When active, all configured tags below are injected on every page.</div>
                </div>
                <label style="position:relative; display:inline-block; width:50px; height:28px; cursor:pointer;">
                    <input type="checkbox" name="tracking_enabled" value="1" <?php echo $tracking_enabled ? 'checked' : ''; ?> style="opacity:0; width:0; height:0;" id="tracking-toggle">
                    <span style="position:absolute; cursor:pointer; top:0; left:0; right:0; bottom:0; background-color:<?php echo $tracking_enabled ? '#16a34a' : '#cbd5e1'; ?>; transition:.3s; border-radius:34px;" id="toggle-slider">
                        <span style="position:absolute; content:''; height:20px; width:20px; left:<?php echo $tracking_enabled ? '26px' : '4px'; ?>; bottom:4px; background-color:white; transition:.3s; border-radius:50%;" id="toggle-circle"></span>
                    </span>
                </label>
            </div>

            <!-- 1. Google Search Console Verification -->
            <div class="card" style="margin-bottom:20px;">
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">
                    <div style="width:36px; height:36px; border-radius:8px; background:#e0f2fe; color:#0284c7; display:flex; align-items:center; justify-content:center; font-size:18px; font-weight:bold;">G</div>
                    <div>
                        <div style="font-weight:700; font-size:15px; color:var(--secondary);">Google Search Console Verification</div>
                        <div style="font-size:12px; color:var(--text-muted);">Verify domain ownership to monitor impressions, clicks & indexing</div>
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">Search Console HTML Verification Tag or Token</label>
                    <input type="text" name="google_search_console_code" class="form-control" value="<?php echo htmlspecialchars($gsc_val); ?>" placeholder='e.g. <meta name="google-site-verification" content="abc123xyz" /> OR just "abc123xyz"'>
                    <small style="color:var(--text-muted); font-size:11.5px; display:block; margin-top:6px; line-height:1.4;">
                        In Google Search Console, choose <strong>Settings &rarr; Ownership verification &rarr; HTML tag</strong>. Paste the tag or the content code here.
                    </small>
                </div>
            </div>

            <!-- 2. Google Tag Manager (GTM) -->
            <div class="card" style="margin-bottom:20px;">
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">
                    <div style="width:36px; height:36px; border-radius:8px; background:#fef3c7; color:#d97706; display:flex; align-items:center; justify-content:center; font-size:18px; font-weight:bold;">🏷️</div>
                    <div>
                        <div style="font-weight:700; font-size:15px; color:var(--secondary);">Google Tag Manager (GTM) Container</div>
                        <div style="font-size:12px; color:var(--text-muted);">Manages Google Analytics, Google Ads, Meta Pixel & conversion tags</div>
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">GTM Container ID</label>
                    <input type="text" name="gtm_container_id" class="form-control" value="<?php echo htmlspecialchars($gtm_val); ?>" placeholder="e.g. GTM-XXXXXXX">
                    <small style="color:var(--text-muted); font-size:11.5px; display:block; margin-top:6px; line-height:1.4;">
                        Enter your Container ID (starts with <strong>GTM-</strong>). The CMS will automatically inject both the required <strong>&lt;head&gt;</strong> script and the <strong>&lt;body&gt;</strong> noscript iframe!
                    </small>
                </div>
            </div>

            <!-- 3. Google Analytics 4 (GA4) -->
            <div class="card" style="margin-bottom:20px;">
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">
                    <div style="width:36px; height:36px; border-radius:8px; background:#fce7f3; color:#db2777; display:flex; align-items:center; justify-content:center; font-size:18px; font-weight:bold;">📈</div>
                    <div>
                        <div style="font-weight:700; font-size:15px; color:var(--secondary);">Google Analytics 4 (GA4)</div>
                        <div style="font-size:12px; color:var(--text-muted);">Direct gtag.js tracking if not using Google Tag Manager</div>
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">GA4 Measurement ID</label>
                    <input type="text" name="google_analytics_id" class="form-control" value="<?php echo htmlspecialchars($ga4_val); ?>" placeholder="e.g. G-XXXXXXXXXX">
                    <small style="color:var(--text-muted); font-size:11.5px; display:block; margin-top:6px; line-height:1.4;">
                        Enter your Measurement ID from Google Analytics (starts with <strong>G-</strong>).
                    </small>
                </div>

                <div class="form-group" style="margin-top:14px;">
                    <label class="form-label">Google Ads Conversion ID (Optional)</label>
                    <input type="text" name="google_ads_id" class="form-control" value="<?php echo htmlspecialchars($gads_val); ?>" placeholder="e.g. AW-XXXXXXXXX">
                </div>
            </div>

            <!-- 4. Bing Webmaster Tools Verification -->
            <div class="card" style="margin-bottom:20px;">
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">
                    <div style="width:36px; height:36px; border-radius:8px; background:#ede9fe; color:#7c3aed; display:flex; align-items:center; justify-content:center; font-size:18px; font-weight:bold;">B</div>
                    <div>
                        <div style="font-weight:700; font-size:15px; color:var(--secondary);">Bing Webmaster Tools Verification</div>
                        <div style="font-size:12px; color:var(--text-muted);">Index your pages on Bing, Yahoo & DuckDuckGo</div>
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">Bing Authentication Code</label>
                    <input type="text" name="bing_verification_code" class="form-control" value="<?php echo htmlspecialchars($bing_val); ?>" placeholder="e.g. 1A2B3C4D5E6F...">
                </div>
            </div>

            <!-- 5. Custom Head Scripts -->
            <div class="card" style="margin-bottom:20px;">
                <div style="font-weight:700; font-size:15px; color:var(--secondary); margin-bottom:4px;">
                    Custom &lt;head&gt; Scripts & Tags
                </div>
                <div style="font-size:12px; color:var(--text-muted); margin-bottom:14px;">
                    Paste any custom code given by Google, Meta Pixel, Hotjar, Clarity, or verification tags. Injected right before &lt;/head&gt;.
                </div>

                <div class="form-group">
                    <textarea name="custom_head_scripts" rows="6" class="form-control" style="font-family:monospace; font-size:13px; line-height:1.5; background:#09101f; color:#38bdf8; padding:14px;" placeholder="<!-- Paste custom tracking script from Google, Facebook, etc. here -->"><?php echo htmlspecialchars($head_val); ?></textarea>
                </div>
            </div>

            <!-- 6. Custom Body Scripts -->
            <div class="card" style="margin-bottom:24px;">
                <div style="font-weight:700; font-size:15px; color:var(--secondary); margin-bottom:4px;">
                    Custom &lt;body&gt; Scripts (Live Chat, WhatsApp, etc.)
                </div>
                <div style="font-size:12px; color:var(--text-muted); margin-bottom:14px;">
                    Injected before &lt;/body&gt; on every page. Best for chat widgets, feedback tools, or body tracking pixels.
                </div>

                <div class="form-group">
                    <textarea name="custom_body_scripts" rows="5" class="form-control" style="font-family:monospace; font-size:13px; line-height:1.5; background:#09101f; color:#a5b4fc; padding:14px;" placeholder="<!-- Paste live chat widget or footer scripts here -->"><?php echo htmlspecialchars($body_val); ?></textarea>
                </div>
            </div>

            <button type="submit" class="btn btn-primary" style="padding:14px 36px; font-size:15px; font-weight:700; width:100%;">
                💾 Save Tracking & Google Codes
            </button>
        </div>

        <!-- Right: Real-Time Preview & Quick Helper -->
        <div>
            <!-- Live Preview Card -->
            <div class="card" style="padding:0; overflow:hidden; position:sticky; top:90px;">
                <div style="padding:16px 20px; background:#f8fafc; border-bottom:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
                    <div style="font-weight:700; font-size:14px; color:var(--secondary);">
                        Live Head Injections Preview
                    </div>
                    <span style="font-size:11px; background:#e0f2fe; color:#0369a1; padding:2px 6px; border-radius:4px; font-weight:700;">Real-Time</span>
                </div>

                <div style="padding:16px; background:#09101f; color:#e2e8f0; font-family:monospace; font-size:11.5px; line-height:1.6; max-height:480px; overflow-y:auto; white-space:pre-wrap;">
&lt;!-- ======================================================== --&gt;
&lt;!-- AUTO-INJECTED IN ALL PAGES HEAD (Google & Analytics) --&gt;
&lt;!-- ======================================================== --&gt;
<?php if (!empty($gsc_val)): ?>
&lt;meta name="google-site-verification" content="<?php echo htmlspecialchars(preg_replace('/^<meta.*?content=["\'](.*?)["\'].*?>$/i', '$1', $gsc_val)); ?>" /&gt;
<?php endif; ?>
<?php if (!empty($bing_val)): ?>
&lt;meta name="msvalidate.01" content="<?php echo htmlspecialchars($bing_val); ?>" /&gt;
<?php endif; ?>
<?php if (!empty($gtm_val)): ?>

&lt;!-- Google Tag Manager --&gt;
&lt;script&gt;(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','<?php echo htmlspecialchars($gtm_val); ?>');&lt;/script&gt;
&lt;!-- End Google Tag Manager --&gt;
<?php endif; ?>
<?php if (!empty($ga4_val)): ?>

&lt;!-- Google Analytics (gtag.js) --&gt;
&lt;script async src="https://www.googletagmanager.com/gtag/js?id=<?php echo htmlspecialchars($ga4_val); ?>"&gt;&lt;/script&gt;
&lt;script&gt;
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '<?php echo htmlspecialchars($ga4_val); ?>');
&lt;/script&gt;
<?php endif; ?>
<?php if (!empty($head_val)): ?>

&lt;!-- Custom Head Scripts --&gt;
<?php echo htmlspecialchars($head_val); ?>
<?php endif; ?>
                </div>

                <div style="padding:16px; background:#ffffff; border-top:1px solid var(--border-color); font-size:12.5px; color:#475569; line-height:1.5;">
                    💡 <strong>Zero Code Changes Needed:</strong> After saving, open any page on your website (or view source code via <kbd>Ctrl+U</kbd>) to confirm Google Search Console, GTM, and GA4 are immediately firing in your browser.
                </div>
            </div>
        </div>
    </div>
</form>

<script>
document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('tracking-toggle');
    const slider = document.getElementById('toggle-slider');
    const circle = document.getElementById('toggle-circle');

    toggle.addEventListener('change', function() {
        if (this.checked) {
            slider.style.backgroundColor = '#16a34a';
            circle.style.left = '26px';
        } else {
            slider.style.backgroundColor = '#cbd5e1';
            circle.style.left = '4px';
        }
    });
});
</script>

<?php require_once __DIR__ . '/footer.php'; ?>

