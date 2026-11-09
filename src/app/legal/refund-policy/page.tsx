import { getPageContent } from "@/lib/cms";

export const metadata = {
  title: "Refund Policy | VenturesNodes",
  description: "Refund Policy for VenturesNodes startup consultancy.",
};

export default function RefundPolicy() {
  const legalData = getPageContent("legal", {});
  const policy = legalData['refund-policy'] || {
    title: "Refund Policy",
    lastUpdated: "June 2026",
    content: "<p>We strive to provide outstanding consultancy services. Due to the professional advisory nature of our work, consulting fees are non-refundable once documentation work has commenced.</p>"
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
