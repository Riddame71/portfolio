import type { CSSProperties, JSX } from "react";
import type { CaseStudySlug } from "@/content/slugs";
import { Bar, Canvas, Check, Float, Label, Phone, Pill, Tablet, Window } from "./primitives";
import { MealDynamicsVisual } from "./meal-dynamics";

/* ───────────────────────── Zabihah ───────────────────────── */

const pins = [
  { x: 22, y: 34, d: 0 },
  { x: 46, y: 22, d: 400 },
  { x: 64, y: 48, d: 800 },
  { x: 36, y: 64, d: 1200 },
  { x: 74, y: 72, d: 1600 },
  { x: 54, y: 82, d: 2000 },
];

function ZabihahVisual() {
  return (
    <>
      <Tablet className="left-[5%] top-[13%] w-[63%]">
        <div className="flex size-full">
          <div
            className="relative h-full w-[58%] overflow-hidden"
            style={{ background: "linear-gradient(160deg,#0c1914,#0a110f 60%,#0b1312)" }}
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <g stroke="white" strokeOpacity="0.09" strokeWidth="0.5" fill="none">
                <path d="M0 28 L100 20" />
                <path d="M0 58 L100 66" />
                <path d="M0 86 L100 80" />
                <path d="M28 0 L36 100" />
                <path d="M70 0 L62 100" />
                <path d="M88 0 L94 100" />
              </g>
              <path
                d="M8 92 C 30 70, 40 60, 46 22"
                stroke="var(--a)"
                strokeOpacity="0.7"
                strokeWidth="0.9"
                strokeDasharray="2.2 2.2"
                fill="none"
              />
            </svg>
            {pins.map((p, i) => (
              <span
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <span
                  className="absolute inset-0 animate-ping-soft rounded-full bg-[var(--a)]"
                  style={{ animationDelay: `${p.d}ms` }}
                />
                <span
                  className={`relative block rounded-full border-2 border-[#0b1210] bg-[var(--a)] ${i === 1 ? "size-[2cqw]" : "size-[1.2cqw]"}`}
                />
              </span>
            ))}
            <div className="absolute left-[38%] top-[4%] rounded-[0.8cqw] border border-white/10 bg-[#0e1714]/90 px-[0.9cqw] py-[0.7cqw] backdrop-blur">
              <Label className="text-[1cqw]">Nearby</Label>
              <div className="mt-[0.5cqw] flex gap-[0.4cqw]">
                <Bar w="3cqw" tone="accent" className="h-[0.5cqw]" />
                <Bar w="2cqw" className="h-[0.5cqw]" />
              </div>
            </div>
          </div>
          <div className="flex w-[42%] flex-col gap-[0.9cqw] p-[1.3cqw]">
            <div className="flex h-[2.6cqw] items-center gap-[0.6cqw] rounded-full bg-white/[0.06] px-[0.9cqw]">
              <span className="size-[1cqw] rounded-full border border-white/30" />
              <Bar w="40%" className="h-[0.6cqw]" />
            </div>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-[0.8cqw] rounded-[0.8cqw] bg-white/[0.035] p-[0.7cqw]">
                <span
                  className="size-[3.2cqw] shrink-0 rounded-[0.6cqw]"
                  style={{
                    background: `linear-gradient(135deg, color-mix(in oklab, var(--a) ${50 - i * 8}%, #1b2420), #141a18)`,
                  }}
                />
                <div className="flex min-w-0 flex-1 flex-col gap-[0.5cqw]">
                  <Bar w={`${80 - i * 9}%`} tone="strong" className="h-[0.6cqw]" />
                  <Bar w={`${55 - i * 6}%`} className="h-[0.5cqw]" />
                </div>
                <span className="size-[0.8cqw] shrink-0 rounded-full bg-[var(--a)]" />
              </div>
            ))}
          </div>
        </div>
      </Tablet>

      <Phone className="right-[7%] top-[17%] w-[21%] animate-float-slow">
        <div className="flex size-full flex-col gap-[0.9cqw] px-[1.1cqw] pb-[1.2cqw] pt-[3.6cqw]">
          <div className="flex items-center justify-between">
            <Label className="text-[1.3cqw]">Discover</Label>
            <span className="size-[1.8cqw] rounded-full bg-gradient-to-br from-[var(--a)] to-[var(--b)]" />
          </div>
          <div className="h-[2.4cqw] rounded-full bg-white/[0.07]" />
          <div className="flex gap-[0.5cqw]">
            <Pill className="text-[0.8cqw]">Halal</Pill>
            <Pill tone="muted" className="text-[0.8cqw]">Open</Pill>
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="overflow-hidden rounded-[1cqw] bg-white/[0.04]">
              <div
                className="h-[6.5cqw]"
                style={{
                  background: `linear-gradient(135deg, color-mix(in oklab, var(--a) ${38 - i * 10}%, #18221e), color-mix(in oklab, var(--b) 18%, #121715))`,
                }}
              />
              <div className="flex flex-col gap-[0.45cqw] p-[0.8cqw]">
                <Bar w="70%" tone="strong" className="h-[0.6cqw]" />
                <Bar w="45%" className="h-[0.5cqw]" />
              </div>
            </div>
          ))}
          <div className="mt-auto flex justify-around rounded-full bg-white/[0.05] py-[0.8cqw]">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`size-[0.9cqw] rounded-full ${i === 0 ? "bg-[var(--a)]" : "bg-white/20"}`} />
            ))}
          </div>
        </div>
      </Phone>

      <Float className="bottom-[9%] left-[9%]" delay={600}>
        <div className="flex items-center gap-[0.8cqw]">
          <Check />
          <Label>Halal details on every listing</Label>
        </div>
      </Float>
    </>
  );
}

/* ───────────────────────── Cloudpager ───────────────────────── */

const apps = [
  { p: 100, tone: "a" },
  { p: 72, tone: "b" },
  { p: 100, tone: "b" },
  { p: 38, tone: "a" },
  { p: 100, tone: "a" },
  { p: 90, tone: "b" },
];

function CloudpagerVisual() {
  return (
    <>
      <Window className="left-[5%] top-[11%] h-[78%] w-[72%]">
        <div className="flex h-full">
          <div className="flex w-[13%] flex-col items-center gap-[1.4cqw] border-r border-white/[0.06] py-[1.6cqw]">
            <span className="size-[2.4cqw] rounded-[0.7cqw] bg-gradient-to-br from-[var(--a)] to-[var(--b)]" />
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={`size-[1.6cqw] rounded-[0.5cqw] ${i === 1 ? "bg-white/30" : "bg-white/[0.08]"}`} />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-[1.4cqw] p-[1.8cqw]">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-[0.6cqw]">
                <Label className="text-[1.5cqw]">Applications</Label>
                <Bar w="9cqw" className="h-[0.55cqw]" />
              </div>
              <span className="rounded-full bg-[var(--a)] px-[1.2cqw] py-[0.6cqw] text-[1cqw] font-semibold leading-none text-[#06101f]">
                Deliver
              </span>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-[1.1cqw]">
              {apps.map((app, i) => (
                <div key={i} className="flex flex-col justify-between rounded-[1cqw] border border-white/[0.06] bg-white/[0.03] p-[1cqw]">
                  <span
                    className="size-[3cqw] rounded-[0.8cqw]"
                    style={{
                      background: `linear-gradient(135deg, var(--${app.tone}), color-mix(in oklab, var(--${app.tone}) 30%, #0b0d14))`,
                    }}
                  />
                  <div className="flex flex-col gap-[0.55cqw]">
                    <Bar w={`${70 - (i % 3) * 12}%`} tone="strong" className="h-[0.55cqw]" />
                    <div className="h-[0.45cqw] overflow-hidden rounded-full bg-white/[0.08]">
                      <div
                        className={`h-full origin-left rounded-full ${app.p < 100 ? "animate-progress" : ""}`}
                        style={{
                          width: `${app.p}%`,
                          background: `var(--${app.tone})`,
                          animationDelay: `${i * 300}ms`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Window>

      <Float className="right-[4%] top-[24%] w-[27%]" delay={300}>
        <div className="flex items-center justify-between">
          <Label className="text-[1.2cqw]">Workpod</Label>
          <Pill className="text-[0.85cqw]">Live</Pill>
        </div>
        <div className="mt-[1.1cqw] flex flex-col gap-[0.8cqw]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-[0.8cqw]">
              <span className="grid size-[2.2cqw] place-items-center rounded-[0.6cqw] bg-white/[0.06]">
                <span className="h-[0.9cqw] w-[1.3cqw] rounded-[0.2cqw] border border-white/40" />
              </span>
              <Bar w={`${60 - i * 10}%`} className="h-[0.55cqw]" />
              <Check className="ml-auto" />
            </div>
          ))}
        </div>
      </Float>

      <Float className="bottom-[7%] right-[12%]" delay={900}>
        <div className="flex items-center gap-[0.8cqw]">
          <span className="relative flex size-[1cqw]">
            <span className="absolute inset-0 animate-ping-soft rounded-full bg-[var(--b)]" />
            <span className="relative size-full rounded-full bg-[var(--b)]" />
          </span>
          <Label>Streaming to devices</Label>
        </div>
      </Float>
    </>
  );
}

/* ───────────────────────── Biomedtracker ───────────────────────── */

const lanes = [
  { tag: "Regulatory", events: [18, 63], tone: "a" },
  { tag: "AdComm", events: [41], tone: "b" },
  { tag: "Trial", events: [29, 78], tone: "a" },
];

function BiomedtrackerVisual() {
  return (
    <>
      <Window className="left-[5%] top-[9%] h-[82%] w-[78%]">
        <div className="flex h-full flex-col gap-[1.4cqw] p-[2cqw]">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-[0.6cqw]">
              <Label className="text-[1.5cqw]">Upcoming catalysts</Label>
              <Bar w="11cqw" className="h-[0.55cqw]" />
            </div>
            <div className="flex gap-[0.4cqw] rounded-full bg-white/[0.05] p-[0.35cqw]">
              {["Q1", "Q2", "Q3", "Q4"].map((q, i) => (
                <span
                  key={q}
                  className={`rounded-full px-[0.9cqw] py-[0.45cqw] text-[0.95cqw] font-medium leading-none ${i === 1 ? "bg-white/[0.14] text-white" : "text-white/45"}`}
                >
                  {q}
                </span>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col gap-[1.3cqw] rounded-[1cqw] border border-white/[0.06] bg-white/[0.02] p-[1.4cqw]">
            <div className="pointer-events-none absolute inset-y-[1cqw] left-[24%] right-[1.4cqw] flex justify-between">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="h-full w-px bg-white/[0.06]" />
              ))}
            </div>
            {lanes.map((lane, li) => (
              <div key={lane.tag} className="relative flex items-center">
                <div className="w-[24%]">
                  <Pill tone={lane.tone === "a" ? "accent" : "accent2"} className="text-[0.9cqw]">
                    {lane.tag}
                  </Pill>
                </div>
                <div className="relative h-[2cqw] flex-1">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/[0.08]" />
                  {lane.events.map((x, ei) => (
                    <span
                      key={ei}
                      className="absolute top-1/2 size-[1.5cqw] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[0.3cqw] shadow-[0_0_1.6cqw_var(--glow)]"
                      style={
                        {
                          left: `${x}%`,
                          background: `var(--${lane.tone})`,
                          "--glow": `color-mix(in oklab, var(--${lane.tone}) 70%, transparent)`,
                          opacity: li === 1 && ei === 0 ? 1 : 0.9,
                        } as CSSProperties
                      }
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="relative flex-1 overflow-hidden rounded-[1cqw] border border-white/[0.06] bg-white/[0.02]">
            <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <defs>
                <linearGradient id="bmt-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--a)" stopOpacity="0.35" />
                  <stop offset="1" stopColor="var(--a)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 46 C 18 44, 26 38, 40 40 S 62 30, 76 32 S 98 18, 112 24 S 136 12, 150 16 S 176 8, 200 10 L200 60 L0 60 Z"
                fill="url(#bmt-fill)"
              />
              <path
                d="M0 46 C 18 44, 26 38, 40 40 S 62 30, 76 32 S 98 18, 112 24 S 136 12, 150 16 S 176 8, 200 10"
                fill="none"
                stroke="var(--a)"
                strokeWidth="1.2"
              />
              <line x1="112" y1="0" x2="112" y2="60" stroke="var(--b)" strokeOpacity="0.55" strokeDasharray="2 2" />
            </svg>
            <Label className="absolute left-[1.2cqw] top-[1cqw] text-[0.95cqw]">Likelihood of approval</Label>
          </div>
        </div>
      </Window>

      <Float className="bottom-[6%] right-[4%] w-[30%]" delay={500}>
        <div className="flex items-center justify-between">
          <Label className="text-[1.15cqw]">Regulatory insights</Label>
          <Pill tone="accent2" className="text-[0.85cqw]">New</Pill>
        </div>
        <div className="mt-[1cqw] flex flex-col gap-[0.55cqw]">
          <Bar w="92%" tone="strong" className="h-[0.55cqw]" />
          <Bar w="74%" className="h-[0.55cqw]" />
          <Bar w="58%" className="h-[0.55cqw]" />
        </div>
      </Float>
    </>
  );
}

/* ───────────────────────── PackageX ───────────────────────── */

const parcels = [
  { s: "Received", t: "accent" as const },
  { s: "Notified", t: "accent2" as const },
  { s: "Collected", t: "muted" as const },
  { s: "Received", t: "accent" as const },
];

function PackageXVisual() {
  return (
    <>
      <Window className="left-[4%] top-[14%] h-[72%] w-[58%]">
        <div className="flex flex-col gap-[1cqw] p-[1.8cqw]">
          <div className="flex items-center justify-between">
            <Label className="text-[1.5cqw]">Mailroom</Label>
            <Bar w="8cqw" className="h-[0.55cqw]" />
          </div>
          {parcels.map((row, i) => (
            <div key={i} className="flex items-center gap-[1cqw] rounded-[0.9cqw] border border-white/[0.05] bg-white/[0.025] p-[0.9cqw]">
              <span className="grid size-[2.6cqw] shrink-0 place-items-center rounded-[0.6cqw] bg-white/[0.06]">
                <span className="size-[1.3cqw] rounded-[0.25cqw] border border-[var(--a)]/70" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-[0.5cqw]">
                <Bar w={`${72 - i * 7}%`} tone="strong" className="h-[0.55cqw]" />
                <Bar w={`${44 - i * 4}%`} className="h-[0.5cqw]" />
              </div>
              <Pill tone={row.t} className="text-[0.85cqw]">
                {row.s}
              </Pill>
            </div>
          ))}
        </div>
      </Window>

      <Phone className="right-[9%] top-[7%] w-[25%]">
        <div className="relative size-full" style={{ background: "linear-gradient(180deg,#121317,#0b0c10)" }}>
          <div className="absolute inset-x-[10%] top-[16%] h-[44%] rotate-[-4deg] rounded-[0.8cqw] bg-[#e9e6df] p-[1cqw] shadow-[0_1.5cqw_3cqw_rgb(0_0_0/0.6)]">
            <div className="flex flex-col gap-[0.5cqw]">
              <span className="block h-[0.6cqw] w-[60%] rounded-full bg-black/60" />
              <span className="block h-[0.45cqw] w-[45%] rounded-full bg-black/30" />
              <span className="block h-[0.45cqw] w-[52%] rounded-full bg-black/30" />
            </div>
            <div className="mt-[1.1cqw] flex h-[5cqw] items-stretch gap-[0.25cqw]">
              {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1].map((w, i) => (
                <span key={i} className="bg-black/80" style={{ width: `${w * 0.22}cqw` }} />
              ))}
            </div>
          </div>
          <div className="absolute inset-x-[6%] top-[12%] h-[52%]">
            {["left-0 top-0 border-l-2 border-t-2 rounded-tl-[1cqw]", "right-0 top-0 border-r-2 border-t-2 rounded-tr-[1cqw]", "left-0 bottom-0 border-l-2 border-b-2 rounded-bl-[1cqw]", "right-0 bottom-0 border-r-2 border-b-2 rounded-br-[1cqw]"].map((c) => (
              <span key={c} className={`absolute size-[2.6cqw] border-[var(--a)] ${c}`} />
            ))}
            <span className="absolute inset-x-[4%] h-[0.3cqw] animate-scan rounded-full bg-[var(--a)] shadow-[0_0_2cqw_0.4cqw_var(--a)]" />
          </div>
          <div className="absolute inset-x-[5%] bottom-[4%] rounded-[1.2cqw] border border-white/10 bg-[#171920]/95 p-[1.1cqw]">
            <div className="flex items-center gap-[0.7cqw]">
              <Check />
              <Label className="text-[1.05cqw]">Recipient matched</Label>
            </div>
            <div className="mt-[0.9cqw] flex flex-col gap-[0.5cqw]">
              <Bar w="80%" tone="strong" className="h-[0.55cqw]" />
              <Bar w="55%" className="h-[0.5cqw]" />
            </div>
          </div>
        </div>
      </Phone>

      <Float className="bottom-[8%] left-[40%]" delay={700}>
        <div className="flex items-center gap-[0.8cqw]">
          <span className="relative flex size-[1cqw]">
            <span className="absolute inset-0 animate-ping-soft rounded-full bg-[var(--a)]" />
            <span className="relative size-full rounded-full bg-[var(--a)]" />
          </span>
          <Label>Recipient notified</Label>
        </div>
      </Float>
    </>
  );
}

/* ───────────────────────── Saudi Energy ───────────────────────── */

const usage = [46, 58, 52, 70, 88, 100, 94, 76, 60, 50];

function BillScreen({ rtl }: { rtl?: boolean }) {
  const t = rtl
    ? { due: "المبلغ المستحق", pay: "ادفع الآن", usage: "الاستهلاك" }
    : { due: "Amount due", pay: "Pay now", usage: "Usage" };
  return (
    <div dir={rtl ? "rtl" : "ltr"} className="flex size-full flex-col gap-[1cqw] px-[1.2cqw] pb-[1.3cqw] pt-[3.6cqw]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[0.6cqw]">
          <span className="size-[1.9cqw] rounded-full bg-gradient-to-br from-[var(--a)] to-[var(--b)]" />
          <Bar w="5cqw" tone="strong" className="h-[0.6cqw]" />
        </div>
        <span className="rounded-full bg-white/[0.07] px-[0.7cqw] py-[0.35cqw] text-[0.8cqw] font-medium text-white/70">
          {rtl ? "EN" : "ع"}
        </span>
      </div>
      <div
        className="rounded-[1.2cqw] p-[1.1cqw]"
        style={{
          background: "linear-gradient(145deg, color-mix(in oklab, var(--a) 26%, #10161a), #0f1317)",
          boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--a) 35%, transparent)",
        }}
      >
        <Label className="text-[0.95cqw] text-white/60">{t.due}</Label>
        <div className="mt-[0.8cqw] flex items-end gap-[0.5cqw]">
          <span className="block h-[1.6cqw] w-[45%] rounded-[0.4cqw] bg-white/80" />
          <span className="block h-[0.9cqw] w-[16%] rounded-[0.3cqw] bg-white/35" />
        </div>
        <span className="mt-[1cqw] block rounded-full bg-[var(--a)] py-[0.65cqw] text-center text-[0.95cqw] font-semibold leading-none text-[#04211c]">
          {t.pay}
        </span>
      </div>
      <Label className="text-[0.95cqw] text-white/60">{t.usage}</Label>
      {/* The real app keeps usage charts on a left-to-right timeline in Arabic too. */}
      <div dir="ltr" className="flex h-[7cqw] items-end gap-[0.45cqw]">
        {usage.map((h, i) => (
          <span
            key={i}
            className="flex-1 origin-bottom animate-bar rounded-t-[0.35cqw]"
            style={{
              height: `${h}%`,
              animationDelay: `${i * 140}ms`,
              background:
                i === 5
                  ? "var(--a)"
                  : "linear-gradient(180deg, color-mix(in oklab, var(--b) 55%, transparent), color-mix(in oklab, var(--b) 12%, transparent))",
            }}
          />
        ))}
      </div>
      <div className="mt-auto grid grid-cols-4 gap-[0.6cqw]">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="aspect-square rounded-[0.7cqw] bg-white/[0.06]" />
        ))}
      </div>
    </div>
  );
}

function SaudiEnergyVisual() {
  return (
    <>
      <Phone className="left-[19%] top-[8%] w-[24%]">
        <BillScreen />
      </Phone>
      <Phone className="left-[49%] top-[14%] w-[24%] animate-float-slow">
        <BillScreen rtl />
      </Phone>
      <Float className="bottom-[10%] left-[4%]" delay={400}>
        <div className="flex items-center gap-[0.8cqw]">
          <Check />
          <Label>Bill paid</Label>
        </div>
      </Float>
      <Float className="right-[4%] top-[22%]" delay={1100}>
        <div className="flex items-center gap-[0.8cqw]">
          <span className="text-[1.3cqw] font-semibold leading-none text-[var(--b)]">EN · ع</span>
          <Label className="text-white/60">Bilingual, RTL-ready</Label>
        </div>
      </Float>
    </>
  );
}

/* ───────────────────────── Registry ───────────────────────── */

const registry: Record<CaseStudySlug, () => JSX.Element> = {
  zabihah: ZabihahVisual,
  cloudpager: CloudpagerVisual,
  biomedtracker: BiomedtrackerVisual,
  packagex: PackageXVisual,
  "saudi-energy": SaudiEnergyVisual,
  "meal-dynamics": MealDynamicsVisual,
};

export function ProductVisual({
  slug,
  accent,
  accent2,
}: {
  slug: CaseStudySlug;
  accent: string;
  accent2: string;
}) {
  const Composition = registry[slug];
  return (
    <Canvas accent={accent} accent2={accent2}>
      <Composition />
    </Canvas>
  );
}
