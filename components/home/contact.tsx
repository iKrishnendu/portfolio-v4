"use client";

import Link from "next/link";
import {
  FaEnvelope,
  FaLinkedinIn,
  FaGithub,
  FaPaperPlane,
} from "react-icons/fa";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);
    setStatus(null);

    try {
      await emailjs.sendForm(
        "service_ca0k1op",
        "template_m53b1vz",
        formRef.current,
        "JOTMIUxaYKddTAfz4",
      );
      setStatus("success");
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-4 py-24 flex justify-center"
    >
      <div className="w-full max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Contact Me</h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />

        <p className="mt-6 text-muted-foreground text-lg">
          I’m currently open to full-time roles, internships, and freelance
          work. Feel free to reach out — I usually reply fast.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="mailto:krishnendusahoo.edu@gmail.com"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg
              bg-[#EA4335]/15 text-[#EA4335]
              dark:bg-[#EA4335]/30 dark:text-[#ff9a8f]
              hover:bg-[#EA4335] hover:text-white
              transition-all duration-300"
          >
            <FaEnvelope />
            Email
          </Link>

          <Link
            href="https://www.linkedin.com/in/krishnendusahoo"
            target="_blank"
            className="ml-2 mr-2 px-4 py-2 text-sm font-medium flex items-center gap-2 rounded-lg
              bg-[#0A66C2]/15 text-[#0A66C2]
              dark:bg-[#0A66C2]/30 dark:text-[#7ab8ff]
              hover:bg-[#0A66C2] hover:text-white
              transition-all duration-300"
          >
            <FaLinkedinIn />
            LinkedIn
          </Link>

          <Link
            href="https://github.com/ikrishnendu"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg
              bg-muted text-foreground
              dark:bg-muted/60
              hover:bg-foreground hover:text-background
              transition-all duration-300"
          >
            <FaGithub />
            GitHub
          </Link>
        </div>

        <form
          ref={formRef}
          onSubmit={sendEmail}
          className="mt-12 space-y-4 rounded-2xl border border-border
            bg-background/70 backdrop-blur-md p-6"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              name="from_name"
              type="text"
              required
              placeholder="Your name"
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm
                text-foreground placeholder:text-muted-foreground
                focus:outline-none focus:ring-2 focus:ring-orange-500/40"
            />

            <input
              name="from_email"
              type="email"
              required
              placeholder="Your email"
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm
                text-foreground placeholder:text-muted-foreground
                focus:outline-none focus:ring-2 focus:ring-orange-500/40"
            />
          </div>

          <textarea
            name="message"
            rows={4}
            required
            placeholder="Your message"
            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm
              text-foreground placeholder:text-muted-foreground
              focus:outline-none focus:ring-2 focus:ring-orange-500/40"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto mx-auto inline-flex items-center justify-center gap-2
              px-6 py-3 rounded-lg bg-orange-500 text-white
              hover:bg-orange-600 transition-all duration-300
              disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <FaPaperPlane className="text-sm" />
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="mt-4 text-sm text-green-600">
              Message sent successfully. I’ll get back to you soon.
            </p>
          )}

          {status === "error" && (
            <p className="mt-4 text-sm text-red-500">
              Something went wrong. Please try again later.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
