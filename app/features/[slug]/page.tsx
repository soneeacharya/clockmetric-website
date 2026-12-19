import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { featureCatalog } from "@/lib/marketing";
import { DetailLayout, Questions } from "@/components/marketing/detail-layout";
import {
  AISummaryPreview,
  TimerPreview,
  ScreenshotPreview,
  ActivityPreview,
  ReportPreview,
  LeavePreview,
} from "@/components/marketing/product-demo";
import { DashboardPreview } from "@/components/marketing/dashboard-preview";
import "../../marketing.css";
export function generateStaticParams() {
  return featureCatalog.map((f) => ({ slug: f.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const f = featureCatalog.find((f) => f.slug === slug);
  return {
    title: f ? `${f.name} | ClockMetric` : "Feature not found | ClockMetric",
    description: f?.description,
  };
}
function Demo({ slug }: { slug: string }) {
  switch (slug) {
    case "daily-ai-summaries":
      return <AISummaryPreview />;
    case "time-tracking":
    case "desktop-tracker":
      return <TimerPreview />;
    case "screenshots":
      return <ScreenshotPreview />;
    case "keyboard-activity":
      return <ActivityPreview />;
    case "reports":
      return <ReportPreview />;
    case "leave-management":
      return <LeavePreview />;
    default:
      return <DashboardPreview />;
  }
}
export default async function FeaturePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const feature = featureCatalog.find((f) => f.slug === slug);
  if (!feature) notFound();

  return (
    <DetailLayout
      label={feature.name}
      title={feature.headline}
      description={feature.description}
    >
      <section id="feature-demo" className="cm-section">
        <div className="cm-container">
          <div className="cm-section-heading">
            <h2>{feature.name} example</h2>
          </div>
          <div
            className={`cm-feature-demo ${["admin-dashboard", "projects", "employee-management"].includes(slug) ? "cm-feature-demo-wide" : ""}`}
          >
            <Demo slug={slug} />
          </div>
        </div>
      </section>
      <section className="cm-section cm-warm">
        <div className="cm-container cm-split">
          <div>
            <h2>How it works</h2>
            <Link className="cm-text-link" href="/#features">
              Explore more features →
            </Link>
          </div>
          <div className="cm-workflow-list">
            {feature.steps.map((t, i) => (
              <div key={t}>
                <span>{i + 1}</span>
                <p>{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Questions items={[[feature.question, feature.answer]]} />
    </DetailLayout>
  );
}
