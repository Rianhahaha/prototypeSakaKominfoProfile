import { ArrowDownIcon } from "../icons";
import SmoothScrollLink from "../smooth-scroll-link";

const HERO_HIGHLIGHTS = [
  {
    label: "3 Krida Utama",
    value: "Multimedia, Telematika, Kehumasan",
  },
  {
    label: "Binaan Resmi",
    value: "Diskominfo Kabupaten Sleman",
  },
  {
    label: "Aktif Sejak 2019",
    value: "Kwarcab Pramuka Sleman",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-black"
    >
      <video
        className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover opacity-60 blur-[3px]"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/home/bumper.mp4" type="video/mp4" />
      </video>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[70%] bg-gradient-to-b from-black via-black/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/45 to-black"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-16 pt-28 text-center sm:px-8 sm:pt-32 lg:px-10">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-main/30 bg-black/45 px-4 py-2 font-Warp text-[0.65rem] uppercase tracking-[0.16em] text-white/90 backdrop-blur-md sm:text-xs">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-main shadow-[0_0_10px_rgba(20,196,255,0.9)]"
          />
          Satuan Karya Pramuka • Diskominfo Sleman
        </div>

        <h1 className="mt-6 font-Warp text-[clamp(2.25rem,6.5vw,4.25rem)] leading-[1.06] tracking-wide text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
          SAKA KOMINFO <span className="text-main">SLEMAN</span>
        </h1>

        <p className="mt-4 max-w-2xl font-Neon text-base italic leading-relaxed text-main/95 sm:text-xl">
          “Ikhlas Bakti Bina Mandiri Pandu Bumi dengan Informasi”
        </p>

        <p className="mt-3 max-w-2xl font-Neon text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg">
          Wadah pembinaan Pramuka Penegak dan Pandega di Kabupaten Sleman dalam
          bidang komunikasi, informasi, dan teknologi digital.
        </p>

        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:mt-9 sm:flex-row sm:gap-4">
          <SmoothScrollLink
            href="#tentang"
            className="hover-transition group inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full border-2 border-main bg-main px-7 py-3 font-Warp text-sm text-background hover:bg-transparent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto sm:px-8 sm:text-base"
          >
            Jelajahi lebih lanjut
            <ArrowDownIcon className="hover-transition h-4 w-4 group-hover:translate-y-0.5" />
          </SmoothScrollLink>

          <SmoothScrollLink
            href="#krida"
            className="hover-transition inline-flex w-full max-w-xs items-center justify-center rounded-full border border-white/25 bg-black/40 px-7 py-3 font-Warp text-sm text-white backdrop-blur-md hover:border-main hover:bg-main/15 hover:text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto sm:px-8 sm:text-base"
          >
            Kenali 3 Krida
          </SmoothScrollLink>
        </div>

        <div className="mt-12 grid w-full max-w-3xl grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-center backdrop-blur-md"
            >
              <p className="font-Warp text-xs uppercase tracking-[0.14em] text-main">
                {item.label}
              </p>
              <p className="mt-1 font-Neon text-xs text-white/75 sm:text-sm">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
