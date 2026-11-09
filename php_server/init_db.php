<?php
/**
 * VenturesNodes CMS - Database Initializer
 */

require_once __DIR__ . '/db.php';

$db = get_db_connection();
seed_cms_data($db);

echo "<div style='font-family: sans-serif; max-width: 600px; margin: 40px auto; padding: 30px; border-radius: 12px; background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534;'>";
echo "<h2 style='margin-top: 0;'>VenturesNodes CMS Successfully Initialized!</h2>";
echo "<p>Database schema, all 55+ services, site settings, pages, blogs, FAQs, and SEO tags are populated.</p>";
echo "<p>Default login credentials:</p>";
echo "<ul><li>Username: <strong>admin</strong></li><li>Password: <strong>admin123</strong></li></ul>";
echo "<p><a href='admin/' style='display: inline-block; padding: 10px 20px; background: #05A5C7; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;'>Go to CMS Admin Portal &rarr;</a></p>";
echo "</div>";
?>
