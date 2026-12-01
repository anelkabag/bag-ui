import Image from "next/image";

/* Keyframes + ring mask (kept in CSS for exact rendering / correct mask order) */
const KEYFRAMES = `
@keyframes sh-breathe{0%,100%{opacity:.15}50%{opacity:1}}
@keyframes sh-rim{from{transform:rotate(-30deg)}to{transform:rotate(30deg)}}
@keyframes sh-haze{0%,100%{opacity:.75}50%{opacity:1}}
.sh-ring{-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
`;

const STARS = 
  "98px 74px 0 0px rgba(255,255,255,0.25),1193px 59px 0 0px rgba(255,255,255,0.35),176px 444px 0 0px rgba(255,255,255,0.7),492px 92px 0 0px rgba(255,255,255,0.7),1158px 126px 0 0.5px rgba(255,255,255,0.35),1284px 63px 0 0px rgba(255,255,255,0.7),452px 47px 0 0px rgba(255,255,255,0.35),858px 147px 0 0.5px rgba(255,255,255,0.25),1169px 192px 0 0px rgba(255,255,255,0.5),1121px 64px 0 0.5px rgba(255,255,255,0.25),368px 249px 0 0.5px rgba(255,255,255,0.25),149px 120px 0 0px rgba(255,255,255,0.7),700px 155px 0 0px rgba(255,255,255,0.7),1368px 79px 0 0px rgba(255,255,255,0.5),1423px 358px 0 0.5px rgba(255,255,255,0.7),934px 70px 0 0px rgba(255,255,255,0.25),970px 66px 0 0.5px rgba(255,255,255,0.25),1436px 317px 0 0px rgba(255,255,255,0.7),1467px 395px 0 0px rgba(255,255,255,0.5),239px 505px 0 0px rgba(255,255,255,0.25),588px 132px 0 0px rgba(255,255,255,0.35),280px 440px 0 0.5px rgba(255,255,255,0.5),360px 154px 0 0.5px rgba(255,255,255,0.35),477px 12px 0 0.5px rgba(255,255,255,0.7),373px 269px 0 0px rgba(255,255,255,0.5),298px 429px 0 0.5px rgba(255,255,255,0.5),1159px 326px 0 0.5px rgba(255,255,255,0.35),1055px 55px 0 0.5px rgba(255,255,255,0.7),1145px 401px 0 0px rgba(255,255,255,0.7),807px 106px 0 0.5px rgba(255,255,255,0.7),820px 63px 0 0px rgba(255,255,255,0.35),696px 53px 0 0px rgba(255,255,255,0.25),1160px 154px 0 0px rgba(255,255,255,0.25),1256px 26px 0 0px rgba(255,255,255,0.25),1257px 385px 0 0.5px rgba(255,255,255,0.35),971px 125px 0 0px rgba(255,255,255,0.25),175px 147px 0 0.5px rgba(255,255,255,0.25),1417px 165px 0 0px rgba(255,255,255,0.25),1112px 27px 0 0.5px rgba(255,255,255,0.5),186px 267px 0 0px rgba(255,255,255,0.5),1255px 199px 0 0px rgba(255,255,255,0.35),728px 29px 0 0px rgba(255,255,255,0.25),1239px 352px 0 0.5px rgba(255,255,255,0.7),209px 232px 0 0px rgba(255,255,255,0.7),1249px 1px 0 0.5px rgba(255,255,255,0.7),704px 86px 0 0px rgba(255,255,255,0.25),1457px 204px 0 0px rgba(255,255,255,0.7)";

const BTN_O =
  "inline-flex items-center justify-center rounded-full font-medium text-white bg-[linear-gradient(180deg,#ff8a4c_0%,#ff6b2c_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_6px_20px_rgba(255,107,44,.25)] transition-[filter] duration-200 hover:brightness-[1.08]";

const PLANET_BOX =
  "pointer-events-none absolute left-1/2 top-[574px] -ml-[1476px] h-[2952px] w-[2952px] rounded-full";

const Chevron = () => (
  <svg className="h-[11px] w-[11px]" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 4.5 6 7.5 9 4.5" />
  </svg>
);

const SIDE_ICON = "h-[15px] w-[15px] flex-none";
const SIDE_LINKS = [
  {
    label: "Dashboard",
    on: true,
    icon: (
      <svg className={SIDE_ICON} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M2 7 8 2l6 5v7H10V10H6v4H2z" />
      </svg>
    ),
  },
  {
    label: "Sales Report",
    icon: (
      <svg className={SIDE_ICON} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M2 2v12h12" />
        <path d="m4.5 10 3-3 2 2 4-4.5" />
      </svg>
    ),
  },
  {
    label: "Products",
    icon: (
      <svg className={SIDE_ICON} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M2.5 5.5h11l-1 8h-9z" />
        <path d="M5.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5" />
      </svg>
    ),
  },
  {
    label: "Customers",
    icon: (
      <svg className={SIDE_ICON} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="6" cy="5.5" r="2.5" />
        <path d="M1.5 14c.5-2.8 2.3-4.2 4.5-4.2s4 1.4 4.5 4.2M11 3.2a2.4 2.4 0 0 1 0 4.6M12.6 10c1.2.6 1.8 2 2 4" />
      </svg>
    ),
  },
  {
    label: "Orders",
    icon: (
      <svg className={SIDE_ICON} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="2" y="3" width="12" height="10" rx="2" />
        <path d="M2 6.5h12" />
      </svg>
    ),
  },
  {
    label: "Settings",
    icon: (
      <svg className={SIDE_ICON} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="8" cy="8" r="2.2" />
        <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" />
      </svg>
    ),
  },
];

const PRODUCTS = [
  { n: "01", name: "Home Decor Range", pop: 78, sales: "45%" },
  { n: "02", name: "Disney Princess Dress", pop: 56, sales: "29%" },
  { n: "03", name: "Bathroom Essentials", pop: 40, sales: "18%" },
  { n: "04", name: "Apple Smartwatch", pop: 28, sales: "25%" },
];

const FADE_X =
  "[-webkit-mask-image:linear-gradient(90deg,transparent_0%,#000_25%,#000_75%,transparent_100%)] [mask-image:linear-gradient(90deg,transparent_0%,#000_25%,#000_75%,transparent_100%)]";
const STREAK_MASK =
  "[-webkit-mask-image:radial-gradient(55%_80%_at_50%_100%,#000_0%,rgba(0,0,0,.5)_45%,transparent_75%)] [mask-image:radial-gradient(55%_80%_at_50%_100%,#000_0%,rgba(0,0,0,.5)_45%,transparent_75%)]";

export default function SalesHero() {
  return (
    <section className="relative isolate overflow-hidden pb-20 font-['Inter',system-ui,sans-serif] text-[#f4f4f4] antialiased [line-height:normal] [background:radial-gradient(160px_120px_at_0_0,rgba(255,255,255,.14),transparent_70%),radial-gradient(160px_120px_at_100%_0,rgba(255,255,255,.14),transparent_70%),#050505]">
      <style>{KEYFRAMES}</style>

      <div className="relative mx-auto max-w-[1470px]">
        {/* ---------- BACKDROP ---------- */}
        <div className="absolute left-0 top-0 z-0 h-px w-px rounded-full" style={{ boxShadow: STARS }} />
        <div className="pointer-events-none absolute left-1/2 top-[120px] z-0 h-[520px] w-[1300px] -translate-x-1/2 animate-[sh-haze_4s_ease-in-out_infinite] [background:radial-gradient(60%_75%_at_50%_100%,rgba(255,105,45,.38)_0%,rgba(200,70,25,.18)_45%,transparent_75%)] motion-reduce:animate-none" />
        <div className={`pointer-events-none absolute left-1/2 top-[150px] z-0 h-[460px] w-[1100px] -translate-x-1/2 [background:repeating-linear-gradient(90deg,rgba(255,130,70,.13)_0_1px,transparent_1px_7px)] ${STREAK_MASK}`} />

        {/* planet */}
        <div className="absolute left-1/2 top-[574px] z-[1] h-[2952px] w-[2952px] -translate-x-1/2 rounded-full border-[1.5px] border-[rgba(255,150,90,.85)] bg-[#050505] shadow-[0_-6px_24px_rgba(255,110,50,.55),0_-30px_120px_rgba(255,95,40,.35),inset_0_18px_26px_rgba(255,105,45,.95),inset_0_46px_70px_rgba(214,72,26,.6),inset_0_110px_120px_rgba(110,32,10,.45)]" />
        {/* breathing glow */}
        <div className={`${PLANET_BOX} z-[1] animate-[sh-breathe_4s_ease-in-out_infinite] shadow-[0_-10px_60px_rgba(255,120,60,.65),0_-60px_200px_rgba(255,100,40,.38),inset_0_24px_50px_rgba(255,140,70,.6),inset_0_80px_120px_rgba(230,80,30,.35)] motion-reduce:animate-none`} />
        {/* light sweeping along the rim (soft + sharp) */}
        <div className={`${PLANET_BOX} sh-ring z-[2] p-[22px] opacity-90 blur-[12px] animate-[sh-rim_7s_ease-in-out_infinite_alternate] [background:conic-gradient(from_-18deg,transparent_0deg,rgba(255,150,80,.95)_18deg,transparent_36deg_360deg)] motion-reduce:animate-none motion-reduce:opacity-0`} />
        <div className={`${PLANET_BOX} sh-ring z-[2] p-[2px] animate-[sh-rim_7s_ease-in-out_infinite_alternate] [background:conic-gradient(from_-12deg,transparent_0deg,rgba(255,226,196,1)_12deg,transparent_24deg_360deg)] motion-reduce:animate-none motion-reduce:opacity-0`} />

        {/* ---------- NAV ---------- */}
        <header className="relative z-[5] flex h-[120px] items-center justify-between pl-[112px] pr-[110px] max-[1100px]:px-5">
          <a href="#" className="flex items-center gap-[9px] text-[22px] font-semibold tracking-[-.4px]">
            <Image src="/logoW.png" alt="BagUi" width={28} height={28} className="h-7 w-7 object-contain" />
            BagUi
          </a>
          <nav className="absolute left-1/2 -ml-[14px] flex -translate-x-1/2 items-center gap-11 text-[15px] text-[#e2e2e2] max-[1100px]:hidden">
            <a href="#" className="flex items-center gap-[7px] transition-colors duration-200 hover:text-white">Use cases <Chevron /></a>
            <a href="#" className="flex items-center gap-[7px] transition-colors duration-200 hover:text-white">Features <Chevron /></a>
            <a href="#" className="flex items-center gap-[7px] transition-colors duration-200 hover:text-white">Pricing</a>
            <a href="#" className="flex items-center gap-[7px] transition-colors duration-200 hover:text-white">Contact</a>
          </nav>
          <a href="#" className={`${BTN_O} h-[42px] px-6 text-[15px]`}>Get started</a>
        </header>

        {/* ---------- COPY ---------- */}
        <div className="relative z-[4] pt-[76px] text-center max-[1100px]:px-4 max-[1100px]:pt-[50px]">
          <a href="#" className="inline-flex h-[42px] items-center gap-3 rounded-full border border-[#2e2e2e] bg-[#181818] pl-4 pr-1.5 text-[15px] text-[#e8e8e8]">
            New version is out! Read more
            <span className="grid h-7 w-10 place-items-center rounded-full bg-[linear-gradient(180deg,#ff8a4c,#ff6b2c)]">
              <svg width="14" height="12" viewBox="0 0 14 12" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 6h12M8 1l5 5-5 5" />
              </svg>
            </span>
          </a>
          <div>
            <h1 className="mt-[34px] inline-block bg-[linear-gradient(90deg,#ffffff_0%,#f2f2f2_35%,#9c9c9c_100%)] bg-clip-text px-1 text-[64px] font-medium leading-[76px] tracking-[-2px] text-transparent max-[1100px]:text-[42px] max-[1100px]:leading-[50px] max-[1100px]:tracking-[-1.2px]">
              Accelerate Your Sales With AI
            </h1>
          </div>
          <p className="mx-auto mt-5 max-w-[700px] text-[21px] leading-[30px] tracking-[-.1px] text-[#a9a9a9] max-[1100px]:text-[17px] max-[1100px]:leading-[26px]">
            AI-driven sales automation &amp; insights. Empower your team, close more deals, and maximize revenue effortlessly.
          </p>
          <div className="mt-8 flex justify-center gap-4 max-[1100px]:flex-wrap">
            <a href="#" className="inline-flex h-[58px] items-center gap-3 rounded-full border border-[#3a3a3a] bg-[rgba(20,20,20,.6)] pl-6 pr-7 text-[17px] font-medium transition-colors duration-200 hover:border-[#5a5a5a]">
              <i className="grid h-6 w-6 place-items-center rounded-full bg-white">
                <svg width="9" height="10" viewBox="0 0 9 10" fill="#111"><path d="M1 1v8l7-4z" /></svg>
              </i>
              Watch Demo
            </a>
            <a href="#" className={`${BTN_O} h-[58px] px-[25px] text-[17px]`}>Get started for free</a>
          </div>
        </div>

        {/* ---------- TRUSTED ---------- */}
        <p className="relative z-[4] mt-[194px] text-center text-[15px] text-[#8d8d8d]">Trusted by 200+ companies</p>
        <div className={`relative z-[4] mx-auto mt-6 flex w-[600px] items-center justify-between text-[#cfcfcf] max-[1100px]:w-full ${FADE_X}`}>
          <div className="flex items-center gap-2 text-[20px] font-semibold tracking-[-.4px]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 3C12 3 6 8 5 16l-2 5 2 .6 1.6-4C14 17 20 11 21 4z" />
              <path d="M9 15c2-3 5-6 8-8" stroke="#050505" strokeWidth="1.4" fill="none" />
            </svg>
            FeatherDev
          </div>
          <div className="flex items-center gap-2 text-[20px] font-semibold tracking-[-.4px]">
            <svg width="24" height="24" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="11" fill="currentColor" />
              <path d="M13.5 4 7 13.5h4.5L10.5 20 17 10.5h-4.5z" fill="#050505" />
            </svg>
            Boltshift
          </div>
          <div className="flex items-center gap-2 text-[20px] font-semibold tracking-[-.4px]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20M2.5 9h19M2.5 15h19" />
            </svg>
            GlobalBank
          </div>
          <div className="flex items-center gap-2 text-[20px] font-semibold tracking-[-.4px]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M12 2 21 7v10l-9 5-9-5V7z" />
              <path d="M12 12 21 7M12 12 3 7M12 12v10" />
            </svg>
            Lightbox
          </div>
        </div>

        {/* ---------- DASHBOARD ---------- */}
        <div className="relative z-[4] mx-auto mt-24 grid w-[1248px] grid-cols-[236px_1fr] rounded-[22px] border border-[#262626] bg-[#0c0c0c] p-3 shadow-[0_0_0_6px_rgba(255,255,255,.025),0_-20px_60px_rgba(0,0,0,.6)] max-[1100px]:w-[calc(100%_-_32px)] max-[1100px]:grid-cols-1">
          <aside className="px-2 pt-5 max-[1100px]:hidden">
            <a href="#" className="ml-2 flex items-center gap-2 text-[17px] font-semibold tracking-[-.4px]">
              <Image src="/logo.png" alt="BagUi" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
              BagUi
            </a>
            <nav className="mt-[26px] flex flex-col gap-1.5">
              {SIDE_LINKS.map((l) => (
                <a
                  key={l.label}
                  href="#"
                  className={`flex h-8 items-center gap-3 rounded-lg px-2.5 text-[13px] ${l.on ? "font-medium text-white" : "text-[#a6a6a6]"}`}
                >
                  {l.icon}
                  {l.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-h-[440px] rounded-[14px] border border-[#1e1e1e] bg-[#121212] px-3 pb-3 pt-4">
            <div className="flex items-center">
              <div className="flex h-[34px] w-[218px] items-center gap-[9px] rounded-lg border border-[#2a2a2a] bg-[#161616] px-3 text-[12.5px] text-[#8a8a8a]">
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="#bbb" strokeWidth="1.5">
                  <circle cx="6" cy="6" r="4.5" />
                  <path d="m9.5 9.5 3 3" />
                </svg>
                Search here...
              </div>
              <div className="ml-auto mr-3 flex items-center gap-4">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#ff4d4f" strokeWidth="1.5" strokeLinejoin="round">
                  <path d="M4 11V7a4 4 0 0 1 8 0v4l1.3 1.5H2.7z" />
                  <path d="M6.5 14a1.6 1.6 0 0 0 3 0" />
                </svg>
                <span className="grid h-[26px] w-[26px] place-items-center rounded-full border border-[#3a3a3a] bg-[#2a2a2a] text-[9.5px] font-semibold">JD</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-[514px_1fr] gap-4 max-[1100px]:grid-cols-1">
              <div className="min-h-[340px] rounded-[10px] border border-[#242424] bg-[#1a1a1a] px-4 py-[18px]">
                <h3 className="text-[15px] font-semibold tracking-[-.2px]">Top Products</h3>
                <table className="mt-[18px] w-full border-collapse text-[12.5px] [&_td]:border-b [&_td]:border-[#222] [&_td]:px-2 [&_td]:py-3.5 [&_td]:text-[#e6e6e6] [&_th]:border-b [&_th]:border-[#262626] [&_th]:p-2 [&_th]:text-left [&_th]:font-medium [&_th]:text-[#a0a0a0]">
                  <thead>
                    <tr>
                      <th className="w-11">#</th>
                      <th>Name</th>
                      <th>Popularity</th>
                      <th className="w-[70px]">Sales</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRODUCTS.map((p) => (
                      <tr key={p.n}>
                        <td>{p.n}</td>
                        <td>{p.name}</td>
                        <td>
                          <div className="h-[5px] w-[120px] overflow-hidden rounded-[3px] bg-[#2a2a2a]">
                            <i className="block h-full bg-[linear-gradient(90deg,#ff6b2c,#ff8a4c)]" style={{ width: `${p.pop}%` }} />
                          </div>
                        </td>
                        <td>
                          <span className="inline-block rounded-md border border-[rgba(255,107,44,.45)] bg-[rgba(255,107,44,.1)] px-[9px] py-[3px] text-[11.5px] text-[#ff9a66]">{p.sales}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="relative min-h-[340px] rounded-[10px] border border-[#242424] bg-[#1a1a1a] px-4 py-[18px]">
                <h3 className="text-[15px] font-semibold tracking-[-.2px]">Visitor Insights</h3>
                {[500, 400, 300, 200, 100].map((v, i) => (
                  <span key={v} className="absolute left-4 text-[10.5px] text-[#8a8a8a]" style={{ top: 56 + i * 60 }}>
                    {v}
                  </span>
                ))}
                <svg className="absolute left-[52px] top-[54px]" width="340" height="270" viewBox="0 0 340 270" fill="none">
                  <path d="M0 8H340M0 68H340M0 128H340M0 188H340M0 248H340" stroke="#262626" strokeDasharray="3 4" />
                  <defs>
                    <linearGradient id="sh-vf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#ff6b2c" stopOpacity=".28" />
                      <stop offset="1" stopColor="#ff6b2c" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 170 20 150 36 176 54 120 70 160 86 40 100 110 116 22 132 96 148 30 164 120 182 60 200 140 218 90 236 150 254 110 272 168 290 128 310 150 340 132V250H0Z" fill="url(#sh-vf)" />
                  <path d="M0 170 20 150 36 176 54 120 70 160 86 40 100 110 116 22 132 96 148 30 164 120 182 60 200 140 218 90 236 150 254 110 272 168 290 128 310 150 340 132" stroke="#ff7a3d" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}