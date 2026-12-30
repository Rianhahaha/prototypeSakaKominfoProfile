import Image from "next/image";
import KridaCard from "./component/kridaCard";

const KRIDA_ITEMS = [
  {
    title: "Multimedia",
    img: "/home/mulmed.svg",
    description:
      "Berfokus pada pembuatan konten digital, desain grafis, fotografi, dan videografi.",
  },
  {
    title: "Telematika",
    img: "/home/tele.svg",
    description:
      "Mendalami jaringan komputer, perangkat lunak, dan sistem informasi.",
  },
  {
    title: "Kehumasan",
    img: "/home/broadcast.svg",
    description:
      "Berperan dalam publikasi, penulisan berita, dan pengelolaan media sosial.",
  },
];

export default function Krida() {
  return (
    <section
      id="krida"
      className="relative overflow-hidden bg-gradient-to-b from-[#020A18] to-black py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center"
      >
        <Image
          src="/bg.png"
          alt=""
          width={1200}
          height={798}
          className="w-[70rem] max-w-none opacity-[0.12]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-Warp text-[2.25rem] leading-tight text-main sm:text-5xl lg:text-[3.25rem]">
            Krida
          </h2>
          <p className="mt-4 font-Neon text-base leading-relaxed text-white/75 sm:text-lg">
            Dalam pelaksanaannya, anggota Saka Kominfo Sleman berada di bawah
            naungan Kwartir Cabang Gerakan Pramuka Sleman, dengan tiga krida
            utama sebagai bidang pengembangan keahlian, yaitu:
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-6 lg:mt-16 lg:gap-7">
          {KRIDA_ITEMS.map((item, index) => (
            <div
              key={item.title}
              className={`w-full max-w-[400px] md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.167rem)] ${
                index === 1 ? "lg:mt-10" : ""
              }`}
            >
              <KridaCard
                title={item.title}
                img={item.img}
                description={item.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
