import type { Metadata } from "next";
import { Suspense } from "react";
import PointFranchiseApplication from "@/components/PointFranchiseApplication";
import PrivatePreviewGate from "@/components/PrivatePreviewGate";
import CatLoader from "@/components/ui/CatLoader";

export const metadata: Metadata = {
  title: "REDCAT Point Franchise Application (Private Preview)",
  description: "Private review preview of the REDCAT Point Franchise Application.",
  robots: { index: false, follow: false },
};

export default function PointApplicationPreviewPage() {
  return (
    <PrivatePreviewGate title="REDCAT Point Franchise Application">
      <Suspense
        fallback={
          <div className="grid min-h-[36rem] place-items-center bg-paper">
            <CatLoader />
          </div>
        }
      >
        <PointFranchiseApplication />
      </Suspense>
    </PrivatePreviewGate>
  );
}
