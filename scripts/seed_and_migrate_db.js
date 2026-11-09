import { Database } from "bun:sqlite";
import fs from "fs";
import path from "path";

function migrateDb(dbPath) {
  if (!fs.existsSync(dbPath)) return;
  console.log(`Migrating SQLite at: ${dbPath}`);
  const db = new Database(dbPath);

  // Check services columns
  const srvCols = db.query("PRAGMA table_info(services)").all().map(c => c.name);
  if (!srvCols.includes("custom_blocks_json")) {
    db.run("ALTER TABLE services ADD COLUMN custom_blocks_json TEXT DEFAULT '[]'");
    console.log("Added custom_blocks_json to services");
  }
  if (!srvCols.includes("brochure_pdf_url")) {
    db.run("ALTER TABLE services ADD COLUMN brochure_pdf_url TEXT DEFAULT ''");
    console.log("Added brochure_pdf_url to services");
  }
  if (!srvCols.includes("brochure_pdf_name")) {
    db.run("ALTER TABLE services ADD COLUMN brochure_pdf_name TEXT DEFAULT ''");
    console.log("Added brochure_pdf_name to services");
  }

  // Check media columns
  const mediaCols = db.query("PRAGMA table_info(media)").all().map(c => c.name);
  if (!mediaCols.includes("document_title")) {
    db.run("ALTER TABLE media ADD COLUMN document_title TEXT DEFAULT ''");
    console.log("Added document_title to media");
  }
  if (!mediaCols.includes("attached_service_slug")) {
    db.run("ALTER TABLE media ADD COLUMN attached_service_slug TEXT DEFAULT ''");
    console.log("Added attached_service_slug to media");
  }

  // Insert seed fund brochure into media if not exists
  const existingSeedPdf = db.query("SELECT * FROM media WHERE filename = 'startup_india_seed_fund_brochure.pdf'").get();
  if (!existingSeedPdf) {
    db.run(
      `INSERT INTO media (filename, original_name, file_path, file_size, file_type, document_title, attached_service_slug, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
      [
        "startup_india_seed_fund_brochure.pdf",
        "startup_india_seed_fund_brochure.pdf",
        "/uploads/startup_india_seed_fund_brochure.pdf",
        1842,
        "application/pdf",
        "Startup India Seed Fund Scheme (SISFS) Official Guidelines & Brochure",
        "seed-fund"
      ]
    );
    console.log("Inserted startup_india_seed_fund_brochure.pdf into media");
  } else {
    db.run(
      "UPDATE media SET document_title = ?, attached_service_slug = ? WHERE filename = 'startup_india_seed_fund_brochure.pdf'",
      ["Startup India Seed Fund Scheme (SISFS) Official Guidelines & Brochure", "seed-fund"]
    );
  }

  // Insert general service guide into media if not exists
  const existingGuidePdf = db.query("SELECT * FROM media WHERE filename = 'venturesnodes_service_guide.pdf'").get();
  if (!existingGuidePdf) {
    db.run(
      `INSERT INTO media (filename, original_name, file_path, file_size, file_type, document_title, attached_service_slug, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
      [
        "venturesnodes_service_guide.pdf",
        "venturesnodes_service_guide.pdf",
        "/uploads/venturesnodes_service_guide.pdf",
        1657,
        "application/pdf",
        "VenturesNodes Enterprise Startup & Scheme Advisory Guide",
        ""
      ]
    );
    console.log("Inserted venturesnodes_service_guide.pdf into media");
  } else {
    db.run(
      "UPDATE media SET document_title = ? WHERE filename = 'venturesnodes_service_guide.pdf'",
      ["VenturesNodes Enterprise Startup & Scheme Advisory Guide"]
    );
  }

  // Update services table
  db.run(
    `UPDATE services 
     SET brochure_pdf_url = '/uploads/startup_india_seed_fund_brochure.pdf',
         brochure_pdf_name = 'Startup India Seed Fund Scheme (SISFS) Official Guidelines & Brochure'
     WHERE slug = 'seed-fund'`
  );

  // Set default brochure for all other services where brochure_pdf_url is empty
  const allServices = db.query("SELECT id, slug, title, brochure_pdf_url FROM services").all();
  for (const s of allServices) {
    if (s.slug === "seed-fund") continue;
    if (!s.brochure_pdf_url || s.brochure_pdf_url === "") {
      db.run(
        "UPDATE services SET brochure_pdf_url = ?, brochure_pdf_name = ? WHERE id = ?",
        [
          "/uploads/venturesnodes_service_guide.pdf",
          `${s.title} Official Guidelines & Service Brochure`,
          s.id
        ]
      );
    }
  }

  console.log(`Database migrated and updated successfully: ${dbPath}`);
  db.close();
}

// 1. Migrate both databases
migrateDb("php_server/data/cms.sqlite");
migrateDb("out/data/cms.sqlite");

// 2. Update content/services.json
const jsonPath = "content/services.json";
if (fs.existsSync(jsonPath)) {
  const services = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
  for (const s of services) {
    if (s.slug === "seed-fund") {
      s.brochure_pdf_url = "/uploads/startup_india_seed_fund_brochure.pdf";
      s.brochure_pdf_name = "Startup India Seed Fund Scheme (SISFS) Official Guidelines & Brochure";
    } else if (!s.brochure_pdf_url) {
      s.brochure_pdf_url = "/uploads/venturesnodes_service_guide.pdf";
      s.brochure_pdf_name = `${s.title} Official Guidelines & Service Brochure`;
    }
  }
  fs.writeFileSync(jsonPath, JSON.stringify(services, null, 2), "utf-8");
  console.log("Updated content/services.json with brochure_pdf_url and brochure_pdf_name for all services.");
}

// Also sync to php_server/content/services.json if it exists
const phpJsonPath = "php_server/content/services.json";
if (fs.existsSync("php_server/content")) {
  fs.copyFileSync(jsonPath, phpJsonPath);
  console.log("Synced to php_server/content/services.json");
}

