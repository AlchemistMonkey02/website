const fs = require('fs');
const path = require('path');

const pageFile = path.join(__dirname, '..', 'src', 'app', 'services', '[slug]', 'page.tsx');
const pageCode = fs.readFileSync(pageFile, 'utf8');

// Extract servicesData block
const startIdx = pageCode.indexOf('export const servicesData: Record<string, any> = {');
const endIdx = pageCode.indexOf('};\n\nexport function generateStaticParams()');

if (startIdx !== -1 && endIdx !== -1) {
  const dataBlock = pageCode.substring(startIdx + 'export const servicesData: Record<string, any> = '.length, endIdx + 1);
  try {
    // Evaluate safely by creating a function returning the object
    const servicesObj = Function('"use strict"; return (' + dataBlock + ')')();
    const servicesArray = Object.keys(servicesObj).map((slug, idx) => {
      const s = servicesObj[slug];
      return {
        id: idx + 1,
        slug: slug,
        category: s.category || (slug.includes('scheme') || slug.includes('fund') || slug.includes('grant') || slug.includes('startup-india') ? 'schemes' : (slug.includes('register') || slug.includes('company') || slug.includes('llp') ? 'incorporation' : (slug.includes('web') || slug.includes('app') || slug.includes('cloud') || slug.includes('mvp') ? 'it' : (slug.includes('ai') ? 'ai' : 'legal')))),
        title: s.title || slug,
        subtitle: s.subtitle || '',
        description: s.description || '',
        image: s.image || 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
        benefits: s.benefits || [],
        features: s.features || [],
        process: s.process || 'Eligibility Check -> Documentation -> Application -> Approval',
        faqs: s.faqs || [],
        testimonials: s.testimonials || [],
        cta_title: s.cta?.title || 'Ready to Elevate Your Startup?',
        cta_desc: 'Speak with our senior funding consultants today.',
        cta_btn_text: s.cta?.buttonText || 'Book Free Consultation',
        cta_btn_link: s.cta?.buttonLink || '/contact',
        display_order: idx + 1,
        is_active: 1
      };
    });

    const contentDir = path.join(__dirname, '..', 'content');
    fs.writeFileSync(path.join(contentDir, 'services.json'), JSON.stringify(servicesArray, null, 2));
    console.log(`Successfully exported ${servicesArray.length} services to content/services.json!`);
  } catch (err) {
    console.error('Error parsing servicesData:', err);
  }
} else {
  console.error('Could not find start/end of servicesData in page.tsx');
}

