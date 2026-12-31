"use client";

// External news thumbnails are served directly from WordPress without Next.js image optimization.
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import Image from "next/image";
import { fetchLatestNews, NEWS_SITE_URL, type NewsItem } from "@/lib/news";
import { ExternalLinkIcon } from "../icons";

type LoadState =
  | { status: "loading"; items: NewsItem[] }
  | { status: "success"; items: NewsItem[] }
  | { status: "error"; items: NewsItem[] };

export default function Berita() {
  const [state, setState] = useState<LoadState>({
    status: "loading",
    items: [],
  });

  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    fetchLatestNews(controller.signal)
      .then((items) => {
        if (isActive) setState({ status: "success", items });
      })
      .catch(() => {
        if (isActive) setState({ status: "error", items: [] });
      })
      .finally(() => window.clearTimeout(timeoutId));

    return () => {
      isActive = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return (
    <section
      id="berita"
      aria-labelledby="berita-heading"
      className="relative overflow-hidden bg-gradient-to-b from-black to-[#020A18] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-main/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-3xl">
            <p className="font-Warp text-xs uppercase tracking-[0.28em] text-main/80 sm:text-sm">
              Berita &amp; Publikasi
            </p>
            <h2
              id="berita-heading"
              className="mt-3 font-Warp text-[2.25rem] leading-[1.1] text-white sm:text-5xl lg:text-[3.25rem]"
            >
              Kabar Terbaru{" "}
              <span className="text-main sm:block">Saka Kominfo Sleman</span>
            </h2>
            <p className="mt-4 font-Neon text-base leading-relaxed text-white/75 sm:text-lg">
              Melalui berbagai kegiatan pelatihan, pengabdian masyarakat, dan
              publikasi informasi, Saka Kominfo Sleman berkomitmen untuk
              membentuk generasi muda yang melek digital, kreatif, dan
              bertanggung jawab dalam menggunakan teknologi informasi.
            </p>
          </div>

          <a
            href={NEWS_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-transition inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full border border-main/40 bg-main/[0.08] px-5 py-2.5 font-Warp text-xs uppercase tracking-[0.12em] text-main hover:border-main hover:bg-main hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:text-sm"
          >
            Lihat semua berita
            <ExternalLinkIcon className="h-4 w-4" />
            <span className="sr-only">(membuka tab baru)</span>
          </a>
        </div>

        <div
          className="mt-10 lg:mt-12"
          aria-live="polite"
          aria-busy={state.status === "loading"}
        >
          {state.status === "loading" && <NewsSkeleton />}
          {state.status === "error" && <NewsFallback />}
          {state.status === "success" && (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {state.items.map((item, index) => (
                <div
                  key={item.id || item.link}
                  className={`h-full ${
                    state.items.length === 3 && index === 2
                      ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.625rem)] lg:col-span-1 lg:mx-0 lg:w-auto"
                      : ""
                  }`}
                >
                  <NewsCard item={item} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#06182B] via-[#020A18] to-black p-6 sm:mt-14 sm:p-9 lg:mt-16 lg:p-12">
          <Image
            src="/bg.png"
            alt=""
            aria-hidden="true"
            width={1200}
            height={798}
            className="pointer-events-none absolute -right-24 top-1/2 w-[38rem] max-w-none -translate-y-1/2 opacity-20"
          />

          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-3xl">
              <p className="font-Warp text-xs uppercase tracking-[0.24em] text-main/80 sm:text-sm">
                Semangat Kami
              </p>
              <p className="mt-3 font-Neon text-base leading-relaxed text-white/85 sm:text-lg lg:text-xl">
                Dengan semangat{" "}
                <span className="text-main">
                  “Ikhlas Bakti Bina Mandiri Pandu Bumi dengan Informasi”
                </span>
                , kami terus berupaya mendukung terwujudnya Gerakan Pramuka
                yang adaptif terhadap perkembangan zaman serta mendukung visi
                Kabupaten Sleman menuju masyarakat informatif dan inovatif.
              </p>
            </div>

            <a
              href={NEWS_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-transition group inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full border-2 border-main bg-main px-6 py-3 font-Warp text-sm text-background hover:bg-transparent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-7 sm:text-base"
            >
              Jelajahi Berita
              <ExternalLinkIcon className="hover-transition h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">(membuka tab baru)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsSkeleton() {
  return (
    <div role="status" aria-label="Memuat berita terbaru">
      <span className="sr-only">Memuat berita terbaru...</span>
      <div aria-hidden="true" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className={`${
              item === 2
                ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.625rem)] lg:col-span-1 lg:mx-0 lg:w-auto"
                : ""
            }`}
          >
            <div className="h-full overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03]">
              <div className="aspect-[16/10] animate-pulse bg-white/[0.06]" />
              <div className="space-y-3 p-5 sm:p-6">
                <div className="h-3 w-24 animate-pulse rounded-full bg-white/[0.08]" />
                <div className="h-5 w-full animate-pulse rounded-full bg-white/[0.08]" />
                <div className="h-5 w-4/5 animate-pulse rounded-full bg-white/[0.08]" />
                <div className="h-3 w-full animate-pulse rounded-full bg-white/[0.06]" />
                <div className="h-3 w-2/3 animate-pulse rounded-full bg-white/[0.06]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsFallback() {
  return (
    <div className="flex flex-col gap-5 rounded-[28px] border border-main/30 bg-[#020A18]/80 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <p className="font-Neon text-base leading-relaxed text-white/75">
        Kabar terbaru belum dapat dimuat saat ini. Kamu tetap dapat membaca
        publikasi terbaru langsung di situs Berita Saka Kominfo Sleman.
      </p>
      <a
        href={NEWS_SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="hover-transition inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full border-2 border-main px-6 py-3 font-Warp text-sm text-white hover:bg-main hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-base"
      >
        Buka Situs Berita
        <ExternalLinkIcon className="h-4 w-4" />
        <span className="sr-only">(membuka tab baru)</span>
      </a>
    </div>
  );
}

function NewsCard({ item }: { item: NewsItem }) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageSrc = imageFailed ? null : item.image;

  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="hover-transition group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#050D1A]/85 hover:-translate-y-1 hover:border-main/70 hover:shadow-[0_24px_60px_-28px_rgba(20,196,255,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#020A18]">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="hover-transition h-full w-full object-cover group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(20,196,255,0.18),_transparent_65%)]"
          >
            <Image
              src="/logo.png"
              alt=""
              width={346}
              height={329}
              className="w-20 opacity-80 sm:w-24"
            />
          </div>
        )}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#050D1A] via-[#050D1A]/30 to-transparent"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <time
          dateTime={item.publishedAt}
          className="font-Warp text-[0.7rem] uppercase tracking-[0.16em] text-main/90"
        >
          {item.publishedLabel}
        </time>
        <h3 className="hover-transition mt-2.5 line-clamp-3 font-Warp text-lg leading-snug text-white group-hover:text-main sm:text-xl">
          {item.title}
        </h3>
        <p className="mt-3 line-clamp-3 font-Neon text-sm leading-relaxed text-white/65">
          {item.excerpt}
        </p>
        <span className="hover-transition mt-auto inline-flex items-center gap-1.5 pt-5 font-Warp text-[0.7rem] uppercase tracking-[0.16em] text-main group-hover:text-white">
          Baca selengkapnya
          <ExternalLinkIcon className="h-3.5 w-3.5" />
        </span>
        <span className="sr-only">(membuka tab baru)</span>
      </div>
    </a>
  );
}
