import { DetailLayout, Questions } from "@/components/marketing/detail-layout";
import { PricingCalculator } from "@/components/marketing/pricing-calculator";
import "../marketing.css";
export const metadata = {
  title: "Pricing | ClockMetric",
  description:
    "Compare A$10 and A$13 monthly plans and estimate the cost of time tracking for your team.",
};
export default function Page() {
  return (
    <DetailLayout
      label="Pricing"
      title="Estimate your monthly cost"
      description="Both plans include project timers, timesheets, reports, leave requests and Windows activity tracking. Add daily AI summaries for the people who need them."
    >
      <PricingCalculator />
      <Questions
        items={[
          [
            "How much would ten people cost?",
            "Ten people without AI cost A$100 a month. If four of them use AI, the total is A$112 a month.",
          ],
          [
            "Does the calculator change my subscription?",
            "No. It only estimates costs in Australian dollars. Review your actual plan in Billing.",
          ],
          [
            "What happens when I promote an employee to Working Admin?",
            "They keep their existing plan and can continue tracking time. Count them once in the calculator.",
          ],
        ]}
      />
    </DetailLayout>
  );
}
