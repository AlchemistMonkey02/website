<?php
$page_title = "Global Site Settings";
require_once __DIR__ . '/header.php';
require_permission('settings');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $settings_to_save = [
        'site_title', 'tagline', 'logo_text', 'logo_text_highlight', 'logo_image', 'favicon_image',
        'phone', 'whatsapp', 'whatsapp_message', 'email', 'address', 'working_hours',
        'header_cta_text', 'header_cta_link',
        'footer_description', 'footer_copyright', 'footer_disclaimer',
        'modal_enabled', 'modal_delay_ms', 'modal_title', 'modal_subtitle', 'modal_badge', 'modal_cta_text', 'modal_footer_text', 'modal_footer_link',
        'social_linkedin', 'social_twitter', 'social_instagram', 'social_facebook', 'social_youtube',
        'google_analytics_id', 'custom_head_scripts', 'custom_body_scripts'
    ];

    $stmt = $db->prepare("INSERT OR REPLACE INTO site_settings (setting_key, setting_value) VALUES (?, ?)");
    foreach ($settings_to_save as $key) {
        $val = $_POST[$key] ?? '';
        if ($key === 'modal_enabled') {
            $val = isset($_POST['modal_enabled']) ? '1' : '0';
        }
        $stmt->execute([$key, $val]);
    }

    // Auto sync to content/site_settings.json
    sync_all_to_json($db);

    set_flash_message('success', 'Site settings updated successfully and synced to live cache!');
    header("Location: site-settings.php");
    exit;
}

$s = get_all_site_settings($db);
?>

<form method="POST" action="site-settings.php">
    <!-- Brand & Identity -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Brand & Identity</div>
                <div class="card-subtitle">Manage company logos, site titles, and branding highlights</div>
            </div>
        </div>

        <div class="form-grid">
            <div class="form-group">
                <label class="form-label">Site Title (Default)</label>
                <input type="text" name="site_title" value="<?php echo htmlspecialchars($s['site_title'] ?? ''); ?>" required>
            </div>
            <div class="form-group">
                <label class="form-label">Tagline</label>
                <input type="text" name="tagline" value="<?php echo htmlspecialchars($s['tagline'] ?? ''); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Logo Main Text</label>
                <input type="text" name="logo_text" value="<?php echo htmlspecialchars($s['logo_text'] ?? 'Ventures '); ?>">
                <div class="form-hint">E.g., "Ventures "</div>
            </div>
            <div class="form-group">
                <label class="form-label">Logo Highlighted Word</label>
                <input type="text" name="logo_text_highlight" value="<?php echo htmlspecialchars($s['logo_text_highlight'] ?? 'Nodes'); ?>">
                <div class="form-hint">Shown in accent blue/cyan (e.g. "Nodes")</div>
            </div>
            <div class="form-group">
                <label class="form-label">Primary Header Logo Image URL</label>
                <input type="text" name="logo_image" value="<?php echo htmlspecialchars($s['logo_image'] ?? '/logo.png'); ?>" placeholder="/logo.png">
            </div>
            <div class="form-group">
                <label class="form-label">Browser Favicon Image URL</label>
                <input type="text" name="favicon_image" value="<?php echo htmlspecialchars($s['favicon_image'] ?? '/icon.jpg'); ?>" placeholder="/icon.jpg">
            </div>
        </div>
    </div>

    <!-- Contact & Location -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Contact & Office Information</div>
                <div class="card-subtitle">These phone numbers and addresses update sitewide automatically</div>
            </div>
        </div>

        <div class="form-grid">
            <div class="form-group">
                <label class="form-label">Primary Phone Number</label>
                <input type="text" name="phone" value="<?php echo htmlspecialchars($s['phone'] ?? '+91 70231 49122'); ?>" required>
                <div class="form-hint">Used for clickable phone calls sitewide</div>
            </div>
            <div class="form-group">
                <label class="form-label">WhatsApp Number</label>
                <input type="text" name="whatsapp" value="<?php echo htmlspecialchars($s['whatsapp'] ?? '+91 70231 49122'); ?>" required>
                <div class="form-hint">Used for floating WhatsApp button & sticky chat</div>
            </div>
            <div class="form-group">
                <label class="form-label">WhatsApp Default Message</label>
                <input type="text" name="whatsapp_message" value="<?php echo htmlspecialchars($s['whatsapp_message'] ?? 'Hi VenturesNodes, I would like to know more about your services.'); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Primary Contact Email</label>
                <input type="email" name="email" value="<?php echo htmlspecialchars($s['email'] ?? 'Contact@venturesnodes.com'); ?>" required>
            </div>
            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">Full Office Address</label>
                <textarea name="address" rows="2"><?php echo htmlspecialchars($s['address'] ?? ''); ?></textarea>
            </div>
            <div class="form-group">
                <label class="form-label">Operating Hours</label>
                <input type="text" name="working_hours" value="<?php echo htmlspecialchars($s['working_hours'] ?? 'Monday - Saturday: 9:30 AM - 6:30 PM'); ?>">
            </div>
        </div>
    </div>

    <!-- Header & Navigation -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Header Navigation & Call to Action</div>
                <div class="card-subtitle">Configure the top navigation action button</div>
            </div>
        </div>

        <div class="form-grid">
            <div class="form-group">
                <label class="form-label">Header Button Text</label>
                <input type="text" name="header_cta_text" value="<?php echo htmlspecialchars($s['header_cta_text'] ?? 'Book Consultation'); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Header Button Link</label>
                <input type="text" name="header_cta_link" value="<?php echo htmlspecialchars($s['header_cta_link'] ?? '/contact'); ?>">
            </div>
        </div>
    </div>

    <!-- Startup Lead Modal Popup -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Startup Modal Popup Lead Generator</div>
                <div class="card-subtitle">Control the pop-up modal that appears to founders on the website</div>
            </div>
            <label style="display: flex; align-items: center; gap: 8px; font-weight: 700; cursor: pointer;">
                <input type="checkbox" name="modal_enabled" value="1" <?php echo (!isset($s['modal_enabled']) || $s['modal_enabled'] == '1') ? 'checked' : ''; ?> style="width: 18px; height: 18px;">
                Enable Popup Modal
            </label>
        </div>

        <div class="form-grid">
            <div class="form-group">
                <label class="form-label">Delay Before Opening (Milliseconds)</label>
                <input type="number" name="modal_delay_ms" value="<?php echo htmlspecialchars($s['modal_delay_ms'] ?? '3000'); ?>">
                <div class="form-hint">3000 = 3 seconds delay</div>
            </div>
            <div class="form-group">
                <label class="form-label">Left Panel Badge Text</label>
                <input type="text" name="modal_badge" value="<?php echo htmlspecialchars($s['modal_badge'] ?? 'Incubation Support 2026'); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Modal Title</label>
                <input type="text" name="modal_title" value="<?php echo htmlspecialchars($s['modal_title'] ?? 'Get Expert Startup Guidance'); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Modal Subtitle</label>
                <input type="text" name="modal_subtitle" value="<?php echo htmlspecialchars($s['modal_subtitle'] ?? 'Connect with our senior consultants for government schemes, DPIIT registration, and funding.'); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Form Submit Button Text</label>
                <input type="text" name="modal_cta_text" value="<?php echo htmlspecialchars($s['modal_cta_text'] ?? 'Claim Free Consultation'); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Footer Note Link URL</label>
                <input type="text" name="modal_footer_link" value="<?php echo htmlspecialchars($s['modal_footer_link'] ?? '/about'); ?>">
            </div>
        </div>
    </div>

    <!-- Footer Content -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Footer Content & Disclaimers</div>
                <div class="card-subtitle">Global footer text, copyright, and compliance disclaimer</div>
            </div>
        </div>

        <div class="form-group">
            <label class="form-label">Footer About Description</label>
            <textarea name="footer_description" rows="2"><?php echo htmlspecialchars($s['footer_description'] ?? ''); ?></textarea>
        </div>
        <div class="form-group">
            <label class="form-label">Copyright Notice</label>
            <input type="text" name="footer_copyright" value="<?php echo htmlspecialchars($s['footer_copyright'] ?? '© 2026 VenturesNodes. All rights reserved.'); ?>">
        </div>
        <div class="form-group">
            <label class="form-label">Statutory Disclaimer</label>
            <textarea name="footer_disclaimer" rows="3"><?php echo htmlspecialchars($s['footer_disclaimer'] ?? ''); ?></textarea>
        </div>
    </div>

    <!-- Social Media Links -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Social Media Profiles</div>
                <div class="card-subtitle">Links to your official social channels</div>
            </div>
        </div>

        <div class="form-grid">
            <div class="form-group">
                <label class="form-label">LinkedIn URL</label>
                <input type="url" name="social_linkedin" value="<?php echo htmlspecialchars($s['social_linkedin'] ?? ''); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Twitter / X URL</label>
                <input type="url" name="social_twitter" value="<?php echo htmlspecialchars($s['social_twitter'] ?? ''); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Instagram URL</label>
                <input type="url" name="social_instagram" value="<?php echo htmlspecialchars($s['social_instagram'] ?? ''); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Facebook URL</label>
                <input type="url" name="social_facebook" value="<?php echo htmlspecialchars($s['social_facebook'] ?? ''); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">YouTube Channel URL</label>
                <input type="url" name="social_youtube" value="<?php echo htmlspecialchars($s['social_youtube'] ?? ''); ?>">
            </div>
        </div>
    </div>

    <!-- Analytics & Tracking -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Analytics, Tracking & Custom Scripts</div>
                <div class="card-subtitle">Connect Google Analytics 4, Meta Pixel, or Google Tag Manager</div>
            </div>
        </div>

        <div class="form-group">
            <label class="form-label">Google Analytics 4 Measurement ID</label>
            <input type="text" name="google_analytics_id" value="<?php echo htmlspecialchars($s['google_analytics_id'] ?? ''); ?>" placeholder="G-XXXXXXXXXX">
            <div class="form-hint">E.g., G-1A2B3C4D5E. Leaves tracking code active across all pages.</div>
        </div>

        <div class="form-group">
            <label class="form-label">Custom Head Scripts (Injected before &lt;/head&gt;)</label>
            <textarea name="custom_head_scripts" rows="3" placeholder="<!-- Meta Pixel Code, Custom CSS, etc. -->"><?php echo htmlspecialchars($s['custom_head_scripts'] ?? ''); ?></textarea>
        </div>

        <div class="form-group">
            <label class="form-label">Custom Body Scripts (Injected before &lt;/body&gt;)</label>
            <textarea name="custom_body_scripts" rows="3" placeholder="<!-- Live chat scripts, tracking pixels, etc. -->"><?php echo htmlspecialchars($s['custom_body_scripts'] ?? ''); ?></textarea>
        </div>
    </div>

    <!-- Submit Button Floating / Bottom -->
    <div style="position: sticky; bottom: 20px; z-index: 30; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(8px); padding: 16px 24px; border-radius: 14px; border: 1px solid var(--border-color); box-shadow: 0 10px 25px rgba(0,0,0,0.1); display: flex; align-items: center; justify-content: space-between;">
        <span style="font-size: 13px; color: var(--text-muted);">Remember to save changes to update the live site.</span>
        <button type="submit" class="btn btn-primary" style="padding: 12px 28px; font-size: 15px;">
            Save All Settings &rarr;
        </button>
    </div>
</form>

<?php require_once __DIR__ . '/footer.php'; ?>

