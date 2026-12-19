import { DetailLayout, Questions } from "@/components/marketing/detail-layout";
import { AISummaryPreview } from "@/components/marketing/product-demo";
import { faqs } from "@/lib/marketing";
import "../marketing.css";
export const metadata = { title: "Daily AI summaries | ClockMetric" };
export default function Page() {
  return (
    <DetailLayout
      label="AI summaries"
      title="Review a day of Windows screenshots"
      description="For people with AI enabled, ClockMetric turns sampled screenshots into a daily summary for admins. A browser-only session has no screenshots to summarise."
    >
      <section className="cm-section">
        <div className="cm-container cm-split">
          <div>
            <h2>Compare a summary with its records</h2>
            <p className="cm-lead">
              Choose a sample employee. Open Work records to see which
              screenshots informed the summary.
            </p>
          </div>
          <AISummaryPreview />
        </div>
      </section>
      <Questions
        items={[
          faqs[2],
          [
            "How much does AI cost?",
            "The plan with AI costs A$13 per person per month. You can keep other team members on the A$10 plan.",
          ],
        ]}
      />
    </DetailLayout>
  );
}
