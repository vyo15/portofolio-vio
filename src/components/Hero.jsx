import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiFileText,
  FiArrowRight,
  FiLinkedin,
  FiGithub,
  FiInstagram,
  FiMessageCircle,
} from "react-icons/fi";
import vioImg from "../assets/vio.webp";

export default function Hero() {
  const fullName = "Vio Yusup Iskandar";

  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | done | deleting
  const shouldReduceMotion = useReducedMotion();

  /* =====================
     Typing Effect
  ====================== */
  useEffect(() => {
    let timer;

    if (phase === "typing") {
      timer = setTimeout(
        () => {
          const next = fullName.slice(0, typed.length + 1);
          setTyped(next);

          if (next === fullName) setPhase("done");
        },
        60 + Math.random() * 70,
      );
    }

    if (phase === "done") {
      timer = setTimeout(() => setPhase("deleting"), 1200);
    }

    if (phase === "deleting") {
      timer = setTimeout(() => {
        const next = fullName.slice(0, Math.max(0, typed.length - 1));
        setTyped(next);

        if (next.length === 0) setPhase("typing");
      }, 35);
    }

    return () => timer && clearTimeout(timer);
  }, [typed, phase, fullName]);

  const showCursor = phase !== "done";

  /* =====================
     Motion Variants
  ====================== */
  const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section id="home" className="pt-24 min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center">
          {/* FOTO */}
          <div className="w-full lg:w-1/2 order-1 px-4">
            <div className="flex justify-center lg:justify-start">
              <motion.div
                variants={fadeUp}
                initial={shouldReduceMotion ? false : "hidden"}
                animate="show"
                className="
        mt-2 lg:mt-0
        w-[92vw]
        max-w-[480px]
        sm:w-[460px]
        md:w-[560px]
        lg:w-[660px]
        lg:max-w-none
      "
              >
                <img
                  src={vioImg}
                  alt="Vio Yusup Iskandar"
                  width={1254}
                  height={1254}
                  fetchPriority="high"
                  className="w-full h-auto object-contain select-none"
                  draggable={false}
                />
              </motion.div>
            </div>
          </div>

          {/* TEKS */}
          <div className="w-full lg:w-1/2 order-2 px-4 mt-8 lg:mt-0">
            <motion.div
              variants={fadeUp}
              initial={shouldReduceMotion ? false : "hidden"}
              animate="show"
              transition={{ delay: 0.1 }}
              className="max-w-xl"
            >
              <p className="text-sm sm:text-base lg:text-xl font-semibold text-slate-700">
                Hello 👋 Nama Saya
              </p>

              {/* Nama Typing: satu blok dengan ukuran nama lengkap */}
              <h1
                aria-label={fullName}
                className="relative mt-1.5 font-bold text-3xl sm:text-4xl lg:text-6xl leading-tight"
              >
                <span aria-hidden="true" className="block invisible">
                  {fullName}
                </span>
                <span aria-hidden="true" className="absolute inset-0">
                  <span className="text-transparent bg-clip-text bg-gradient-to-tl from-sky-400 to-sky-900">
                    {typed}
                  </span>

                  {showCursor && (
                    <motion.span
                      className="ml-1 inline-block h-[0.9em] w-[2px] bg-sky-800 align-middle"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </span>
              </h1>

              <p className="mt-3 text-lg sm:text-xl lg:text-2xl font-semibold text-slate-700">
                IT Support &amp; Infrastructure
              </p>

              <p className="mt-3 text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed">
                Memiliki pengalaman di bidang IT Support, troubleshooting,
                pengelolaan jaringan, pemeliharaan infrastruktur IT, serta
                pengembangan aplikasi berbasis web.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
                <motion.a
                  href="https://drive.google.com/file/d/1b_rcc8ZdZMQPK_t4f-E8yA14lKrpOnjp/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2
                             bg-sky-800 text-white
                             px-4 sm:px-6 py-2 text-sm font-semibold
                             rounded-full whitespace-nowrap
                             hover:opacity-90 hover:shadow-lg transition
                             focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-800"
                >
                  <FiFileText aria-hidden="true" className="shrink-0" />
                  Lihat CV
                </motion.a>

                <motion.a
                  href="#portofolio"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2
                             border border-slate-300 text-slate-700
                             px-4 sm:px-6 py-2 text-sm font-semibold
                             rounded-full whitespace-nowrap
                             hover:bg-slate-50 transition
                             focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-800"
                >
                  Lihat Portofolio
                  <FiArrowRight aria-hidden="true" className="shrink-0" />
                </motion.a>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
                <a
                  href="https://www.linkedin.com/in/vio-yusup-iskandar/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm hover:text-sky-800 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-800"
                >
                  <FiLinkedin aria-hidden="true" className="shrink-0" />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/vyo15"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm hover:text-sky-800 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-800"
                >
                  <FiGithub aria-hidden="true" className="shrink-0" />
                  GitHub
                </a>
                <a
                  href="https://www.instagram.com/vio_yusuf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm hover:text-sky-800 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-800"
                >
                  <FiInstagram aria-hidden="true" className="shrink-0" />
                  Instagram
                </a>
                <a
                  href="https://api.whatsapp.com/send/?phone=%2B6289658830223"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm hover:text-sky-800 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-800"
                >
                  <FiMessageCircle aria-hidden="true" className="shrink-0" />
                  Kontak
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
