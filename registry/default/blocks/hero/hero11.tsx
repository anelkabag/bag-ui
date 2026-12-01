"use client";

import Image from "next/image";

const Sparkles = ({ fill, size = 16, className = "" }: { fill: string; size?: number; className?: string }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill={fill}>
    <path d="M10 1c.3 2.4 1.6 3.7 4 4-2.4.3-3.7 1.6-4 4-.3-2.4-1.6-3.7-4-4 2.4-.3 3.7-1.6 4-4zM4.5 8c.2 1.6 1 2.4 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.1 2.3-.9 2.5-2.5z" />
  </svg>
);

const FLOAT =
  "absolute z-[4] flex items-center rounded-full border border-[#2b2b2b] bg-[#141414] text-[14.5px] shadow-[0_10px_30px_rgba(0,0,0,.55),inset_0_1px_0_rgba(255,255,255,.05)] max-[1100px]:hidden";

const LOGOS = [
  {
    name: "StackEd Lab",
    icon: (
      <svg className="flex-none" width="30" height="30" viewBox="0 0 30 30" fill="currentColor">
        <path d="M4 8 15 3l11 5-11 5zM4 15l11 5 11-5v4l-11 5-11-5z" />
      </svg>
    ),
  },
  {
    name: "Powersurge",
    icon: (
      <svg className="flex-none" width="34" height="34" viewBox="0 0 34 34">
        <rect x="2" y="3" width="30" height="28" rx="6" fill="currentColor" />
        <rect x="7" y="8" width="9" height="18" rx="2" fill="#000" />
      </svg>
    ),
  },
  {
    name: "Warpspeed",
    icon: (
      <svg className="flex-none" width="46" height="28" viewBox="0 0 46 28" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round">
        <path d="M14 6H10a8 8 0 0 0 0 16h8l10-16h8a8 8 0 0 1 0 16h-4" />
      </svg>
    ),
  },
  {
    name: "Leapyear",
    icon: (
      <svg className="flex-none" width="32" height="32" viewBox="0 0 32 32" fill="currentColor">
        <path d="M2 4h9v7h7v7h-7v10H2z" />
        <path d="M15 4h8l7 7v4h-8V11h-7z" />
        <path d="M20 20h10v8H20z" />
      </svg>
    ),
  },
  {
    name: "Easybase",
    icon: (
      <svg className="flex-none" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
        <path d="M16 4a12 12 0 1 1-11.3 8" />
        <path d="M8 7.5 5 4" />
      </svg>
    ),
  },
];

export default function CopilotHero() {
  return (
    <section className="relative isolate overflow-hidden bg-black font-['Inter',system-ui,sans-serif] text-white antialiased [line-height:normal]">
      <div className="relative mx-auto h-[1024px] max-w-[1440px] max-[1100px]:h-auto max-[1100px]:pb-[60px]">
        {/* ---------- SPHERE ---------- */}
        <div className="absolute left-1/2 top-[-974px] z-0 -ml-[837px] h-[1674px] w-[1674px] rounded-full shadow-[0_0_30px_rgba(220,85,54,.22)] [background:linear-gradient(180deg,#000_0%,rgba(0,0,0,.92)_55%,rgba(0,0,0,.62)_68%,rgba(0,0,0,.2)_78%,transparent_86%),radial-gradient(circle_closest-side,#000_0%,#000_52%,#1e0906_68%,#451710_80%,#8a2e1e_90%,#c4452f_96%,#cf503a_100%)]" />

        {/* ---------- NAV ---------- */}
        <header className="relative z-[5] flex h-[110px] items-center pl-[118px] pr-[120px] max-[1100px]:px-5">
          <a href="#" className="flex items-center gap-[9px] text-[22px] font-medium tracking-[-.5px]">
            <Image src="/logoW.png" alt="BagUi" width={28} height={28} className="h-7 w-7 object-contain" />
            BagUi
          </a>
          <nav className="ml-[60px] flex gap-[27px] text-[16.5px] text-[#d9d9d9] max-[1100px]:hidden">
            {["Product", "Resources", "Docs", "Pricing"].map((l) => (
              <a key={l} href="#" className="transition-colors duration-200 hover:text-white">
                {l}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-[26px] text-[15px] text-[#e6e6e6]">
            <a href="#">Sign in</a>
            <a href="#" className="inline-flex h-11 items-center rounded-full border border-[#2c2c2c] bg-[#1f1f1f] px-[18px] text-[15px] text-[#f2f2f2] transition-colors duration-200 hover:bg-[#232323]">
              Get started
            </a>
          </div>
        </header>

        {/* ---------- COPY ---------- */}
        <div className="relative z-[4] pt-24 text-center max-[1100px]:px-4 max-[1100px]:pt-[60px]">
          <div className="inline-flex items-center gap-[13px] text-[20px] font-medium tracking-[-.2px] text-[#f5ece9]">
            <i className="h-[27px] w-[27px] rounded-full border-[3px] border-[#e2553b] bg-[#2a0d08] shadow-[0_0_12px_rgba(226,85,59,.45)]" />
            Copilots
          </div>
          <h1 className="mt-7 text-[69px] font-semibold leading-[77px] tracking-[-2.2px] max-[1100px]:text-[42px] max-[1100px]:leading-[50px] max-[1100px]:tracking-[-1.2px]">
            <span className="block text-[#f6ebe7]">Build Agentic AI</span>
            <span className="inline-block bg-[linear-gradient(90deg,#f7cdbf_0%,#f9ddd3_50%,#f4c3b3_100%)] bg-clip-text px-[3px] text-transparent">
              with drag and drop
            </span>
          </h1>
          <p className="mx-auto mt-[31px] text-[22px] leading-[31px] tracking-[-.3px] text-[rgba(255,222,212,.72)] max-[1100px]:text-[17px] max-[1100px]:leading-[26px] max-[1100px]:[&_br]:hidden">
            Visually orchestrate workflows, connect tools, and deploy AI
            <br />
            agents without writing a single line of code
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-[41px] flex h-12 w-[358px] items-center rounded-full bg-[rgba(40,10,6,.45)] shadow-[inset_0_0_0_1px_rgba(255,140,110,.08)] max-[1100px]:w-full max-[1100px]:max-w-[358px]"
          >
            <input
              type="email"
              placeholder="Email here"
              className="h-full min-w-0 flex-1 bg-transparent px-[18px] text-[14px] text-white outline-none placeholder:text-[rgba(255,215,200,.45)]"
            />
            <button
              type="submit"
              className="h-12 cursor-pointer rounded-full bg-white px-[19px] text-[16px] font-medium text-[#111] shadow-[0_4px_18px_rgba(0,0,0,.25)] transition-transform duration-200 hover:-translate-y-px"
            >
              Book a demo
            </button>
          </form>
        </div>

        {/* ---------- FLOATING UI ---------- */}
        <div className={`${FLOAT} left-[60px] top-[483px] h-[42px] w-[262px] -rotate-[1.5deg] gap-3 pl-[18px] pr-4 text-[#f1f1f1]`}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="#e6e6e6">
            <path d="M8 0c.5 4.2 3.3 7 7.5 7.5v1C11.3 9 8.5 11.8 8 16h-1C6.5 11.8 3.7 9 -.5 8.5v-1C3.7 7 6.5 4.2 7 0z" transform="translate(.5 0)" />
          </svg>
          Plan my holiday
          <Sparkles fill="#e8553a" className="ml-auto" />
        </div>

        <div className={`${FLOAT} left-[1101px] top-[478px] h-[46px] w-[330px] rotate-[6deg] gap-3.5 pl-5 pr-3.5 text-[#7d7d7d]`}>
          Ask copilot...
          <span className="ml-auto flex gap-3.5 text-[#cfcfcf]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M3 2v12M8 2v12M13 2v12" />
              <circle cx="3" cy="10" r="1.6" fill="#141414" />
              <circle cx="8" cy="5" r="1.6" fill="#141414" />
              <circle cx="13" cy="9" r="1.6" fill="#141414" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M14.5 1.5 1.5 6.5l5.5 2.5 2.5 5.5z" />
              <path d="m7 9 7.5-7.5" />
            </svg>
          </span>
        </div>

        <svg className="absolute left-[954px] top-[623px] z-[4] max-[1100px]:hidden" width="22" height="26" viewBox="0 0 22 26">
          <path d="M2 2l18 9.5-8 1.8-3.4 7.7z" fill="#f7cfc3" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        <div className="absolute left-[978px] top-[655px] z-[4] flex h-9 rotate-[5deg] items-center gap-2 rounded-full bg-[#f7cfc3] pl-3.5 pr-4 text-[14px] font-medium text-[#3a1a12] shadow-[0_8px_24px_rgba(0,0,0,.35)] max-[1100px]:hidden">
          <Sparkles fill="#3a1a12" size={15} />
          AI Copilot
        </div>

        {/* ---------- STACK ---------- */}
        <p className="absolute inset-x-0 top-[793px] z-[4] text-center text-[13px] text-[#6f6f6f] max-[1100px]:relative max-[1100px]:inset-auto max-[1100px]:mt-[120px]">
          Built to be integrated with your current stack
        </p>
        <div className="absolute inset-x-0 top-[848px] z-[4] flex h-[42px] items-center gap-20 pl-[104px] text-[#f2f2f2] [-webkit-mask-image:linear-gradient(90deg,transparent_7%,#000_26%,#000_78%,transparent_92%)] [mask-image:linear-gradient(90deg,transparent_7%,#000_26%,#000_78%,transparent_92%)] max-[1100px]:relative max-[1100px]:inset-auto max-[1100px]:mx-4 max-[1100px]:mt-6 max-[1100px]:gap-10 max-[1100px]:overflow-hidden">
          {LOGOS.map((l) => (
            <div key={l.name} className="flex items-center gap-[9px] text-[27px] font-semibold tracking-[-.8px]">
              {l.icon}
              {l.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}