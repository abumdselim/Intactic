import { CHATTA_METRO_CASE } from "./data";
import { CaseDetailPage } from "./case-detail-page";

/** Chatta Metro case-study detail — thin wrapper over the shared template. */
export function ChattametroCasePage() {
  return <CaseDetailPage data={CHATTA_METRO_CASE} />;
}
