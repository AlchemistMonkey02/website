import { PageHero } from "@/components/layout/PageHero";
import { Team } from "@/components/sections/Team";
import { getPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllTeamMembers } from "@/lib/cms";
import Link from "next/link";

export async function generateMetadata() {
  return await getPageMetadata("team");
}

export default async function TeamPage() {
  const team = getAllTeamMembers();

  const teamSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "VenturesNodes Leadership & Advisors",
    "description": "Meet our team of experienced startup mentors, compliance specialists, and grant advisors.",
    "url": "https://venturesnodes.com/team"
  };

  return (
    <main className="flex min-h-screen flex-col bg-slate-50">
      <JsonLd data={teamSchema} />
      <PageHero title="Leadership & Advisors" />

      <section className="py-24">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#0E173C] font-bold text-xs uppercase tracking-widest mb-4 block">Our Experts</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0E173C] font-heading tracking-tight mb-6">
              Experienced Mentors Backing Your Vision
            </h2>
            <p className="text-slate-600 leading-relaxed font-body">
              Our multidisciplinary team unites seasoned compliance officers, government scheme specialists, technology architects, and venture advisors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member: any) => (
              <div key={member.slug} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200/80 p-6 text-center hover:shadow-lg transition-all">
                <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden border-2 border-[#0E173C]/20">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold font-heading text-[#0E173C] mb-1">{member.name}</h3>
                <p className="text-[#0E173C] font-semibold text-xs uppercase tracking-wider mb-4">{member.role}</p>
                <p className="text-slate-600 text-sm line-clamp-3 mb-6 leading-relaxed font-body">{member.bio}</p>
                
                {member.linkedin_url && (
                  <a href={member.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-[#0E173C] hover:underline">
                    Connect on LinkedIn &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
