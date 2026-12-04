import { FiArrowUpRight } from "react-icons/fi";

export default function PortfolioCard({
  title, category, desc, image, imageAlt, imageWidth, imageHeight, link, linkLabel,
}) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="aspect-[16/10] overflow-hidden border-b border-slate-200 bg-slate-100 p-2 sm:p-2.5">
        <img
          src={image}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-contain"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-[18px] sm:p-5">
        <p className="mb-2 text-xs font-bold text-sky-700">{category}</p>
        <h3 className="text-lg font-bold leading-snug text-slate-900">{title}</h3>
        <p className="mb-4 mt-2.5 text-sm leading-relaxed text-slate-600">{desc}</p>

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex min-h-[44px] w-fit max-w-full items-center gap-2 self-start rounded text-sm font-bold text-sky-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
          >
            {linkLabel}
            <FiArrowUpRight aria-hidden="true" className="shrink-0" />
            <span className="sr-only">: {title} (tab baru)</span>
          </a>
        )}
      </div>
    </article>
  );
}
