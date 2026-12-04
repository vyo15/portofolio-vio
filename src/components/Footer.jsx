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
        bg-[linear-gradient(to_bottom,#0369a1_0%,#0c4a6e_40%,#020617_100%)]
        py-12
      "
    >
      <div className="container mx-auto px-4">
        {/* ICONS */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            show: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
          }}
          className="flex flex-wrap justify-center gap-2 sm:gap-4"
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
                text-white/90
                hover:text-white
                transition motion-reduce:transition-none
              "
            >
              {/* hover background */}
              <span
                aria-hidden="true"
                className="
                  absolute inset-0
                  rounded-full
                  bg-white/0
                  group-hover:bg-white/15 group-focus-visible:bg-white/15
                  transition motion-reduce:transition-none
                "
              />

              {/* ICON */}
              <item.icon aria-hidden="true" className="relative w-6 h-6 sm:w-7 sm:h-7" />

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
        <div className="mt-8 text-center text-white/90">
          <p className="font-semibold">© {new Date().getFullYear()} — Vio Yusup Iskandar</p>
          <p className="text-sm opacity-80">Dibuat dengan ❤</p>
        </div>
      </div>
    </footer>
  );
}
