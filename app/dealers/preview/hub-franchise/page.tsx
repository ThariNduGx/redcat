import type { Metadata } from "next";
import { Suspense } from "react";
import HubFranchisePageView from "@/components/HubFranchisePageView";
import PrivatePreviewGate from "@/components/PrivatePreviewGate";
import CatLoader from "@/components/ui/CatLoader";

export const metadata: Metadata = {
  title: "Regional Hub Franchise Application (Private Preview)",
  description: "Private review preview of the REDCAT Regional Hub Franchise Application.",
  robots: { index: false, follow: false },
};

export default function HubFranchisePreviewPage() {
  return (
    <PrivatePreviewGate title="Regional Hub Franchise Application">
      <Suspense
        fallback={
          <div className="grid min-h-[36rem] place-items-center bg-paper">
            <CatLoader />
          </div>
        }
      >
        <HubFranchisePageView />
      </Suspense>
    </PrivatePreviewGate>
  );
}
