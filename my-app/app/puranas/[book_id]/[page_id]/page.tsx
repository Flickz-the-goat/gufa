import { Suspense } from "react";
import Page from "./PageContent";

export default function PageItemPage() {
  return (
    <Suspense fallback={<div>Loading sadhana...</div>}>
      <Page />
    </Suspense>
  );
}
