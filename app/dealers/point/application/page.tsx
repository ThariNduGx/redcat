import type { Metadata } from "next";
import { Suspense } from "react";
import PointFranchiseApplication from "@/components/PointFranchiseApplication";
import FranchiseComingSoon from "@/components/FranchiseComingSoon";
import CatLoader from "@/components/ui/CatLoader";
import { FEATURES } from "@/lib/site";

export const metadata: Metadata = {
  title: FEATURES.franchiseApplications
    ? "REDCAT Point Franchise Application"
    : "REDCAT Point Franchise Application — Coming Soon",
  description:
    "Apply for a REDCAT Point Franchise in Sri Lanka.",
  alternates: {
    canonical: "https://redcat.lk/dealers/point/application",
  },
  ...(FEATURES.franchiseApplications
    ? {}
    : { robots: { index: false, follow: false } }),
};

export default function PointApplicationPage() {
  if (!FEATURES.franchiseApplications) {
    return <FranchiseComingSoon kind="point" />;
  }

  return (
    <Suspense
      fallback={
        <div className="grid min-h-[36rem] place-items-center bg-paper">
          <CatLoader />
        </div>
      }
    >
      <PointFranchiseApplication />
    </Suspense>
  );
}
