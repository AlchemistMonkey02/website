import { getPageContent } from "@/lib/cms";

export const metadata = {
  title: "Privacy Policy | VenturesNodes",
  description: "Privacy Policy for VenturesNodes startup consultancy.",
};

export default function PrivacyPolicy() {
  const legalData = getPageContent("legal", {});
  const policy = legalData['privacy-policy'] || {
    title: "Privacy Policy",
    lastUpdated: "June 2026",
    content: "<p>At VenturesNodes, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.</p>"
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
