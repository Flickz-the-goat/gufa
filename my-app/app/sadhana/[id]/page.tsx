import { Suspense } from "react";
import SadhanaItemContent from "./SadhanaItemContent";

export default function SadhanaItemPage() {
  return (
    <Suspense fallback={<div>Loading sadhana...</div>}>
      <SadhanaItemContent />
    </Suspense>
  );
}
