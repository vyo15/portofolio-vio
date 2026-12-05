import { motion, useReducedMotion } from "framer-motion";
import {
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const icons = [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/vio-yusup-iskandar/",
      icon: FaLinkedinIn,
    },
    {
      label: "GitHub",
      href: "https://github.com/vyo15",
      icon: FaGithub,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/vio_yusuf",
      icon: FaInstagram,
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@_vyooo",
      icon: FaTiktok,
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@VioYusupIskandar",
      icon: FaYoutube,
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/VioYusupIskandar",
      icon: FaFacebookF,
    },
  ];

  return (
    <footer
      className="
        relative isolate overflow-hidden
        bg-[linear-gradient(to_bottom,#075985_0%,#0c4a6e_40%,#020617_100%)]
        pt-14 pb-9
      "
    >
      {/* Decorative layers are non-interactive and hidden from assistive technology. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.13),transparent_65%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/80 to-transparent" />
        <svg
          className="absolute bottom-0 left-0 h-32 w-32 text-sky-300/[0.09] sm:h-40 sm:w-40"
          viewBox="0 0 160 160"
          fill="none"
          stroke="currentColor"
        >
          {[65, 88, 111, 134].map((radius) => (
            <circle key={radius} cx="0" cy="160" r={radius} />
          ))}
        </svg>
        <svg
          className="absolute bottom-0 right-0 h-32 w-32 text-sky-300/[0.09] sm:h-40 sm:w-40"
          viewBox="0 0 160 160"
          fill="none"
          stroke="currentColor"
        >
          {[65, 88, 111, 134].map((radius) => (
            <circle key={radius} cx="160" cy="160" r={radius} />
          ))}
        </svg>
      </div>
      <div className="container mx-auto px-4">
        {/* ICONS */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            show: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
          }}
          className="flex flex-wrap justify-center gap-1 sm:gap-3"
        >
          {icons.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="
                group relative inline-flex h-11 w-11 items-center justify-center rounded-full
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white
                border border-white/15 bg-white/[0.055] text-white/90
                hover:border-sky-300/50 hover:bg-white/15 hover:text-white
                hover:shadow-[0_0_16px_rgba(56,189,248,0.18)]
                focus-visible:border-sky-300/50 focus-visible:bg-white/15
                transition-[color,background-color,border-color,box-shadow] duration-200 motion-reduce:transition-none
              "
            >
              {/* ICON */}
              <item.icon aria-hidden="true" className="relative h-5 w-5" />

              {/* tooltip */}
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute -top-9 left-1/2 -translate-x-1/2
                  rounded-md bg-black/80 px-2 py-1
                  text-xs text-white
                  opacity-0 scale-95
                  group-hover:opacity-100 group-focus-visible:opacity-100
                  group-hover:scale-100 group-focus-visible:scale-100
                  transition motion-reduce:transition-none
                "
              >
                {item.label}
              </span>
            </motion.a>
          ))}
        </motion.div>

        {/* COPYRIGHT */}
        <div className="mx-auto mt-6 max-w-2xl border-t border-white/15 pt-6 text-center">
          <p className="text-sm font-normal tracking-wide text-slate-300">
            © {new Date().getFullYear()} — Vio Yusup Iskandar
          </p>
        </div>
      </div>
    </footer>
  );
}
