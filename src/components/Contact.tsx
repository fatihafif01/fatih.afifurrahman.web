"use client";

import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp } from "../utils/animation";
import {
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaSpinner
} from "react-icons/fa";
import { useState, FormEvent, ChangeEvent } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface NotificationState {
  show: boolean;
  type: "success" | "error";
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: ""
  });

  const [isLoading, setIsLoading] = useState(false);

  const [notification, setNotification] = useState<NotificationState>({
    show: false,
    type: "success",
    message: ""
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    setNotification({
      show: false,
      type: "success",
      message: ""
    });

    try {
      // ENV Backendless
      const APP_ID = process.env.NEXT_PUBLIC_BACKENDLESS_APP_ID;
      const API_KEY = process.env.NEXT_PUBLIC_BACKENDLESS_API_KEY;

      if (!APP_ID || !API_KEY) {
        throw new Error("Backendless ENV belum diset");
      }

      // Kirim ke Backendless
      const response = await fetch(
        `https://api.backendless.com/${APP_ID}/${API_KEY}/data/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
            createdAt: new Date().toISOString()
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("Backendless error response:", errorData);
        throw new Error(`Gagal mengirim data: ${response.status}`);
      }

      await response.json();

      // SUCCESS
      setNotification({
        show: true,
        type: "success",
        message: "Pesan berhasil dikirim ! Terima kasih sudah menghubungi saya."
      });

      setFormData({
        name: "",
        email: "",
        message: ""
      });
    } catch (error) {
      console.error("Full error:", error);
      
      setNotification({
        show: true,
        type: "error",
        message: error instanceof Error 
          ? `Error: ${error.message}` 
          : "Gagal mengirim pesan. Cek koneksi Backendless."
      });
    } finally {
      setIsLoading(false);

      setTimeout(() => {
        setNotification((prev) => ({
          ...prev,
          show: false
        }));
      }, 5000);
    }
  };

  return (
    <section 
      id="contact" 
      className="relative py-20 px-6 z-10 bg-gradient-to-b from-slate-950 via-blue-950 to-slate-900"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* TITLE */}
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-2 text-white"
        >
          Contact Me
        </motion.h2>
        
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-slate-400 mb-10"
        >
          Have a project in mind? Let&apos;s talk.
        </motion.p>

        {/* FORM */}
        <motion.form
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="max-w-md mx-auto bg-slate-900/60 backdrop-blur-md p-8 rounded-2xl border border-cyan-500/20 shadow-2xl shadow-blue-900/40 space-y-5"
        >
          {/* NOTIFICATION - AnimatePresence untuk exit animation */}
          <AnimatePresence mode="wait">
            {notification.show && (
              <motion.div
                key={notification.type}
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                className={`p-4 rounded-xl flex items-center gap-3 text-sm font-medium border ${
                  notification.type === "success"
                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30 shadow-lg shadow-emerald-500/10"
                    : "bg-rose-500/15 text-rose-300 border-rose-500/30 shadow-lg shadow-rose-500/10"
                }`}
              >
                {notification.type === "success" ? (
                  <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                ) : (
                  <FaExclamationCircle className="text-rose-400 flex-shrink-0" />
                )}
                <span>{notification.message}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* NAME */}
          <div className="relative group">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              disabled={isLoading}
              className="w-full p-4 rounded-xl bg-slate-800/80 text-white placeholder-slate-500 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 disabled:opacity-60"
            />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
          </div>

          {/* EMAIL */}
          <div className="relative group">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              disabled={isLoading}
              className="w-full p-4 rounded-xl bg-slate-800/80 text-white placeholder-slate-500 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 disabled:opacity-60"
            />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
          </div>

          {/* MESSAGE */}
          <div className="relative group">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={5}
              required
              disabled={isLoading}
              className="w-full p-4 rounded-xl bg-slate-800/80 text-white placeholder-slate-500 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 resize-none disabled:opacity-60"
            />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:from-slate-700 disabled:to-slate-600 disabled:cursor-not-allowed transition-all duration-300 py-4 rounded-xl text-white font-semibold flex items-center justify-center gap-3 shadow-lg shadow-blue-500/30 hover:shadow-cyan-400/40 hover:scale-[1.02] active:scale-[0.98]"
          >
            {isLoading ? (
              <>
                <FaSpinner className="animate-spin text-lg" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <FaPaperPlane className="text-lg" />
              </>
            )}
          </button>
        </motion.form>

        {/* SOCIAL LINKS */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center gap-5 mt-12"
        >
          <a
            href="mailto:fatih.afifurrahman@gmail.com?subject=Halo%20Fatih%20-%20Pertanyaan%20Proyek&body=Halo%20Fatih,%0A%0ASaya%20tertarik%20dengan%20layanan%20Anda.%20Bisa%20kita%20diskusi%20lebih%20lanjut?%0A%0ATerima%20kasih"
            className="group relative bg-slate-900/60 backdrop-blur-sm p-4 rounded-2xl border border-cyan-500/20 text-cyan-400 hover:text-white hover:border-cyan-400 hover:bg-gradient-to-br hover:from-cyan-500/20 hover:to-blue-500/20 hover:scale-110 hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300"
            aria-label="Email"
          >
            <FaEnvelope className="text-2xl group-hover:scale-110 transition-transform" />
          </a>

          <a
            href="https://wa.me/6285714671790"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-slate-900/60 backdrop-blur-sm p-4 rounded-2xl border border-cyan-500/20 text-cyan-400 hover:text-white hover:border-cyan-400 hover:bg-gradient-to-br hover:from-cyan-500/20 hover:to-blue-500/20 hover:scale-110 hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300"
            aria-label="WhatsApp"
          >
            <FaWhatsapp className="text-2xl group-hover:scale-110 transition-transform" />
          </a>

          <a
            href="https://www.linkedin.com/in/fatih-afifurrahman-7056b6331"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-slate-900/60 backdrop-blur-sm p-4 rounded-2xl border border-cyan-500/20 text-cyan-400 hover:text-white hover:border-cyan-400 hover:bg-gradient-to-br hover:from-cyan-500/20 hover:to-blue-500/20 hover:scale-110 hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="text-2xl group-hover:scale-110 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}