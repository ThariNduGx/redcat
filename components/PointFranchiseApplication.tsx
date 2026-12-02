"use client";

import { Banknote, Clock, MapPin, ShieldCheck } from "lucide-react";
import FranchiseApplication from "@/components/FranchiseApplication";
import { POINT_SELECTION_WORKFLOW } from "@/lib/pointFranchise";

const HIGHLIGHTS = [
  {
    icon: Banknote,
    title: "LKR 1.5–2.0M",
    en: "Proposed turnkey investment",
    si: "යෝජිත ආයෝජනය (රු. මිලියන)",
  },
  {
    icon: Clock,
    title: "9 AM – 5 PM",
    en: "Daytime retail hours",
    si: "දෛනික වෙළඳ සේවා වේලාවන්",
  },
  {
    icon: ShieldCheck,
    title: "100% Cash Flow",
    en: "Zero debtor risk",
    si: "ණය අවදානමකින් තොරයි",
  },
  {
    icon: MapPin,
    title: "930+ Points",
    en: "Exclusive territory",
    si: "අනන්‍ය ව්‍යාපාරික කලාපය",
  },
];

export default function PointFranchiseApplication() {
  return (
    <>
      <section className="rc-grain relative isolate overflow-clip bg-brand pb-16 pt-10 text-white sm:pb-24 sm:pt-14">
        <div className="mx-auto max-w-6xl px-5">
          <p className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">
            <span className="h-2 w-2 rounded-full bg-brand" />
            REDCAT | POINT FRANCHISE
          </p>

          <h1 className="mt-5 max-w-4xl text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            Point Franchise Application
          </h1>
          <p lang="si" className="mt-2 text-xl font-bold text-brand-soft sm:text-2xl">
            අපේක්ෂිත ෆ්‍රැන්චයිස් හිමිකරුවන්ගේ ප්‍රශ්නාවලිය හා සුදුසුකම් ඇගයීම
          </p>
          <p className="mt-3 max-w-2xl text-base font-medium text-white/90 sm:text-lg">
            Stage 1: Initial application (2–3 minutes). Stage 2: Detailed qualification and interview.
          </p>
          <p lang="si" className="mt-1 max-w-2xl text-sm font-medium text-white/80">
            පළමු අදියර: මූලික අයදුම්පත (මිනිත්තු 2–3). දෙවැනි අදියර: සවිස්තර ඇගයීම හා සම්මුඛ පරීක්ෂණය.
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/15 bg-black/15 p-4 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2 text-brand-soft">
                  <item.icon size={17} />
                  <dt className="text-xs font-bold uppercase tracking-wider">{item.en}</dt>
                </div>
                <dd className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  {item.title}
                </dd>
                <p lang="si" className="mt-0.5 text-xs text-white/80">
                  {item.si}
                </p>
              </div>
            ))}
          </dl>
        </div>

        <div
          aria-hidden
          className="absolute inset-x-0 -bottom-px h-12 bg-paper sm:h-16"
          style={{ borderRadius: "50% 50% 0 0 / 100% 100% 0 0" }}
        />
      </section>

      <section id="apply" className="scroll-mt-24 bg-paper pb-16 pt-6 sm:pb-20 sm:pt-8">
        <div className="mx-auto max-w-4xl px-5">
          <FranchiseApplication kind="point" />
        </div>
      </section>

      <section className="border-t border-black/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-deep">
            Selection workflow / තෝරාගැනීමේ ක්‍රියාවලිය
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            How Point partners are selected.
          </h2>
          <p className="mt-2 text-base text-ink/70">
            Multiple applicants are welcomed per Point so we can select the most suitable candidate. / වඩාත් සුදුසු අපේක්ෂකයා තෝරාගැනීම සඳහා එක් Point එකකට අයදුම්කරුවන් කිහිපදෙනෙකුට ඉඩ දෙනු ලැබේ.
          </p>

          <ol className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {POINT_SELECTION_WORKFLOW.map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-3 rounded-2xl border border-black/10 bg-mist/50 p-4"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-xs font-extrabold text-white">
                  {item.step}
                </span>
                <div>
                  <span className="block text-sm font-extrabold text-ink">{item.en}</span>
                  <span lang="si" className="mt-0.5 block text-xs font-medium text-ink/65">
                    {item.si}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
