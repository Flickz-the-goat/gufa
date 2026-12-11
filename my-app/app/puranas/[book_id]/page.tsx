import { Suspense } from "react";
import BookContent from "./BookContent";

export default function SadhanaItemPage() {
  return (
    <Suspense fallback={<div>Loading sadhana...</div>}>
      <BookContent />
    </Suspense>
  );
}
