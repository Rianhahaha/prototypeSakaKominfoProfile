import Image from "next/image";
import SmoothScrollLink from "./smooth-scroll-link";
import { ExternalLinkIcon } from "./icons";
import { NEWS_SITE_URL } from "@/lib/news";

const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.681116123604!2d110.35312807455279!3d-7.717323176460159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a592d5148be73%3A0xce94337da2a27edc!2sSekretariat%20Saka%20Kominfo%20Sleman!5e0!3m2!1sid!2sid!4v1798689127070!5m2!1sid!2sid";

const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Sekretariat+Saka+Kominfo+Sleman";

const QUICK_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#tentang", label: "Tentang Kami" },
  { href: "#krida", label: "Krida" },
  { href: "#berita", label: "Kabar Terbaru" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#020A18] to-black pt-16 pb-8 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-main/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.75fr_1.15fr] lg:gap-12">
          <div>
            <SmoothScrollLink
              href="#home"
              className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-4 focus-visible:ring-offset-black"
            >
              <Image
                src="/logo.png"
                alt="Logo Saka Kominfo Sleman"
                width={346}
                height={329}
                className="h-12 w-auto"
              />
              <div>
                <p className="font-Warp text-base uppercase tracking-[0.1em] text-white">
                  Saka Kominfo Sleman
                </p>
                <p className="font-Neon text-xs text-main/90">
                  Diskominfo Kabupaten Sleman
                </p>
              </div>
            </SmoothScrollLink>

            <p className="mt-5 max-w-md font-Neon text-sm leading-relaxed text-white/70 sm:text-base">
              Wadah pembinaan Pramuka Penegak dan Pandega di wilayah Sleman
              dalam bidang komunikasi, informasi, dan teknologi digital.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href="https://www.instagram.com/sakakominfosleman/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-transition group inline-flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white/80 hover:border-main/60 hover:bg-main/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-main" />
                <span className="font-Neon">@sakakominfosleman</span>
                <ExternalLinkIcon className="h-3.5 w-3.5 text-white/40 group-hover:text-main" />
              </a>

              <a
                href="mailto:sakakominfosleman@gmail.com"
                className="hover-transition group inline-flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white/80 hover:border-main/60 hover:bg-main/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main"
              >
                <MailIcon className="h-4 w-4 shrink-0 text-main" />
                <span className="font-Neon break-all">
                  sakakominfosleman@gmail.com
                </span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-Warp text-xs uppercase tracking-[0.22em] text-main">
              Navigasi
            </h2>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <SmoothScrollLink
                    href={link.href}
                    className="hover-transition inline-flex items-center font-Neon text-sm text-white/70 hover:text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main sm:text-base"
                  >
                    {link.label}
                  </SmoothScrollLink>
                </li>
              ))}
              <li>
                <a
                  href={NEWS_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-transition inline-flex items-center gap-1.5 font-Neon text-sm text-white/70 hover:text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main sm:text-base"
                >
                  Portal Berita
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                  <span className="sr-only">(membuka tab baru)</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-Warp text-xs uppercase tracking-[0.22em] text-main">
                Lokasi Sekretariat
              </h2>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-transition inline-flex items-center gap-1 font-Warp text-[0.7rem] uppercase tracking-[0.14em] text-white/60 hover:text-main"
              >
                Buka Maps
                <ExternalLinkIcon className="h-3 w-3" />
              </a>
            </div>

            <p className="mt-3 font-Neon text-sm leading-relaxed text-white/70">
              Gedung Dinas Komunikasi dan Informatika Kabupaten Sleman, Jl.
              Parasamya, Beran, Tridadi, Kec. Sleman, Kabupaten Sleman, DI
              Yogyakarta 55511.
            </p>

            <div className="mt-4 overflow-hidden rounded-[24px] border border-white/10 bg-[#050D1A]/85 p-2 shadow-[0_20px_50px_-28px_rgba(20,196,255,0.3)]">
              <iframe
                title="Peta Lokasi Sekretariat Saka Kominfo Sleman"
                src={MAPS_EMBED_URL}
                className="h-60 w-full rounded-[16px] border-0 sm:h-64"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-center font-Neon text-sm text-white/45 sm:flex-row sm:text-left">
          <p>
            &copy; Krida Telematika Saka Kominfo Sleman 2022 -{" "}
            {new Date().getFullYear()}
          </p>
          <p className="font-Warp text-[0.65rem] uppercase tracking-[0.16em] text-white/35">
            Ikhlas Bakti Bina Mandiri Pandu Bumi dengan Informasi
          </p>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
