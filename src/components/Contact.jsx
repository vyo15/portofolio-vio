import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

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
    <section id="contact" className="pt-20 pb-32">
      <div className="container mx-auto px-4">
        {/* Grid utama */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* KIRI: Info kontak */}
          <div className="lg:col-span-4">
            <div className="space-y-10 lg:pt-20">
              {/* Email */}
              <div className="w-full flex flex-col items-center text-center">
                <FaEnvelope aria-hidden="true" className="mb-3 text-3xl text-sky-800" />
                <p className="font-semibold mb-1">E-mail</p>
                <a href="mailto:vioyusupiskandar@gmail.com" className="max-w-full break-all rounded text-gray-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-800">
                  vioyusupiskandar@gmail.com
                </a>
              </div>

              {/* Address */}
              <div className="w-full flex flex-col items-center text-center">
                <FaMapMarkerAlt aria-hidden="true" className="mb-3 text-3xl text-sky-800" />
                <p className="font-semibold mb-1">Location</p>
                <p className="text-gray-700 leading-relaxed">
                  Karawang, Jawa Barat, Indonesia
                </p>
              </div>

              {/* Phone */}
              <div className="w-full flex flex-col items-center text-center">
                <FaPhoneAlt aria-hidden="true" className="mb-3 text-3xl text-sky-800" />
                <p className="font-semibold mb-1">Phone</p>
                <a href="tel:+6289658830223" className="rounded text-gray-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-800">
                  0896-5883-0223
                </a>
              </div>
            </div>
          </div>

          {/* KANAN: Form */}
          <div className="lg:col-span-8">
            <div className="w-full bg-slate-100 rounded-xl p-6 lg:p-10">
              <h2 className="font-semibold text-lg text-black uppercase text-center">
                Contact Me
              </h2>
              <p className="font-medium text-base text-gray-600 mt-2 mb-10 text-center">
                Kirim pesan via E-mail
              </p>

              <form
                action="https://formspree.io/f/xwkgjaoz"
                method="POST"
                onSubmit={handleSubmit}
                aria-busy={isSubmitting}
                className="mx-auto"
              >
                <div className="w-full mb-6">
                  <label
                    htmlFor="name"
                    className="block text-base font-bold text-gray-800 mb-2"
                  >
                    Nama
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    disabled={isSubmitting}
                    onInput={clearValidity}
                    className="w-full bg-slate-50 text-gray-800 p-3 rounded-md
                               focus:outline-none focus:ring-2 focus:ring-sky-800 disabled:opacity-70"
                    required
                  />
                </div>

                <div className="w-full mb-6">
                  <label
                    htmlFor="email"
                    className="block text-base font-bold text-gray-800 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    maxLength={254}
                    disabled={isSubmitting}
                    onInput={clearValidity}
                    className="w-full bg-slate-50 text-gray-800 p-3 rounded-md
                               focus:outline-none focus:ring-2 focus:ring-sky-800 disabled:opacity-70"
                    required
                  />
                </div>

                <div className="w-full mb-8">
                  <label
                    htmlFor="message"
                    className="block text-base font-bold text-gray-800 mb-2"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    maxLength={3000}
                    disabled={isSubmitting}
                    onInput={clearValidity}
                    className="w-full bg-slate-50 text-gray-800 p-3 rounded-md
                               focus:outline-none focus:ring-2 focus:ring-sky-800 h-32 disabled:opacity-70"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="text-base font-semibold text-white bg-sky-800
                             px-8 rounded-full w-full hover:opacity-80
                             hover:shadow-lg transition duration-300 min-h-[44px]
                             focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-800
                             disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
                >
                  {isSubmitting ? "Mengirim..." : "Kirim"}
                </button>
              </form>
              <p
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className={`${status.message ? "mt-4" : ""} text-sm ${
                  status.type === "success" ? "text-green-800" : status.type === "error" ? "text-red-800" : "text-gray-700"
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
