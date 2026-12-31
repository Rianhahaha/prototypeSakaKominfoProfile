import Image from "next/image";

interface KridaCardProps {
  number: string;
  title: string;
  img: string;
  description: string;
}

export default function KridaCard({
  number,
  title,
  img,
  description,
}: KridaCardProps) {
  return (
    <article className="hover-transition group relative flex h-full w-full select-none flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#050D1A]/85 p-6 text-left backdrop-blur-sm hover:-translate-y-1 hover:border-main/70 hover:shadow-[0_24px_60px_-28px_rgba(20,196,255,0.45)] sm:p-7">
      <div
        aria-hidden="true"
        className="hover-transition pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(20,196,255,0.16),_transparent_65%)] opacity-0 group-hover:opacity-100"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="hover-transition flex h-16 w-16 items-center justify-center rounded-2xl border border-main/25 bg-main/[0.08] p-3.5 group-hover:border-main/60 group-hover:bg-main/[0.15]">
            <Image
              src={img}
              alt=""
              width={64}
              height={64}
              className="hover-transition h-9 w-9 object-contain group-hover:scale-110"
            />
          </div>

          <span className="hover-transition font-Warp text-xs uppercase tracking-[0.2em] text-main/60 group-hover:text-main">
            Krida {number}
          </span>
        </div>

        <div className="mt-8">
          <h3 className="hover-transition font-Warp text-2xl leading-tight text-white group-hover:text-main sm:text-[1.65rem]">
            {title}
          </h3>
          <p className="mt-3 font-Neon text-sm leading-relaxed text-white/70 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
