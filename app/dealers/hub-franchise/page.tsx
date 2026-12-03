import type { Metadata } from "next";
import { Suspense } from "react";
import HubFranchisePageView from "@/components/HubFranchisePageView";
import FranchiseComingSoon from "@/components/FranchiseComingSoon";
import CatLoader from "@/components/ui/CatLoader";
import { FEATURES } from "@/lib/site";

export const metadata: Metadata = {
  title: FEATURES.franchiseApplications
    ? "Regional Hub Franchise Application"
    : "Regional Hub Franchise Application — Coming Soon",
  description:
    "Apply to become a REDCAT Regional Hub Franchisee across Sri Lanka.",
  alternates: {
    canonical: "https://redcat.lk/dealers/hub-franchise",
  },
  ...(FEATURES.franchiseApplications
    ? {}
    : { robots: { index: false, follow: false } }),
};

export default function HubFranchisePage() {
  if (!FEATURES.franchiseApplications) {
    return <FranchiseComingSoon kind="hub" />;
  }

  return (
    <Suspense
      fallback={
        <div className="grid min-h-[36rem] place-items-center bg-paper">
          <CatLoader />
        </div>
      }
    >
      <HubFranchisePageView />
    </Suspense>
  );
}
