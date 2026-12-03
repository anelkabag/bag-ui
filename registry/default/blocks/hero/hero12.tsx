import Image from "next/image";

/* @property + keyframes for the running border, and the ring mask (kept in CSS for exact rendering) */
const CSS = `
@property --a{syntax:'<angle>';inherits:false;initial-value:0deg}
@keyframes sbh-run{to{--a:360deg}}
.sbh-ring{-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
`;

const BTN =
  "inline-flex items-center justify-center rounded-full text-[13px] transition-transform duration-200 hover:-translate-y-px";

const NAV_LINKS = ["Product", "Docs", "Customers", "Resources", "Partners", "Pricing"];

const P = "text-[#c58bf2]";
const G = "text-[#86e3a0]";
const Y = "text-[#e7d28c]";

const CODE: { n: number; top: number; text?: string; cls?: string }[] = [
  { n: 1, top: 37, text: "Last login: Fri May 23, 2025 22:15:47 on console" },
  { n: 2, top: 88, text: "*  npm  install  @bagui/core", cls: P },
  { n: 3, top: 112, text: "+  @bagui/core@1.1.15.5", cls: G },
  { n: 4, top: 136, text: "added 23 packages, and audited 25 packages", cls: Y },
  { n: 5, top: 187, text: "const baguiAccount = await baguiAccount.fromPrivateKey({" },
  { n: 6, top: 210, text: "  privateKey," },
  { n: 7, top: 232, text: "  chainId," },
  { n: 8, top: 254, text: "  config" },
  { n: 9, top: 276, text: "});" },
  { n: 10, top: 298 },
  { n: 11, top: 320, text: 'const principal = "500"; // 500 USD' },
  { n: 12, top: 342, text: "const txHash = await baguiAccount.lend({" },
  { n: 13, top: 364, text: "  principal," },
];

/* placeholder "trusted by" logos */
const LOGOS: { name: string; cls?: string; icon?: React.ReactNode }[] = [
  {
    name: "Forkly",
    icon: (
      <svg className="flex-none" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 1 19 10 10 19 1 10z" />
        <circle cx="10" cy="10" r="3" fill="#2a3a52" />
      </svg>
    ),
  },
  { name: "packr", cls: "font-bold tracking-[-.8px]" },
  {
    name: "Chartbase",
    icon: (
      <svg className="flex-none" width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
        <path d="M0 0h6v12h8v4H0z" />
      </svg>
    ),
  },
  {
    name: "Taskwave",
    icon: (
      <svg className="flex-none" width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3l5 10 4-7 4 7 5-10" />
      </svg>
    ),
  },
  {
    name: "Querybox",
    cls: "font-bold italic",
    icon: (
      <svg className="flex-none" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="8" cy="8" r="6.2" />
        <path d="M5 8h6" />
      </svg>
    ),
  },
  {
    name: "Stackcloud",
    icon: (
      <svg className="flex-none" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1.5" y="1.5" width="13" height="13" rx="3" />
        <path d="M5 8h6" />
      </svg>
    ),
  },
  { name: "flownow", cls: "font-bold tracking-[-.6px]" },
  { name: "Paylink:", cls: "font-bold" },
];

export default function StablecoinHero() {
  return (
    <section className="relative isolate h-[964px] overflow-hidden bg-[#010409] font-['Inter',system-ui,sans-serif] text-white antialiased [line-height:normal] [background:radial-gradient(ellipse_980px_520px_at_50%_720px,rgba(76,152,252,.72)_0%,transparent_100%),radial-gradient(ellipse_1020px_900px_at_50%_800px,rgba(86,152,248,.98)_0%,rgba(36,110,232,.7)_35%,rgba(10,70,185,.42)_62%,rgba(4,40,120,.16)_85%,transparent_100%),radial-gradient(ellipse_340px_210px_at_20.5%_790px,rgba(228,240,255,1)_0%,rgba(150,190,250,.6)_50%,transparent_100%),radial-gradient(ellipse_340px_210px_at_80.5%_800px,rgba(228,240,255,.98)_0%,rgba(150,190,250,.55)_50%,transparent_100%),linear-gradient(180deg,#010409_0%,#02070e_8%,#02091a_22%,#011432_36%,#012460_52%,#0a409a_68%,#2563c8_86%,#2f4e86_100%)] max-[1100px]:h-auto max-[1100px]:pb-10">
      <style>{CSS}</style>

      {/* curved black shadow at the bottom (dome) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[280px] [background:radial-gradient(ellipse_29%_205px_at_50%_100%,rgba(8,9,12,.98)_0%,rgba(8,9,12,.94)_48%,rgba(8,9,12,.5)_76%,transparent_100%),linear-gradient(180deg,transparent_0%,rgba(34,40,52,.44)_100%)] max-[1100px]:hidden" />

      <div className="relative mx-auto h-full max-w-[1470px] max-[1100px]:h-auto">
        {/* ---------- NAV ---------- */}
        <header className="relative z-[6] mx-auto flex h-[76px] w-[1026px] items-center max-[1100px]:w-auto max-[1100px]:px-5">
          <a href="#" className="flex items-center gap-[7px] text-[15px] font-semibold tracking-[-.3px]">
            <Image src="/logoW.png" alt="BagUi" width={20} height={20} className="h-5 w-5 object-contain" />
            BagUi
          </a>
          <nav className="ml-[37px] flex gap-[37px] text-[13px] text-[#e6e9f0] max-[1100px]:hidden">
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" className="opacity-[.92] transition-[color,opacity] duration-200 hover:text-white hover:opacity-100">
                {l}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-[7px]">
            <a href="#" className="mr-2 text-[13px] font-medium text-white max-[1100px]:hidden">Sign in</a>
            <a href="#" className={`${BTN} h-[37px] w-[119px] bg-[linear-gradient(180deg,#fff,#e9e9ec)] font-semibold text-[#111]`}>Request Demo</a>
            <a href="#" className={`${BTN} h-[39px] w-[106px] bg-[#232326] font-semibold text-[#f3f3f3] max-[1100px]:hidden`}>Try for Free</a>
          </div>
        </header>

        {/* ---------- COPY ---------- */}
        <div className="relative z-[5] text-center max-[1100px]:px-4">
          <a
            href="#"
            className="absolute left-1/2 top-[115px] inline-flex h-[27px] w-[198px] -translate-x-1/2 items-center gap-[7px] whitespace-nowrap rounded-full border border-[rgba(165,195,250,.22)] bg-[rgba(88,128,210,.28)] pl-2 text-[11.5px] text-[#e3ebfb] shadow-[inset_0_1px_0_rgba(255,255,255,.12)] backdrop-blur-[6px] max-[1100px]:relative max-[1100px]:left-auto max-[1100px]:top-auto max-[1100px]:mt-12 max-[1100px]:translate-x-0"
          >
            <b className="grid h-[19px] w-9 place-items-center rounded-full bg-[rgba(255,255,255,.2)] text-[9.5px] font-semibold text-white">New</b>
            Earn with BagUi Portal
          </a>

          <h1 className="absolute inset-x-0 top-[147px] whitespace-nowrap font-['Plus_Jakarta_Sans',Inter,system-ui,sans-serif] text-[80px] font-light leading-[100px] tracking-[-3.5px] text-white max-[1100px]:relative max-[1100px]:top-auto max-[1100px]:mt-[22px] max-[1100px]:whitespace-normal max-[1100px]:text-[46px] max-[1100px]:leading-[54px] max-[1100px]:tracking-[-1.6px]">
            Beyond Stable coin
          </h1>

          <p className="absolute inset-x-0 top-[264px] text-[15.8px] leading-[23px] tracking-[.1px] text-[rgba(198,214,246,.72)] max-[1100px]:relative max-[1100px]:top-auto max-[1100px]:mt-[18px] max-[1100px]:text-[14px] max-[1100px]:leading-[22px] max-[1100px]:[&_br]:hidden">
            Integrate BagUi effortlessly with our developer-friendly SDK. Perfect for treasury management,{" "}
            <br />
            sweep accounts, or customer yield—get started quickly and easily.
          </p>

          <div className="absolute inset-x-0 top-[347px] flex justify-center gap-3 max-[1100px]:relative max-[1100px]:top-auto max-[1100px]:mt-[26px]">
            <a href="#" className={`${BTN} h-9 w-[119px] bg-[linear-gradient(180deg,#fff,#e9e9ec)] font-semibold text-[#111]`}>Try BagUi</a>
            <a href="#" className={`${BTN} h-9 w-[113px] bg-[rgba(34,84,184,.82)] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,.1)]`}>How it works</a>
          </div>
        </div>

        {/* ---------- CODE WINDOW ---------- */}
        <div className="absolute left-1/2 top-[502px] z-[3] -ml-[320px] h-[560px] w-[641px] rounded-[22px] bg-[#121315] shadow-[0_0_0_7px_rgba(120,170,255,.2),0_0_70px_rgba(100,160,255,.4)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[22px] after:content-[''] after:[background:linear-gradient(180deg,transparent_330px,rgba(8,9,11,.92)_440px)] max-[1100px]:relative max-[1100px]:left-auto max-[1100px]:top-auto max-[1100px]:ml-auto max-[1100px]:mr-auto max-[1100px]:mt-12 max-[1100px]:h-[420px] max-[1100px]:w-[calc(100%_-_32px)] max-[1100px]:max-w-[641px]">
          {/* running border */}
          <div className="pointer-events-none absolute -inset-[7px] rounded-[29px] [-webkit-mask-image:linear-gradient(180deg,#000_0,#000_370px,transparent_450px)] [mask-image:linear-gradient(180deg,#000_0,#000_370px,transparent_450px)]">
            <i className="sbh-ring absolute inset-0 animate-[sbh-run_5s_linear_infinite] rounded-[29px] p-[7px] opacity-90 blur-[9px] [background:conic-gradient(from_var(--a),transparent_0deg,transparent_215deg,rgba(150,200,255,.55)_285deg,#fff_330deg,rgba(150,200,255,.55)_345deg,transparent_360deg)] motion-reduce:animate-none motion-reduce:opacity-0" />
            <i className="sbh-ring absolute inset-0 animate-[sbh-run_5s_linear_infinite] rounded-[29px] p-[7px] [background:conic-gradient(from_var(--a),transparent_0deg,transparent_215deg,rgba(150,200,255,.55)_285deg,#fff_330deg,rgba(150,200,255,.55)_345deg,transparent_360deg)] motion-reduce:animate-none motion-reduce:opacity-0" />
          </div>

          <div className="absolute inset-0 font-['JetBrains_Mono',ui-monospace,Menlo,monospace] text-[13.9px] text-[#ececee] [-webkit-mask-image:linear-gradient(180deg,#000_0,#000_296px,rgba(0,0,0,.45)_330px,transparent_392px)] [mask-image:linear-gradient(180deg,#000_0,#000_296px,rgba(0,0,0,.45)_330px,transparent_392px)]">
            {CODE.map((l) => (
              <div key={l.n} className="absolute inset-x-0 h-[22px] whitespace-pre leading-[22px]" style={{ top: l.top }}>
                <span className="absolute left-9 w-5 text-right text-[12.5px] text-[#5d5f66]">{l.n}</span>
                {l.text && <span className={`absolute left-[78px] ${l.cls ?? ""}`}>{l.text}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- TRUSTED LOGOS (placeholders) ---------- */}
        <div className="absolute left-[190px] top-[906px] z-[6] flex h-[42px] w-[1092px] items-center justify-between text-[#f4f6fb] max-[1100px]:relative max-[1100px]:left-auto max-[1100px]:top-auto max-[1100px]:mx-5 max-[1100px]:mt-[30px] max-[1100px]:w-auto max-[1100px]:justify-start max-[1100px]:gap-9 max-[1100px]:overflow-hidden">
          {LOGOS.map((l) => (
            <div key={l.name} className={`flex items-center gap-1.5 whitespace-nowrap text-[17px] font-semibold tracking-[-.4px] ${l.cls ?? ""}`}>
              {l.icon}
              {l.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}