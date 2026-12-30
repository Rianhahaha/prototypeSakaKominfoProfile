import Image from "next/image";

interface KridaCardProps {
  title: string;
  img: string;
  description: string;
}

export default function KridaCard({ title, img, description }: KridaCardProps) {
  return (
    <article className="hover-transition group relative flex h-full min-h-[21rem] w-full flex-col overflow-hidden rounded-[32px] border-2 border-main bg-white/[0.02] p-6 text-left backdrop-blur-sm hover:border-transparent sm:min-h-[23rem] sm:p-7 lg:rounded-[40px] select-none">
      <div
        aria-hidden="true"
        className="hover-transition absolute inset-0 bg-gradient-to-br from-[#0055FF] to-[#00AEFF] opacity-0 group-hover:opacity-100"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex flex-1 items-center justify-center pb-5 pt-2">
          <Image
            src={img}
            alt=""
            width={250}
            height={250}
            className="hover-transition h-32 w-auto object-contain group-hover:-translate-y-1 group-hover:-rotate-3 sm:h-36 lg:h-40 xl:h-44"
          />
        </div>

        <div>
          <h3 className="hover-transition font-Warp text-[1.75rem] leading-tight text-main group-hover:text-white sm:text-[2rem] lg:text-[2.25rem]">
            {title}
          </h3>
          <p className="hover-transition mt-2.5 font-Neon text-sm leading-relaxed text-white/70 group-hover:text-white/95 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
