import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane } from "react-icons/fa";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const submitting = useRef(false);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const isSubmitting = status.type === "loading";

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    for (const field of ["name", "email", "message"]) {
      const input = form.elements.namedItem(field);
      const value = String(data.get(field) ?? "").trim();
      if (!value) {
        input.setCustomValidity("Kolom ini wajib diisi.");
        input.reportValidity();
        return;
      }
      data.set(field, value);
    }

    submitting.current = true;
    setStatus({ type: "loading", message: "Sedang mengirim pesan..." });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (response.ok) {
        form.reset();
        setStatus({ type: "success", message: "Pesan berhasil dikirim. Terima kasih telah menghubungi saya." });
      } else {
        setStatus({
          type: "error",
          message: response.status === 429
            ? "Terlalu banyak percobaan. Silakan coba kembali beberapa saat lagi."
            : "Pesan belum berhasil dikirim. Silakan coba kembali.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: error.name === "AbortError"
          ? "Waktu pengiriman habis. Status pesan belum terkonfirmasi. Silakan periksa sebelum mengirim ulang."
          : "Pengiriman belum terkonfirmasi. Periksa koneksi sebelum mencoba kembali.",
      });
    } finally {
      clearTimeout(timeout);
      submitting.current = false;
    }
  }

  function clearValidity(event) {
    event.currentTarget.setCustomValidity("");
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16 sm:py-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: "easeOut" }}
        >
          <div className="mb-8 text-center sm:mb-10">
            <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl">
              Contact Me
            </h2>
            <span aria-hidden="true" className="mx-auto mt-3 block h-[3px] w-10 rounded-full bg-sky-600" />
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Silakan hubungi saya melalui kontak atau formulir di bawah ini.
            </p>
          </div>

          <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10">
            <div className="relative isolate min-w-0 overflow-hidden rounded-2xl bg-sky-900 p-6 text-white sm:p-8">
              <h3 className="text-lg font-bold sm:text-xl">Contact Information</h3>
              <div className="mt-7 space-y-6 sm:mt-8 sm:space-y-7">
                <div className="flex min-w-0 items-start gap-3">
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10">
                    <FaEnvelope className="text-lg" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-sm text-sky-200">Email</p>
                    <a href="mailto:vioyusupiskandar@gmail.com" className="inline-block max-w-full rounded text-sm leading-relaxed [overflow-wrap:anywhere] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base">
                      vioyusupiskandar@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3">
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10">
                    <FaPhoneAlt className="text-lg" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-sm text-sky-200">Phone</p>
                    <a href="tel:+6289658830223" className="inline-block rounded text-sm leading-relaxed hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base">
                      0896-5883-0223
                    </a>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3">
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10">
                    <FaMapMarkerAlt className="text-lg" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-sm text-sky-200">Location</p>
                    <p className="text-sm leading-relaxed sm:text-base">Karawang, Jawa Barat, Indonesia</p>
                  </div>
                </div>
              </div>
              <svg aria-hidden="true" focusable="false" viewBox="0 0 180 120" className="pointer-events-none absolute bottom-0 right-0 -z-10 hidden w-44 text-white/10 lg:block" fill="none" stroke="currentColor" strokeWidth="1.25">
                <circle cx="180" cy="120" r="112" />
                <circle cx="180" cy="120" r="86" />
                <circle cx="180" cy="120" r="60" />
              </svg>
            </div>

            <div className="min-w-0">
              <form
                action="https://formspree.io/f/xwkgjaoz"
                method="POST"
                onSubmit={handleSubmit}
                aria-busy={isSubmitting}
                aria-labelledby="contact-heading"
                className="space-y-5"
              >
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">
                    Nama
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Nama lengkap"
                    autoComplete="name"
                    maxLength={100}
                    disabled={isSubmitting}
                    onInput={clearValidity}
                    className="min-h-[44px] w-full rounded-lg border border-slate-400 bg-slate-50 px-4 py-3 text-base text-slate-800 placeholder:text-slate-500 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700 disabled:opacity-70"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Alamat email"
                    autoComplete="email"
                    maxLength={254}
                    disabled={isSubmitting}
                    onInput={clearValidity}
                    className="min-h-[44px] w-full rounded-lg border border-slate-400 bg-slate-50 px-4 py-3 text-base text-slate-800 placeholder:text-slate-500 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700 disabled:opacity-70"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700">
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tulis pesan Anda..."
                    maxLength={3000}
                    disabled={isSubmitting}
                    onInput={clearValidity}
                    className="block min-h-[120px] w-full resize-y rounded-lg border border-slate-400 bg-slate-50 px-4 py-3 text-base text-slate-800 placeholder:text-slate-500 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700 disabled:opacity-70"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-sky-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-800 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
                >
                  {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                  {!isSubmitting && <FaPaperPlane aria-hidden="true" className="text-sm" />}
                </button>
              </form>
              <p
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className={`${status.message ? "mt-4" : ""} text-sm leading-relaxed ${
                  status.type === "success" ? "text-green-800" : status.type === "error" ? "text-red-800" : "text-slate-700"
                }`}
              >
                {status.message}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
