import Hero from "./_components/home/hero";
import About from "./_components/home/about";
import Krida from "./_components/home/krida";
import Berita from "./_components/home/berita";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Krida />
      <Berita />
      <footer className="border-t border-white/10 bg-black py-7">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-5 text-center font-Neon text-sm text-white/45 sm:flex-row sm:px-8 sm:text-left lg:px-12">
          <p>&copy; {new Date().getFullYear()} Saka Kominfo Sleman.</p>
          <p className="font-Warp text-[0.65rem] uppercase tracking-[0.16em] text-white/35">
            Ikhlas Bakti Bina Mandiri Pandu Bumi dengan Informasi
          </p>
        </div>
      </footer>
    </>
  );
}
