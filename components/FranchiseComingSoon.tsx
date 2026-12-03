import Link from "next/link";
import { ArrowLeft, Clock, Mail } from "lucide-react";

export default function FranchiseComingSoon({
  kind = "hub",
}: {
  kind?: "hub" | "point";
}) {
  const isHub = kind === "hub";
  const title = isHub
    ? "Regional Hub Franchise Application"
    : "REDCAT Point Franchise Application";

  return (
    <>
      <section className="rc-grain relative isolate overflow-clip bg-brand pb-16 pt-12 text-white sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">
            <Clock size={14} className="text-brand" />
            Coming Soon
          </p>
          <h1 className="mt-5 text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base font-medium text-white/90 sm:text-lg">
            Online applications are currently under final review and will open to the public soon.
          </p>
        </div>

        <div
          aria-hidden
          className="absolute inset-x-0 -bottom-px h-12 bg-paper sm:h-16"
          style={{ borderRadius: "50% 50% 0 0 / 100% 100% 0 0" }}
        />
      </section>

      <section className="bg-paper pb-20 pt-8 sm:pb-28 sm:pt-12">
        <div className="mx-auto max-w-2xl px-5">
          <div className="rounded-[2rem] border border-black/10 bg-white p-8 text-center shadow-xl shadow-black/5 sm:p-12">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Clock size={28} />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Applications Opening Soon
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink/75">
              Thank you for your interest in partnering with RedCat. Our online franchise application portal is being finalized and will be available shortly.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/dealers"
                className="press inline-flex items-center gap-2 rounded-full border-2 border-black/15 px-6 py-3 text-sm font-bold text-ink transition hover:border-ink"
              >
                <ArrowLeft size={16} />
                Back to Franchise Overview
              </Link>
              <Link
                href="/contact"
                className="press inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-extrabold text-white shadow-md shadow-brand/20 transition hover:bg-brand-deep"
              >
                <Mail size={16} />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
