import PortfolioCard from "./PortfolioCard";
import { projects } from "../../data/projects";

export default function Portofolio() {
  return (
    <section id="portofolio" aria-labelledby="portfolio-heading" className="py-12 sm:py-16 lg:pb-[72px]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-7 text-center sm:mb-10">
          <h2 id="portfolio-heading" className="text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl">
            Portofolio
          </h2>
          <span aria-hidden="true" className="mx-auto mt-3 block h-[3px] w-10 rounded-full bg-sky-600" />
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Beberapa project yang pernah saya kerjakan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <PortfolioCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
