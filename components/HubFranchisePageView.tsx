"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  GraduationCap,
  Wallet,
} from "lucide-react";
import FranchiseApplication from "@/components/FranchiseApplication";
import { SELECTION_PROCESS } from "@/lib/hubFranchise";

const HIGHLIGHTS = [
  {
    icon: Wallet,
    title: "LKR 2–2.5M",
    en: "Proposed franchise fee",
    si: "යෝජිත ගාස්තුව (රු. මිලියන)",
  },
  {
    icon: Building2,
    title: "1,500+ sq. ft.",
    en: "Minimum Hub space",
    si: "අවම ඉඩකඩ (වර්ග අඩි)",
  },
  {
    icon: Clock,
    title: "5–10 AM · 5–9 PM",
    en: "Morning & evening shifts",
    si: "උදෑසන හා සවස මෙහෙයුම්",
  },
  {
    icon: GraduationCap,
    title: "10–20 Points",
    en: "Per regional hub",
    si: "එක් ප්‍රාදේශීය Hub එකකට",
  },
];

export default function HubFranchisePageView() {
  return (
    <>
      {/* Hero */}
      <section className="rc-grain relative isolate overflow-clip bg-brand pb-16 pt-10 text-white sm:pb-24 sm:pt-14">
        <div className="mx-auto max-w-6xl px-5">
          <p className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white">
            <span className="h-2 w-2 rounded-full bg-brand" />
            YOUR BUSINESS. OUR TECHNOLOGY. OUR EQUIPMENT. OUR NETWORK.
          </p>

          <h1 className="mt-5 max-w-4xl text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            Regional Hub Franchise Application
          </h1>
          <p lang="si" className="mt-2 text-xl font-bold text-brand-soft sm:text-2xl">
            ප්‍රාදේශීය Hub ව්‍යාපාරික නියෝජිත අයදුම්පත
          </p>
          <p className="mt-3 max-w-2xl text-base font-medium text-white/90 sm:text-lg">
            Complete the applicable fields. Have your preferred hub, investment, premises and transport details ready.
          </p>
          <p lang="si" className="mt-1 max-w-2xl text-sm font-medium text-white/80">
            අදාළ තොරතුරු සම්පූර්ණ කරන්න. ඔබේ කැමති Hub ස්ථානය, ආයෝජනය, ගොඩනැගිලි හා ප්‍රවාහන තොරතුරු සූදානම් කරගන්න.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#apply"
              className="press inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-extrabold text-ink shadow-md transition hover:bg-mist"
            >
              Start application / අයදුම්පත ආරම්භ කරන්න
              <ArrowRight size={16} />
            </a>
            <Link
              href="/dealers/hub-franchise/application-notice"
              className="text-sm font-semibold text-white/90 underline underline-offset-4 hover:text-white"
            >
              Privacy notice &amp; terms / පෞද්ගලිකත්ව නිවේදනය සහ කොන්දේසි
            </Link>
          </div>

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

          <p className="mt-4 text-xs font-medium text-white/85">
            Proposed franchise fee: LKR 2–2.5 million, excluding premises, vehicles, staffing and working capital. / යෝජිත ගාස්තුව රු. මිලියන 2–2.5කි. ගොඩනැගිලි, වාහන, සේවක හා කාරක ප්‍රාග්ධන වියදම් වෙනම වේ.
          </p>
        </div>

        <div
          aria-hidden
          className="absolute inset-x-0 -bottom-px h-12 bg-paper sm:h-16"
          style={{ borderRadius: "50% 50% 0 0 / 100% 100% 0 0" }}
        />
      </section>

      {/* Form Section */}
      <section id="apply" className="scroll-mt-16 bg-paper pb-16 pt-6 sm:pb-20 sm:pt-8">
        <div className="mx-auto max-w-6xl px-5">
          <FranchiseApplication kind="hub" />
        </div>
      </section>

      {/* 11-Step Selection Process */}
      <section className="border-t border-black/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-deep">
            Selection process / තෝරාගැනීමේ ක්‍රියාවලිය
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            How Hub partners are selected.
          </h2>
          <p className="mt-2 text-base text-ink/70">
            Scores alone do not guarantee approval. Verify funds, premises, transport and operational capability. / ලකුණු පමණක් අනුමැතිය සහතික නොකරයි. මූල්‍ය, ගොඩනැගිලි, ප්‍රවාහන හා මෙහෙයුම් හැකියාව තහවුරු කරන්න.
          </p>

          <ol className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {SELECTION_PROCESS.map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-3.5 rounded-2xl border border-black/10 bg-mist/50 p-4"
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
            <li className="flex items-start gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
                <CheckCircle2 size={16} />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-emerald-950">
                  Ready to launch / ආරම්භ කිරීමට සූදානම්
                </h3>
                <p className="mt-0.5 text-xs font-medium text-emerald-800/80">
                  Full operational support from REDCAT HQ. / REDCAT ප්‍රධාන කාර්යාලයේ පූර්ණ සහාය.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
