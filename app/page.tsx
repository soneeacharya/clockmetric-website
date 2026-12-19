import { SiteHeader, SiteFooter, FinalCTA } from "@/components/marketing/site-header";
import { Questions } from "@/components/marketing/detail-layout";
import { BenefitCards } from "@/components/marketing/benefit-cards";
import { DashboardPreview } from "@/components/marketing/dashboard-preview";
import { WorkflowShowcase } from "@/components/marketing/workflow-showcase";
import { Tour } from "@/components/marketing/tour";
import { PricingCalculator } from "@/components/marketing/pricing-calculator";
import { FeatureExplorer } from "@/components/marketing/feature-explorer";
import { faqs } from "@/lib/marketing";
import "./marketing.css";
export default function Home() {
  return (
    <div className="cm-site">
      <a className="cm-skip" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <div id="product-preview">
          <Tour />
        </div>
        <BenefitCards />
        <WorkflowShowcase />
        <section id="features" className="cm-section">
          <div className="cm-container">
            <div className="cm-section-heading">
              <p className="cm-eyebrow">EXPLORE CLOCKMETRIC</p>
              <h2>From the first timer to the weekly report</h2>
            </div>
            <FeatureExplorer />
          </div>
        </section>
        <section className="cm-section cm-warm"><div className="cm-container"><div className="cm-section-heading"><p className="cm-eyebrow">TEAM DASHBOARD</p><h2>See hours, projects and team activity</h2><p>Explore an illustrative workspace with sample data.</p></div><DashboardPreview /></div></section>
        <section className="cm-section cm-role-section"><div className="cm-container"><div className="cm-section-heading"><p className="cm-eyebrow">BUILT FOR REMOTE TEAMS</p><h2>One workspace, two perspectives</h2></div><div className="cm-role-grid"><article><span aria-hidden="true">◷</span><h3>For employees</h3><p>Choose assigned projects, track sessions and review your own timesheet.</p><a className="cm-text-link" href="/features/time-tracking">Explore time tracking →</a></article><article><span aria-hidden="true">▦</span><h3>For admins</h3><p>Manage projects, review team hours and understand recorded activity in context.</p><a className="cm-text-link" href="/features/admin-dashboard">Explore admin dashboard →</a></article></div></div></section>
        <section className="cm-fact-strip" aria-label="Product specifications"><div className="cm-container"><div><strong>14 days</strong><span>Free trial</span></div><div><strong>15 min</strong><span>Windows activity intervals</span></div><div><strong>2 plans</strong><span>With or without AI</span></div><div><strong>Web + Windows</strong><span>Time tracking platforms</span></div></div></section>
        <PricingCalculator />
        <div id="faq">
          <Questions items={faqs} />
        </div>
      <FinalCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
