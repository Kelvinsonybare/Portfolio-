import Image from "next/image";

/** The card shown on both sides of the design / code slider. */
export function ProfileCard() {
  return (
    <div className="w-[min(22rem,100%)] rounded-[1.75rem] bg-white p-5 text-[#0d1b2a] shadow-2xl">
      <div className="flex items-center gap-3">
        <Image src="/images/kelvin-avatar.webp" alt="" width={56} height={62} className="rounded-full bg-[#d6e7f8]" />
        <div>
          <p className="font-semibold">Kelvin Sonybare</p>
          <p className="text-sm text-[#4f5b69]">Product Designer, Lagos</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center">
        {[["6+", "years"], ["+60%", "revenue"], ["3", "live apps"]].map(([v, l]) => (
          <div key={l} className="rounded-2xl bg-[#e9ecef] py-3">
            <p className="text-xl font-bold">{v}</p>
            <p className="text-xs text-[#4f5b69]">{l}</p>
          </div>
        ))}
      </div>
      <a href="/contact" className="mt-5 flex h-11 items-center justify-center rounded-full bg-[#0a6fc7] font-medium text-white">
        Start a conversation
      </a>
    </div>
  );
}
