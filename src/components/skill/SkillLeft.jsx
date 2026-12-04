import { useState } from "react";
import { FiAward, FiBookOpen, FiMonitor, FiShare2, FiShield, FiCode, FiExternalLink, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";
import { formalEducation, informalEducation } from "../../data/education";
import { certificates, credlyProfile } from "../../data/certificates";

const categories = ["All", "IT Support", "Networking", "Security", "Development", "Other"];
const categoryIcons = { "IT Support": FiMonitor, Networking: FiShare2, Security: FiShield, Development: FiCode, Other: FiAward };
const initialCount = 3;
const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700";

function Heading({ children, id }) {
  return (
    <h2 id={id} className="mb-5 text-[22px] font-bold leading-tight tracking-tight text-slate-900 lg:text-2xl">
      {children}
      <span aria-hidden="true" className="mt-2 block h-[3px] w-[38px] rounded-full bg-sky-600" />
    </h2>
  );
}

function EducationTimeline({ title, entries, icon, id }) {
  const Icon = icon;
  return (
    <section aria-labelledby={id}>
      <Heading id={id}>{title}</Heading>
      <ol className="ml-[15px] border-l-2 border-slate-300 pl-6">
        {entries.map((entry) => (
          <li key={entry.title} className="relative pb-6 last:pb-0">
            <span aria-hidden="true" className="absolute -left-10 top-0 grid h-[30px] w-[30px] place-items-center rounded-full bg-sky-100 text-sky-700 ring-4 ring-white">
              <Icon size={16} />
            </span>
            <p className="mb-1 text-[13px] font-bold text-sky-700">{entry.year}</p>
            <h3 className="break-words text-base font-bold leading-snug text-slate-900">{entry.title}</h3>
            {entry.details.map((detail) => (
              <p key={detail} className="mt-1 break-words text-[13px] leading-relaxed text-slate-600">{detail}</p>
            ))}
          </li>
        ))}
      </ol>
    </section>
  );
}

function CertificateList() {
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const matching = certificates.filter((certificate) => category === "All" || certificate.category === category);
  const visible = expanded ? matching : matching.slice(0, initialCount);

  return (
    <section aria-labelledby="certifications-heading">
      <Heading id="certifications-heading">Licenses &amp; Certifications</Heading>
      <div role="group" aria-label="Kategori sertifikat" className="mb-3 flex flex-wrap gap-1.5">
        {categories.map((item) => (
          <button key={item} type="button" aria-pressed={category === item} aria-controls="certificate-list" onClick={() => { setCategory(item); setExpanded(false); }}
            className={`min-h-[34px] rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${focusClass} ${category === item ? "border-sky-800 bg-sky-800 text-white" : "border-slate-300 bg-white text-slate-600 hover:bg-sky-50"}`}>
            {item}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-xs leading-relaxed text-slate-600">Menampilkan {visible.length} dari {matching.length} sertifikat dan pelatihan</p>
      <ul id="certificate-list">
        {visible.map((certificate) => {
          const Icon = categoryIcons[certificate.category] || FiAward;
          return (
            <li key={certificate.title} className="flex min-w-0 items-start gap-3 border-b border-slate-200 py-[15px]">
              <span aria-hidden="true" className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-700"><Icon size={20} /></span>
              <div className="min-w-0 flex-1 break-words">
                <h3 className="mb-1 text-sm font-bold leading-snug text-slate-900">{certificate.title}</h3>
                <p className="text-[13px] leading-relaxed text-slate-600">{certificate.issuer} · {certificate.date}</p>
                {certificate.links.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                    {certificate.links.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} — ${certificate.title}`} className={`inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline ${focusClass}`}>
                        {link.label}<FiExternalLink aria-hidden="true" size={12} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {matching.length > initialCount && (
        <button type="button" aria-controls="certificate-list" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)} className={`mt-4 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-[13px] font-semibold text-sky-700 hover:bg-sky-50 ${focusClass}`}>
          {expanded ? "Show Less" : `View All (${matching.length})`}
          {expanded ? <FiChevronUp aria-hidden="true" /> : <FiChevronDown aria-hidden="true" />}
        </button>
      )}
      <div className="mt-4 border-t border-slate-200 pt-3 text-center">
        <a href={credlyProfile} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 text-[13px] font-bold text-sky-700 hover:underline ${focusClass}`}>
          <FiAward aria-hidden="true" size={18} /><span>View My Credly Profile</span><FiExternalLink aria-hidden="true" size={12} />
        </a>
      </div>
    </section>
  );
}

export default function SkillLeft() {
  return (
    <div className="w-full divide-y divide-slate-200 [&>section+section]:mt-8 [&>section+section]:pt-7">
      <EducationTimeline id="formal-education-heading" title="Formal Education" entries={formalEducation} icon={FaGraduationCap} />
      <EducationTimeline id="informal-education-heading" title="Informal Education" entries={informalEducation} icon={FiBookOpen} />
      <CertificateList />
    </div>
  );
}
