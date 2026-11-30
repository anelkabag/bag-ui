"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { FaApple, FaDiscord, FaEthereum } from "react-icons/fa6";

/* ------------------------------------------------------------------ */
/*  Keyframes (Tailwind can't declare them inline without config)      */
/* ------------------------------------------------------------------ */
const KEYFRAMES = `
@keyframes sb-shimmer{from{background-position:120% 0}to{background-position:-120% 0}}
@keyframes sb-blink{50%{opacity:0}}
@keyframes sb-typeline{0%{transform:scaleX(0);opacity:0}12%{opacity:1}30%,80%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
@keyframes sb-twinkle{0%,100%{transform:scale(1) rotate(0);opacity:1}50%{transform:scale(.7) rotate(25deg);opacity:.55}}
@keyframes sb-spin{to{transform:rotate(360deg)}}
@keyframes sb-flow{to{stroke-dashoffset:-340}}
@keyframes sb-ring-spin{to{transform:translate(-50%,-50%) rotate(360deg)}}
@keyframes sb-pulse{0%{transform:translate(-50%,-50%) scale(1);opacity:.8}100%{transform:translate(-50%,-50%) scale(2.4);opacity:0}}
@keyframes sb-dock{0%,24%,100%{transform:translate(-50%,-50%) scale(1)}10%{transform:translate(-50%,-64%) scale(1.1)}17%{transform:translate(-50%,-50%) scale(1)}20%{transform:translate(-50%,-55%) scale(1.03)}}
@keyframes sb-dot{0%,100%{opacity:.5}10%{opacity:1;box-shadow:0 0 6px #fff}}
@keyframes sb-float{0%,100%{translate:0 0}50%{translate:0 -8px}}
@keyframes sb-glow{0%,100%{box-shadow:0 10px 24px rgba(0,0,0,.55),0 0 0 0 rgba(255,255,255,0)}50%{box-shadow:0 10px 24px rgba(0,0,0,.55),0 0 0 4px rgba(255,255,255,.08),0 0 22px rgba(255,255,255,.12)}}
@keyframes sb-code{0%{clip-path:inset(0 100% 0 0)}45%,90%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 0 0 0);opacity:0}}
`;

/* ------------------------------------------------------------------ */
/*  Shared pieces                                                      */
/* ------------------------------------------------------------------ */
function Card({ className, children }: { className: string; children: ReactNode }) {
  return (
    <article
      className={`relative overflow-hidden rounded-[20px] border border-[#252525] bg-[radial-gradient(90%_70%_at_0%_0%,#1a1a1a_0%,#111_60%)] max-[1240px]:col-auto max-[1240px]:row-auto ${className}`}
    >
      {children}
    </article>
  );
}

function Head({ icon, title, children, className = "top-[25px] right-6" }: { icon: ReactNode; title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`absolute left-6 ${className}`}>
      <div className="flex items-center gap-[11px] text-[21px] font-medium leading-[26px] tracking-[-0.3px]">
        {icon}
        {title}
      </div>
      <p className="mt-[9px] text-[11.5px] leading-[22px] text-[#8a8a8a]">{children}</p>
    </div>
  );
}

const ic = "h-4 w-4 flex-none";
const fadeB = "[mask-image:linear-gradient(to_bottom,#000_45%,transparent_100%)]";
const blk =
  "absolute rounded-[3px] bg-[linear-gradient(100deg,transparent_35%,rgba(255,255,255,.07)_50%,transparent_65%)] bg-[length:300%_100%] animate-[sb-shimmer_2.6s_linear_infinite] motion-reduce:animate-none";
const line =
  "absolute h-1 origin-left rounded-sm animate-[sb-typeline_4s_cubic-bezier(.5,0,.2,1)_infinite] motion-reduce:animate-none";
const app =
  "absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[22%] shadow-[0_8px_18px_rgba(0,0,0,.5)] animate-[sb-dock_3.5s_ease-in-out_infinite] motion-reduce:animate-none";
const pulse =
  "absolute left-1/2 top-[196px] h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[.35] animate-[sb-pulse_2.8s_ease-out_infinite] motion-reduce:hidden";
const flow = "animate-[sb-flow_3.2s_linear_infinite] motion-reduce:animate-none";

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export default function ServicesBento() {
  return (
    <div className="grid min-h-[978px] place-items-center bg-[#0a0a0a] px-4 py-[60px] font-['Inter',system-ui,sans-serif] text-[#f2f2f2] antialiased [line-height:normal]">
      <style>{KEYFRAMES}</style>

      <div className="grid grid-cols-[282px_82px_384px_382px] grid-rows-[196px_90px_266px] gap-5 max-[1240px]:w-[min(420px,100%)] max-[1240px]:grid-cols-1 max-[1240px]:grid-rows-none">
        {/* ===== Web development ===== */}
        <Card className="col-[1/3] row-[1/3] max-[1240px]:h-[300px]">
          <Head
            title="Web development"
            icon={
              <svg className={ic} viewBox="0 0 16 16" fill="#fff">
                <path d="M3 2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" />
                <rect x="4.5" y="5.5" width="2.4" height="2.4" rx=".6" fill="#111" />
                <rect x="9.1" y="5.5" width="2.4" height="2.4" rx=".6" fill="#111" />
              </svg>
            }
          >
            We create visually appealing, easy-to-navigate websites.
          </Head>

          <div className={`absolute left-6 top-[102px] h-[240px] w-[350px] rounded-[10px] border border-[#2a2a2a] bg-[linear-gradient(180deg,#191919,#121212)] ${fadeB}`}>
            <div className="absolute left-3.5 top-3.5 flex gap-1.5">
              {[0, 1, 2].map((k) => (
                <i key={k} className="h-[7px] w-[7px] rounded-full bg-[#3a3a3a]" />
              ))}
            </div>
            <div className="absolute left-[126px] top-2 flex h-5 w-[220px] items-center justify-center gap-1.5 rounded-md border border-[#2c2c2c] bg-[#202020] font-['JetBrains_Mono',monospace] text-[9.5px] text-[#7a7a7a]">
              <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="#8a8a8a" strokeWidth={1}>
                <circle cx="5" cy="5" r="4.2" />
                <ellipse cx="5" cy="5" rx="1.8" ry="4.2" />
                <path d="M.8 5h8.4" />
              </svg>
              <span>
                https://<b className="font-medium text-[#e8e8e8]">your.site</b>
                <i className="ml-0.5 inline-block h-2.5 w-px align-[-1px] bg-[#e8e8e8] animate-[sb-blink_1s_steps(1)_infinite] motion-reduce:animate-none" />
              </span>
            </div>
            <div className="absolute inset-x-0 top-9 h-px bg-[#242424]" />
            <div className={`${blk} left-[30px] top-14 h-[22px] w-[68px] bg-[#3a3a3a]`} />
            <div className={`${blk} left-[172px] top-14 h-5 w-[170px] bg-[#262626]`} />
            <div className={`${blk} left-[30px] top-[114px] h-12 w-[180px] bg-[#262626]`} />
            <div className={`${blk} left-[230px] top-[114px] h-12 w-28 bg-[#1d1d1d]`} />
            <div className={`${blk} left-[30px] top-[178px] h-3.5 w-[132px] bg-[#222]`} />
          </div>
        </Card>

        {/* ===== Bots ===== */}
        <Card className="col-[3] row-[1/3] max-[1240px]:h-[300px]">
          <Head
            title="Bots"
            icon={
              <svg className={ic} viewBox="0 0 16 16" fill="#fff">
                <path d="M8 1.5c3.6 0 6 2.4 6 5.6V12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7.1C2 3.9 4.4 1.5 8 1.5Z" />
                <rect x="4" y="6.2" width="8" height="3.4" rx="1.7" fill="#111" />
                <circle cx="6.2" cy="7.9" r=".9" fill="#fff" />
                <circle cx="9.8" cy="7.9" r=".9" fill="#fff" />
              </svg>
            }
          >
            Create custom blockchain, Discord, and Twitter bots, leveraging the power of automation and technology.
          </Head>

          <div className="absolute left-6 top-[122px] h-[200px] w-[420px] rounded-l-xl border border-r-0 border-[#2a2a2a] bg-[#151515]">
            <div className="absolute left-3.5 top-3.5 grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-[#333] bg-[#222]">
              <Image src="/logo.png" alt="BagUi" width={20} height={20} className="h-5 w-5 object-contain" />
            </div>
            <div className="absolute left-[60px] top-5 flex items-center gap-2 text-[13px] font-semibold">
              BagUi
              <span className="flex h-[15px] items-center rounded px-1.5 text-[8px] font-bold tracking-[0.4px] text-[#111] bg-[#f1f1f1]">BOT</span>
            </div>
            <div className="absolute left-[62px] top-[54px] h-[84px] w-px bg-[#333]" />
            <div className="absolute left-[76px] top-[52px] flex items-center gap-2 text-[13px]">
              Welcome to BagUi!
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="#fff"
                className="origin-center animate-[sb-twinkle_2.2s_ease-in-out_infinite] motion-reduce:animate-none"
              >
                <path d="M6 1c.4 2.7 1.3 3.6 4 4-2.7.4-3.6 1.3-4 4-.4-2.7-1.3-3.6-4-4 2.7-.4 3.6-1.3 4-4Z" />
                <path d="M11 8.5c.2 1.2.6 1.6 1.8 1.8-1.2.2-1.6.6-1.8 1.8-.2-1.2-.6-1.6-1.8-1.8 1.2-.2 1.6-.6 1.8-1.8Z" />
              </svg>
            </div>
            <span className={`${line} left-[76px] top-[84px] w-[228px] bg-[#2b2b2b] [animation-delay:0s]`} />
            <span className={`${line} left-[76px] top-24 w-[300px] bg-[#232323] [animation-delay:.35s]`} />
            <span className={`${line} left-[76px] top-[114px] w-[180px] bg-[#2b2b2b] [animation-delay:.7s]`} />
            <span className={`${line} left-[76px] top-[126px] w-[260px] bg-[#232323] [animation-delay:1.05s]`} />
            <div className="absolute inset-x-0 top-[144px] flex h-[30px] items-center gap-2.5 border-t border-[#262626] bg-[#1c1c1c] pl-3.5 text-[9px] text-[#666]">
              <i className="grid h-4 w-4 place-items-center rounded-full bg-[#3a3a3a] text-xs font-bold not-italic leading-none text-[#151515]">+</i>
              Message # Welcome
            </div>
          </div>
        </Card>

        {/* ===== Consulting (top right) ===== */}
        <Card className="col-[4] row-[1] max-[1240px]:h-[196px]">
          <svg className="absolute left-0 top-0" width="382" height="196" viewBox="0 0 382 196" fill="none" stroke="#2c2c2c" strokeWidth={1.2}>
            <defs>
              <linearGradient id="bagui-flow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset=".5" stopColor="#fff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M294 0V80" />
            <path d="M84 80H350Q366 80 366 96V112" />
            <path d="M57 0V24" />
            <path
              className={flow}
              d="M84 80H350Q366 80 366 96V112"
              stroke="url(#bagui-flow)"
              strokeWidth={1.6}
              strokeDasharray="60 400"
              strokeDashoffset={60}
            />
            <path
              className={`${flow} [animation-delay:1s] [animation-duration:2.4s]`}
              d="M294 0V80"
              stroke="url(#bagui-flow)"
              strokeWidth={1.6}
              strokeDasharray="30 200"
              strokeDashoffset={30}
            />
          </svg>
          <div className="absolute left-8 top-6 grid h-[50px] w-[50px] place-items-center rounded-[9px] border border-[#3a3a3a] bg-[linear-gradient(180deg,#262626,#171717)] shadow-[0_6px_16px_rgba(0,0,0,.5)]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#e6e6e6" className="animate-[sb-spin_8s_linear_infinite] motion-reduce:animate-none">
              <path
                fillRule="evenodd"
                d="M10.3 1h3.4l.6 3 1.9.8 2.6-1.7 2.4 2.4-1.7 2.6.8 1.9 3 .6v3.4l-3 .6-.8 1.9 1.7 2.6-2.4 2.4-2.6-1.7-1.9.8-.6 3h-3.4l-.6-3-1.9-.8-2.6 1.7-2.4-2.4 1.7-2.6-.8-1.9-3-.6v-3.4l3-.6.8-1.9-1.7-2.6 2.4-2.4 2.6 1.7 1.9-.8ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
              />
            </svg>
          </div>
          <Head
            className="right-2.5 top-[98px]"
            title="Consulting"
            icon={
              <svg className={ic} viewBox="0 0 16 16" fill="#fff">
                <path d="M2 2h8a1.5 1.5 0 0 1 1.5 1.5V8A1.5 1.5 0 0 1 10 9.5H6L3 12V9.5H2A1.5 1.5 0 0 1 .5 8V3.5A1.5 1.5 0 0 1 2 2Z" />
                <path d="M12.8 5.2H14a1.5 1.5 0 0 1 1.5 1.5v4.5A1.5 1.5 0 0 1 14 12.7h-.5V15l-2.6-2.3H8a1.5 1.5 0 0 1-1.4-1h3.9a2.3 2.3 0 0 0 2.3-2.3Z" />
              </svg>
            }
          >
            Tailored advice and guidance to help your business succeed.
            <br />
            From ideation to launch, we are here to support you.
          </Head>
        </Card>

        {/* ===== Discord Experience ===== */}
        <Card className="col-[1] row-[3] max-[1240px]:h-[300px]">
          <Head title="Discord Experience" icon={<FaDiscord className={ic} color="#fff" />}>
            Discord building strategy focuses on creating interactive and engaging elements for your server.
          </Head>
          <svg
            className="absolute left-1/2 top-[196px] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 animate-[sb-ring-spin_20s_linear_infinite] motion-reduce:animate-none"
            viewBox="0 0 220 220"
            fill="none"
          >
            <defs>
              <linearGradient id="bagui-rg1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#5a5a5a" />
                <stop offset=".5" stopColor="#2a2a2a" />
                <stop offset="1" stopColor="#4a4a4a" />
              </linearGradient>
              <linearGradient id="bagui-rg2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3a3a3a" stopOpacity="0" />
                <stop offset=".6" stopColor="#4a4a4a" />
                <stop offset="1" stopColor="#3a3a3a" stopOpacity=".2" />
              </linearGradient>
            </defs>
            <circle cx="110" cy="110" r="72" stroke="url(#bagui-rg1)" strokeWidth={1.2} />
            <circle cx="110" cy="110" r="100" stroke="url(#bagui-rg2)" strokeWidth={1.2} strokeDasharray="180 60 140 248" />
            <circle cx="110" cy="110" r="86" stroke="#262626" strokeWidth={1} />
          </svg>
          <div className={pulse} />
          <div className={`${pulse} [animation-delay:1.4s]`} />
          <div className="absolute left-1/2 top-[196px] grid h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#3d3d3d] bg-[radial-gradient(circle_at_50%_30%,#262626,#141414)] shadow-[0_10px_30px_rgba(0,0,0,.6)]">
            <FaDiscord className="h-[30px] w-[30px]" color="#fff" />
          </div>
        </Card>

        {/* ===== Consulting (dock) ===== */}
        <Card className="col-[2/4] row-[3] max-[1240px]:h-[300px]">
          <Head
            title="Consulting"
            icon={
              <svg className={ic} viewBox="0 0 16 16" fill="#fff">
                <path d="M9.6 1.2 14.8 6.4l-1.4 1.4-1-.3-2.7 2.7.2 2.6-1.4 1.4-2.6-2.6L2.4 15 1 13.6l3.4-3.5-2.6-2.6 1.4-1.4 2.6.2 2.7-2.7-.3-1Z" />
              </svg>
            }
          >
            Leverage the power of blockchain to deliver expert solutions that meet your unique needs.
          </Head>
          <div className="absolute left-[22px] top-[120px] h-[120px] w-[500px] rounded-l-[22px] border border-r-0 border-[#2a2a2a] bg-[linear-gradient(180deg,#171717,#101010)] shadow-[inset_0_1px_0_rgba(255,255,255,.04)]">
            {/* macOS app */}
            <div className={`${app} left-[60px] top-[62px] h-[76px] w-[76px] bg-[linear-gradient(180deg,#3fb6ff_0%,#1d7cf2_100%)] [animation-delay:0s]`}>
              <FaApple className="h-[34px] w-[34px]" color="#fff" />
            </div>
            {/* BagUi */}
            <div className={`${app} left-[168px] top-[58px] h-20 w-20 border border-[#3a3a3a] bg-[linear-gradient(180deg,#2a2a2a,#151515)] [animation-delay:.5s]`}>
              <Image src="/logo.png" alt="BagUi" width={40} height={40} className="h-10 w-10 object-contain" />
            </div>
            <div className="absolute left-[168px] top-[110px] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[#bbb] animate-[sb-dot_3.5s_ease-in-out_infinite] [animation-delay:.5s] motion-reduce:animate-none" />
            {/* terminal */}
            <div className={`${app} left-[274px] top-[62px] h-[74px] w-[74px] border-2 border-[#e8e8e8] bg-[#0b0b0b] [animation-delay:1s]`}>
              <svg width="40" height="30" viewBox="0 0 40 30" fill="none" stroke="#f2f2f2" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6l9 7-9 7M18 24h14" />
              </svg>
            </div>
            {/* crypto wallet */}
            <div className={`${app} left-[370px] top-[66px] h-[70px] w-[70px] bg-[linear-gradient(180deg,#fbe9d7,#f2cfae)] [animation-delay:1.5s]`}>
              <FaEthereum className="h-[38px] w-[30px]" color="#e2761b" />
            </div>
            {/* chart */}
            <div className={`${app} left-[452px] top-[74px] h-[60px] w-[60px] bg-[linear-gradient(180deg,#1f2a3a,#0f1622)] [animation-delay:2s]`}>
              <svg width="40" height="28" viewBox="0 0 40 28" fill="none" strokeWidth={2.4} strokeLinecap="round">
                <path d="M2 22 12 12l7 6L30 6l8 6" stroke="#5aa2ff" />
                <path d="M2 26h36" stroke="#2c3a50" />
              </svg>
            </div>
          </div>
        </Card>

        {/* ===== Smart contract ===== */}
        <Card className="col-[4] row-[2/4] max-[1240px]:h-[376px]">
          <Head
            title="Smart contract development"
            icon={
              <svg className={ic} viewBox="0 0 16 16" fill="#fff">
                <path d="M3.5 1H10l3.5 3.5V14a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Z" />
                <path d="M10 1v3.5h3.5" fill="#bbb" />
              </svg>
            }
          >
            Gas-optimized solutions and custom-built contracts tailored to your specific needs.
          </Head>
          <div className={`absolute inset-0 ${fadeB}`}>
            <div className="absolute inset-0 animate-[sb-float_5s_ease-in-out_infinite] motion-reduce:animate-none">
              <div className="absolute left-[62px] top-[146px] h-[300px] w-[260px] rounded-md border border-[#333] bg-[linear-gradient(180deg,#222_0%,#161616_70%)] [clip-path:polygon(0_0,calc(100%_-_88px)_0,100%_88px,100%_100%,0_100%)]" />
              <div className="absolute left-[234px] top-[146px] h-[88px] w-[88px] rounded-bl-lg bg-[linear-gradient(225deg,#151515_0%,#151515_48%,#3a3a3a_50%,#4a4a4a_100%)] [clip-path:polygon(0_0,100%_100%,0_100%)] [filter:drop-shadow(-4px_6px_8px_rgba(0,0,0,.5))]" />
              <div className="absolute left-[84px] top-[200px] font-['JetBrains_Mono',monospace]">
                <b className="block text-xs font-medium tracking-[0.3px] text-[#cfcfcf]">smrtcntrct</b>
                <pre className="mt-3 font-['JetBrains_Mono',monospace] text-[8.5px] leading-3 text-[#4a4a4a] animate-[sb-code_6s_steps(28,end)_infinite] motion-reduce:animate-none">
                  {`final() public {
  uint256 x = 0x01;
  require(owner);
  emit Deployed(x);
}`}
                </pre>
              </div>
            </div>
          </div>
          <div className="absolute left-[120px] top-[258px] flex h-[46px] w-36 items-center justify-center gap-2.5 rounded-[9px] border border-[#474747] bg-[linear-gradient(180deg,#2e2e2e,#232323)] text-[19px] font-semibold shadow-[0_10px_24px_rgba(0,0,0,.55)] animate-[sb-float_5s_ease-in-out_infinite,sb-glow_2.5s_ease-in-out_infinite] motion-reduce:animate-none">
            Deploy
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round">
              <path d="M2.5 1.5h7l4 4v11h-11z" />
              <path d="M9.5 1.5v4h4" />
              <path d="M8 13V8.5M6 10.5 8 8.5l2 2" strokeLinecap="round" />
            </svg>
          </div>
        </Card>
      </div>
    </div>
  );
}