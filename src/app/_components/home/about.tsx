import Image from "next/image";

export default function About() {
  return (
    <section
      id="tentang"
      className="relative overflow-hidden bg-gradient-to-b from-black to-[#020A18] py-20 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_14rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_16rem_minmax(0,1fr)] xl:gap-12">
          <div className="text-left lg:text-right">
            <h2 className="font-Warp text-[2.25rem] leading-[1.1] text-main sm:text-5xl lg:text-[3.25rem]">
              Tentang Kami
            </h2>
            <div className="mt-5 space-y-4 font-Neon text-base leading-relaxed text-white/75 sm:text-[1.05rem] xl:text-lg">
              <p>
                Saka Kominfo Sleman merupakan Satuan Karya Pramuka yang berada
                di bawah binaan Dinas Komunikasi dan Informatika (Diskominfo)
                Kabupaten Sleman.
              </p>
              <p>
                Saka ini menjadi wadah pembinaan bagi Pramuka Penegak dan
                Pandega di wilayah Sleman yang memiliki minat dan bakat dalam
                bidang komunikasi, informasi, dan teknologi digital.
              </p>
            </div>
          </div>

          <div className="flex justify-center lg:justify-self-center">
            <div className="relative flex aspect-square w-full items-center justify-center sm:w-52 lg:w-full lg:max-w-[15rem] xl:max-w-[17rem]">
              <Image
                src="/bg.png"
                alt=""
                aria-hidden="true"
                width={1200}
                height={798}
                className="pointer-events-none absolute left-1/2 top-1/2 w-[150%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-80"
              />
              <Image
                src="/logo.png"
                alt="Logo Saka Kominfo Sleman"
                width={346}
                height={329}
                className="relative z-10 w-full max-w-[9.75rem] drop-shadow-[0_12px_30px_rgba(20,196,255,0.2)]"
              />
            </div>
          </div>

          <div className="text-left">
            <h2 className="font-Warp text-[2.25rem] leading-[1.1] text-main sm:text-5xl lg:text-[3.25rem]">
              Sejarah Kami
            </h2>
            <p className="mt-5 font-Neon text-base leading-relaxed text-white/75 sm:text-[1.05rem] xl:text-lg">
              Digagas saat Kemah Bakti Racana (Kembara) #2 pada 8 Oktober 2018,
              Saka Kominfo Sleman resmi dibentuk pada 2019 di bawah kepemimpinan
              Riyan Dwiki Rusdianto. Seiring perkembangannya, pada 3 September
              2020 dilakukan Pergantian Antar Waktu (PAW) kepada Aris Novita
              guna memperkuat peran kader digital bagi Kabupaten Sleman. Kini,
              Saka Kominfo Sleman terus aktif berinovasi dan bersinergi mencetak
              generasi muda yang cakap digital serta siap mengabdi bagi
              masyarakat.
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-main/30 bg-main/[0.06] px-4 py-2 font-Warp text-[0.7rem] uppercase tracking-[0.12em] text-white/80 sm:text-xs">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-main shadow-[0_0_10px_rgba(20,196,255,0.8)]"
              />
              Digagas 8 Oktober 2018
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
