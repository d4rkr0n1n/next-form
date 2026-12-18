import VibeForm from "./vibe-form";

const STICKERS = [
  { text: "no cap", className: "top-[8%] left-[6%] -rotate-12 bg-[#ffe14d]" },
  { text: "it's giving ✨", className: "top-[18%] right-[7%] rotate-6 bg-[#b8ff5c]" },
  { text: "fr fr", className: "bottom-[14%] left-[8%] rotate-3 bg-[#5ce1ff]" },
  { text: "slay 💅", className: "bottom-[8%] right-[10%] -rotate-6 bg-[#ff5c8a]" },
];

export default function Home() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-dots px-4 py-16">
      {STICKERS.map((s) => (
        <span
          key={s.text}
          aria-hidden
          className={`animate-float pointer-events-none absolute hidden rounded-full border-[3px] border-black px-4 py-2 text-lg font-black text-black shadow-[4px_4px_0_0_#000] lg:block ${s.className}`}
        >
          {s.text}
        </span>
      ))}

      <div className="relative w-full max-w-xl">
        <header className="mb-8 text-center">
          <span className="inline-block rotate-[-3deg] rounded-full border-[3px] border-black bg-[#ffe14d] px-4 py-1 text-sm font-black uppercase tracking-widest text-black shadow-[3px_3px_0_0_#000]">
            ✦ the vibe check ✦
          </span>
          <h1 className="mt-5 text-5xl font-black leading-[0.95] tracking-tight text-black sm:text-6xl">
            hmu,{" "}
            <span className="relative inline-block">
              <span className="relative z-10">bestie</span>
              <span className="absolute inset-x-0 bottom-1 z-0 h-4 -rotate-1 bg-[#ff5c8a]" />
            </span>{" "}
            👋
          </h1>
          <p className="mt-4 text-lg font-medium text-black/70">
            drop ur info below. takes like 10 secs, lowkey.
          </p>
        </header>

        <VibeForm />

        <p className="mt-8 text-center text-sm font-bold text-black/50">
          made with 💖 &amp; next.js
        </p>
      </div>
    </main>
  );
}
