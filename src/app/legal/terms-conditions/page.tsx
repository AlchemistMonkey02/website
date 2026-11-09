import { getPageContent } from "@/lib/cms";

export const metadata = {
  title: "Terms & Conditions | VenturesNodes",
  description: "Terms and Conditions for VenturesNodes startup consultancy.",
};

export default function TermsConditions() {
  const legalData = getPageContent("legal", {});
  const policy = legalData['terms-conditions'] || {
    title: "Terms & Conditions",
    lastUpdated: "June 2026",
    content: "<p>Welcome to VenturesNodes. By accessing this website, you agree to comply with our terms and conditions.</p>"
  };

  return (
    <main className="container-custom py-32 max-w-4xl">
      <h1 className="text-4xl font-bold font-heading mb-3">{policy.title}</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: {policy.lastUpdated}</p>
      <div 
        className="prose prose-slate max-w-none leading-relaxed" 
        dangerouslySetInnerHTML={{ __html: policy.content }} 
      />
    </main>
  );
}
