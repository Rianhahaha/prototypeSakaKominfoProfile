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

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {KRIDA_ITEMS.map((item, index) => (
            <div
              key={item.title}
              className={`h-full ${
                index === 2
                  ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.625rem)] lg:col-span-1 lg:mx-0 lg:w-auto"
                  : ""
              }`}
            >
              <KridaCard
                number={`0${index + 1}`}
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
