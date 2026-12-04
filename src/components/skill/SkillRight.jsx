import { FiMonitor, FiShare2, FiShield, FiCode, FiGrid, FiClipboard } from "react-icons/fi";
import { competencies, additionalSkills, strengths } from "../../data/competencies";

const icons = { support: FiMonitor, network: FiShare2, security: FiShield, development: FiCode, office: FiGrid, asset: FiClipboard };

function Heading({ children, id }) {
  return (
    <h2 id={id} className="mb-[18px] text-[22px] font-bold leading-tight tracking-tight text-slate-900 lg:text-2xl">
      {children}
      <span aria-hidden="true" className="mt-2 block h-[3px] w-[38px] rounded-full bg-sky-600" />
    </h2>
  );
}

function IconTile({ icon }) {
  const Icon = icon;
  return <span aria-hidden="true" className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-700 sm:h-[38px] sm:w-[38px]"><Icon size={20} /></span>;
}

export default function SkillRight() {
  return (
    <div className="w-full min-w-0">
      <section aria-labelledby="about-heading">
        <Heading id="about-heading">About Me</Heading>
        <div className="space-y-3 text-[15px] leading-[1.7] text-slate-600 sm:text-base">
          <p>Saya merupakan lulusan S1 Teknik Informatika dengan pengalaman di bidang IT Support dan Infrastructure, khususnya dalam troubleshooting, pengelolaan jaringan, administrasi sistem, serta pemeliharaan perangkat IT.</p>
          <p>Di luar pekerjaan, saya aktif mengembangkan aplikasi berbasis web dan desktop menggunakan React, Firebase, dan Electron. Saya senang mempelajari teknologi baru, menyelesaikan permasalahan teknis, dan mengembangkan solusi untuk kebutuhan sehari-hari maupun operasional bisnis.</p>
        </div>
      </section>
      <section aria-labelledby="technical-heading" className="mt-7 border-t border-slate-200 pt-6 sm:mt-[30px] sm:pt-[26px]">
        <Heading id="technical-heading">Technical Skills &amp; Experience</Heading>
        <div className="border-t border-slate-200">
          {competencies.map((group) => (
            <article key={group.id} className="grid min-w-0 grid-cols-[34px_minmax(0,1fr)] items-start gap-x-3 gap-y-2 border-b border-slate-200 py-4 sm:grid-cols-[38px_minmax(0,1fr)] sm:gap-x-[14px]">
              <div className="row-span-2"><IconTile icon={icons[group.id]} /></div>
              <h3 className="pt-1 text-[15px] font-bold leading-snug text-slate-900 sm:text-base">{group.title}</h3>
              <ul className="grid min-w-0 list-disc grid-cols-1 gap-x-6 gap-y-2 pl-4 text-sm leading-relaxed text-slate-600 marker:text-sky-600 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]">
                {group.items.map((item) => <li key={item} className="min-w-0 break-words">{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="additional-heading" className="mt-7">
        <Heading id="additional-heading">Additional Skills</Heading>
        <div className="divide-y divide-slate-200">
          {additionalSkills.map((skill) => (
            <article key={skill.id} className="flex min-w-0 items-start gap-3 py-3 first:pt-0 last:pb-0 sm:gap-[14px]">
              <IconTile icon={icons[skill.id]} />
              <div className="min-w-0 flex-1">
                <h3 className="mb-1 text-[15px] font-bold text-slate-700">{skill.title}</h3>
                <p className="break-words text-sm leading-relaxed text-slate-600">{skill.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="strengths-heading" className="mt-7 border-t border-slate-200 pt-6 sm:mt-[30px] sm:pt-[26px]">
        <Heading id="strengths-heading">Professional Strengths</Heading>
        <ul className="flex flex-wrap gap-2">
          {strengths.map((strength) => <li key={strength} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs leading-relaxed text-slate-600">{strength}</li>)}
        </ul>
      </section>
    </div>
  );
}
