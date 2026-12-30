import { ArrowDownIcon } from "../icons";
import SmoothScrollLink from "../smooth-scroll-link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] w-full items-end justify-center overflow-hidden bg-black"
    >
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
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
        className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-black"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-20 pt-32 text-center sm:px-8 lg:px-10">
        <h1 className="font-Warp text-[clamp(2.25rem,6.5vw,4rem)] leading-[1.08] tracking-wide text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]">
          SAKA KOMINFO SLEMAN
        </h1>
        <p className="mt-4 max-w-3xl font-Neon  leading-relaxed text-white/90 sm:text-2xl text-lg lg:text-lg">
          "Ikhlas Bakti Bina Mandiri Pandu Bumi dengan Informasi"
        </p>

        <div className="mt-8 flex w-full justify-center sm:mt-10">
          <SmoothScrollLink
            href="#tentang"
            className="hover-transition group inline-flex w-fit items-center justify-center gap-2 rounded-full border-2 border-main bg-black/10 px-7 py-3 font-Warp text-base text-white backdrop-blur-[2px] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:px-10 sm:text-lg"
          >
            Jelajahi lebih lanjut
            <ArrowDownIcon className="hover-transition h-4 w-4 group-hover:translate-y-0.5" />
          </SmoothScrollLink>
        </div>
      </div>
    </section>
  );
}
