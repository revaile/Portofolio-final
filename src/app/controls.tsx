"use client";
import { useState, useEffect } from "react";
import {
  Download,
  Moon,
  Sun,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from "lucide-react";

export function Header({ en }: { en: boolean }) {
  const [dark, theme] = useState(false);
  useEffect(() => {
    theme(localStorage.theme === "dark");
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <header>
      <nav
        className="wrap bar"
        aria-label={en ? "Main navigation" : "Navigasi utama"}
      >
        <a className="brand" href="#home">
          Ade Ripaldi Nuralim
        </a>
        <div className="preferences">
          <div
            className="languages"
            role="group"
            aria-label={en ? "Language" : "Bahasa"}
          >
            <a
              href="/"
              hrefLang="en"
              lang="en"
              aria-label="English"
              aria-current={en ? "page" : undefined}
            >
              EN
            </a>
            <a
              href="/id"
              hrefLang="id"
              lang="id"
              aria-label="Bahasa Indonesia"
              aria-current={!en ? "page" : undefined}
            >
              ID
            </a>
          </div>
          <button
            aria-label={en ? "Toggle theme" : "Ganti tema"}
            aria-pressed={dark}
            onClick={() => {
              localStorage.theme = dark ? "light" : "dark";
              theme(!dark);
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
        <a className="resume" href="/Ade-Ripaldi-Nuralim-CV.pdf" download>
          <Download /> Resume
        </a>
        <a
          className="pill"
          href="https://www.linkedin.com/in/aderipaldi/"
          target="_blank"
          rel="noreferrer"
        >
          Let’s Connect <ArrowUpRight />
        </a>
      </nav>
    </header>
  );
}

const email = "ripaldinuralim@gmail.com";

export function Contact({ en }: { en: boolean }) {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(en ? "Email copied" : "Email disalin");
    } catch {
      setStatus(
        en
          ? "Please copy the email address manually."
          : "Silakan salin alamat email secara manual.",
      );
    }
  }
  return (
    <section id="contact">
      <h2>
        {en ? "Get in touch" : "Mari bekerja sama"}
        <span>.</span>
      </h2>
      <p>
        {en
          ? "I’m open to collaborations and roles in mobile development, web development, and machine learning."
          : "Saya terbuka untuk kolaborasi dan peluang kerja di bidang pengembangan aplikasi mobile, web, dan machine learning."}
      </p>
      <div className="contact-layout">
        <div className="channels">
          <div className="contact-panel">
            <h3>{en ? "Direct email" : "Email langsung"}</h3>
            <div className="address">
              {email}
              <button
                type="button"
                aria-label={en ? "Copy email address" : "Salin alamat email"}
                onClick={copyEmail}
                onBlur={() => setStatus("")}
              >
                {status === (en ? "Email copied" : "Email disalin") ? (
                  <Check />
                ) : (
                  <Copy />
                )}
              </button>
            </div>
            <div role="status">{status}</div>
            <a className="pill primary" href={"mailto:" + email}>
              <Mail />
              {en ? "Email me directly" : "Kirim email langsung"}
            </a>
          </div>
          <div className="profiles">
            <a
              href="https://www.linkedin.com/in/aderipaldi/"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="3"
                  fill="currentColor"
                />
                <path
                  fill="var(--bg)"
                  d="M5 9h3v10H5zm5 0h3v1.4c2-3 6-2 6 2.7V19h-3v-5.4c0-2.6-3-2.6-3 0V19h-3z"
                />
                <circle cx="6.5" cy="6" r="1.6" fill="var(--bg)" />
              </svg>
              <div>
                <div>LinkedIn</div>Ade Ripaldi Nuralim
              </div>
            </a>
            <a
              href="https://github.com/revaile"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M12 1a11 11 0 0 0-3.5 21.43c.55.1.75-.24.75-.53v-2.06c-3.06.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.6-1.22-1.6-1-.68.07-.67.07-.67 1.1.08 1.69 1.14 1.69 1.14.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.48-2.45-.28-5.02-1.22-5.02-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.03 1.13a10.5 10.5 0 0 1 5.52 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.71.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.02c0 .29.2.64.76.53A11 11 0 0 0 12 1Z" />
              </svg>
              <div>
                <div>GitHub</div>revaile
              </div>
            </a>
          </div>
        </div>
        <ContactForm en={en} />
      </div>
    </section>
  );
}
function ContactForm({ en }: { en: boolean }) {
  return (
    <form
      className="contact-panel"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        location.href =
          "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent(
            (en ? "Message from " : "Pesan dari ") + data.get("name"),
          ) +
          "&body=" +
          encodeURIComponent(
            data.get("message") +
              "\n\n" +
              data.get("name") +
              "\n" +
              data.get("email"),
          );
      }}
    >
      <h3>{en ? "Send a message" : "Kirim pesan"}</h3>
      <p>
        {en
          ? "Fill in the form, then send your message from your email app."
          : "Isi formulir ini, lalu kirim pesan dari aplikasi email Anda."}
      </p>
      <div className="fields">
        <label>
          {en ? "Your name" : "Nama Anda"}
          <input
            required
            name="name"
            autoComplete="name"
            placeholder={en ? "Full name" : "Nama lengkap"}
          />
        </label>
        <label>
          Email
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            placeholder="email@domain.com"
          />
        </label>
      </div>
      <label>
        {en ? "Message" : "Pesan"}
        <textarea
          required
          name="message"
          placeholder={
            en
              ? "Tell me about your project or collaboration idea..."
              : "Ceritakan proyek atau ide kolaborasi Anda..."
          }
        />
      </label>
      <button className="pill primary">
        <Send /> {en ? "Open email draft" : "Buka draf email"}
      </button>
    </form>
  );
}
