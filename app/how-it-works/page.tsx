import { DetailLayout, Questions } from "@/components/marketing/detail-layout";
import { TimerPreview } from "@/components/marketing/product-demo";
import { faqs } from "@/lib/marketing";
import "../marketing.css";
export const metadata = { title: "How time tracking works | ClockMetric" };
export default function Page() {
  return (
    <DetailLayout
      label="How it works"
      title="Set up your first project"
      description="Create a workspace, invite your team and assign everyone to an active project. Explain what the tracker records before your team starts."
    >
      <section className="cm-section">
        <div className="cm-container cm-split">
          <div>
            <h2>Try a session</h2>
            <div className="cm-workflow-list">
              {[
                "Use the browser for time only. The Windows app also records screenshots and keyboard and mouse activity.",
                "Select a project and press Start. Stop the timer when you finish or switch projects.",
                "Check your hours in My Timesheet. Admins can review the team’s hours in Reports.",
              ].map((s, i) => (
                <div key={s}>
                  <span>{i + 1}</span>
                  <p>{s}</p>
                </div>
              ))}
            </div>
          </div>
          <TimerPreview />
        </div>
      </section>
      <Questions items={[faqs[1], faqs[4]]} />
    </DetailLayout>
  );
}
