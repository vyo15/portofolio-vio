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
      className="bg-[linear-gradient(to_bottom,#0c4a6e_0%,#082f49_45%,#020617_100%)] py-12"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            show: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
          }}
          className="flex flex-wrap justify-center gap-3 sm:gap-5"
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
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              className="group relative inline-flex h-11 w-11 items-center justify-center text-white/90 transition motion-reduce:transition-none hover:text-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <item.icon aria-hidden="true" className="relative h-6 w-6 sm:h-7 sm:w-7" />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md bg-black/80 px-2 py-1 text-xs text-white opacity-0 scale-95 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:scale-100 group-focus-visible:scale-100 transition motion-reduce:transition-none"
              >
                {item.label}
              </span>
            </motion.a>
          ))}
        </motion.div>

        <div className="mt-8 flex justify-center">
          <div className="h-px w-24 bg-white/25" aria-hidden="true" />
        </div>

        <div className="mt-6 text-center text-white/90">
          <p className="text-sm font-medium tracking-wide sm:text-base">
            © {new Date().getFullYear()} — Vio Yusup Iskandar
          </p>
        </div>
      </div>
    </footer>
  );
}
