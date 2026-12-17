import { Fragment } from "react";
import { Bar, Check, Float, Label, Phone, Pill, Window } from "./primitives";

/**
 * Meal Dynamics: a restaurant back office. Repair requests move through
 * priority-based approval chains, vendors quote and invoice, and approved
 * invoices become accounts-payable drafts.
 */

const requests = [
  { priority: "Emergency", tone: "accent", status: "Vendor assigned" },
  { priority: "Critical", tone: "accent2", status: "Awaiting approval" },
  { priority: "Non-critical", tone: "muted", status: "Quote approved" },
  { priority: "Critical", tone: "accent2", status: "Invoice approved" },
  { priority: "Non-critical", tone: "muted", status: "Work completed" },
] as const;

const chain = [
  { role: "GM", state: "done" },
  { role: "Director", state: "done" },
  { role: "VP", state: "current" },
] as const;

function Wrench() {
  return (
    <svg viewBox="0 0 16 16" className="size-[1.35cqw]" fill="none">
      <path
        d="M10.6 2.1a3.4 3.4 0 0 0-4 4.4L2.4 10.7a1.45 1.45 0 0 0 2.05 2.05l4.2-4.2a3.4 3.4 0 0 0 4.4-4l-2.05 2.05-1.95-.5-.5-1.95z"
        stroke="var(--a)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MealDynamicsVisual() {
  return (
    <>
      <Window className="left-[4%] top-[9%] h-[82%] w-[63%]">
        <div className="flex h-full flex-col gap-[1.1cqw] p-[1.8cqw]">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-[0.6cqw]">
              <Label className="text-[1.5cqw]">Repair requests</Label>
              <Bar w="10cqw" className="h-[0.55cqw]" />
            </div>
            <Pill tone="muted" className="text-[0.9cqw]">
              All locations
            </Pill>
          </div>

          <div className="flex flex-col gap-[0.75cqw]">
            {requests.map((r, i) => (
              <div
                key={i}
                className="flex items-center gap-[1cqw] rounded-[0.9cqw] border border-white/[0.05] bg-white/[0.025] p-[0.85cqw]"
              >
                <span className="grid size-[2.5cqw] shrink-0 place-items-center rounded-[0.6cqw] bg-white/[0.06]">
                  <Wrench />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-[0.5cqw]">
                  <Bar w={`${[72, 64, 56, 50, 60][i]}%`} tone="strong" className="h-[0.55cqw]" />
                  <Bar w={`${[44, 39, 34, 30, 36][i]}%`} className="h-[0.5cqw]" />
                </div>
                <Pill tone={r.tone} className="text-[0.82cqw]">
                  {r.priority}
                </Pill>
                <span className="w-[9.6cqw] shrink-0 text-right text-[0.85cqw] font-medium leading-none text-white/55">
                  {r.status}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-auto rounded-[1cqw] border border-white/[0.06] bg-white/[0.02] px-[1.3cqw] py-[1.2cqw]">
            <div className="flex items-center justify-between">
              <Label className="text-[1.05cqw] text-white/60">Approval chain</Label>
              <span className="text-[0.85cqw] font-medium leading-none text-white/45">Store GM → VP</span>
            </div>
            <div className="mt-[1.2cqw] flex items-start px-[0.6cqw]">
              {chain.map((step, i) => (
                <Fragment key={step.role}>
                  {i > 0 ? (
                    <span
                      className="mt-[1cqw] h-px flex-1"
                      style={{
                        background:
                          step.state === "done"
                            ? "var(--a)"
                            : "linear-gradient(90deg, var(--a), rgb(255 255 255 / 0.12))",
                      }}
                    />
                  ) : null}
                  <div className="flex w-[6cqw] flex-col items-center gap-[0.55cqw]">
                    {step.state === "done" ? (
                      <Check className="size-[2cqw]" />
                    ) : (
                      <span className="relative flex size-[2cqw] items-center justify-center">
                        <span className="absolute inset-0 animate-ping-soft rounded-full bg-[var(--b)] opacity-40" />
                        <span className="relative size-[2cqw] rounded-full border-[0.2cqw] border-[var(--b)] bg-[#0b0d14]" />
                      </span>
                    )}
                    <span className="text-[0.85cqw] font-medium leading-none text-white/60">{step.role}</span>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </Window>

      <Phone className="right-[6%] top-[7%] w-[24%]">
        <div className="flex size-full flex-col gap-[0.95cqw] px-[1.3cqw] pb-[1.5cqw] pt-[3.6cqw]">
          <Label className="text-[1.1cqw]">New repair request</Label>
          <div
            className="relative h-[24%] shrink-0 overflow-hidden rounded-[1cqw] border border-white/10"
            style={{
              background:
                "radial-gradient(80% 90% at 30% 25%, color-mix(in oklab, var(--b) 38%, transparent), transparent 70%), linear-gradient(160deg, #1a1d26, #0e1117)",
            }}
          >
            <span className="absolute left-[18%] top-[30%] h-[42%] w-[64%] rounded-[0.6cqw] border border-white/25 bg-white/[0.06]" />
            <span className="absolute left-[24%] top-[38%] h-[16%] w-[52%] rounded-[0.3cqw] bg-black/40" />
            <span className="absolute bottom-[0.6cqw] right-[0.6cqw] rounded-full bg-black/55 px-[0.6cqw] py-[0.35cqw] text-[0.7cqw] font-medium leading-none text-white/80">
              2 photos
            </span>
          </div>
          <span className="text-[0.8cqw] font-medium leading-none text-white/45">Category</span>
          <div className="flex flex-wrap gap-[0.45cqw]">
            {["Oven", "HVAC", "Plumbing"].map((c, i) => (
              <span
                key={c}
                className={
                  i === 0
                    ? "rounded-full bg-[color-mix(in_oklab,var(--a)_18%,transparent)] px-[0.75cqw] py-[0.4cqw] text-[0.78cqw] font-medium leading-none text-[var(--a)] ring-1 ring-inset ring-[color-mix(in_oklab,var(--a)_40%,transparent)]"
                    : "rounded-full bg-white/[0.06] px-[0.75cqw] py-[0.4cqw] text-[0.78cqw] font-medium leading-none text-white/55"
                }
              >
                {c}
              </span>
            ))}
          </div>
          <span className="text-[0.8cqw] font-medium leading-none text-white/45">Priority</span>
          <div className="grid grid-cols-3 gap-[0.3cqw] rounded-[0.8cqw] bg-white/[0.05] p-[0.3cqw]">
            {["Non-critical", "Critical", "Emergency"].map((p, i) => (
              <span
                key={p}
                className={
                  i === 1
                    ? "rounded-[0.55cqw] bg-white/[0.14] py-[0.5cqw] text-center text-[0.68cqw] font-semibold leading-none text-white"
                    : "rounded-[0.55cqw] py-[0.5cqw] text-center text-[0.68cqw] font-medium leading-none text-white/45"
                }
              >
                {p}
              </span>
            ))}
          </div>
          <span className="text-[0.8cqw] font-medium leading-none text-white/45">Details</span>
          <div className="flex flex-col gap-[0.5cqw] rounded-[0.8cqw] bg-white/[0.04] p-[0.85cqw]">
            <Bar w="92%" className="h-[0.5cqw]" />
            <Bar w="78%" className="h-[0.5cqw]" />
            <Bar w="46%" className="h-[0.5cqw]" />
          </div>
          <span className="mt-auto block rounded-full bg-[var(--a)] py-[0.75cqw] text-center text-[0.9cqw] font-semibold leading-none text-[#2a0a10]">
            Submit request
          </span>
        </div>
      </Phone>

      <Float className="bottom-[6%] left-[38%]" delay={600}>
        <div className="flex items-center gap-[0.8cqw]">
          <Check />
          <Label>Invoice approved</Label>
          <span className="text-[1.1cqw] leading-none text-white/35">→</span>
          <Pill tone="accent2" className="text-[0.9cqw]">
            AP draft
          </Pill>
        </div>
      </Float>
    </>
  );
}
