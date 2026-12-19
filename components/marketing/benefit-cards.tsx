import Link from "next/link";
const cards = [
  {slug:"time-tracking", title:"Track project time", detail:"Start and stop sessions on web or Windows.", icon:"◷", type:"timer"},
  {slug:"reports", title:"Understand team hours", detail:"Compare weekly, monthly and lifetime project totals.", icon:"▥", type:"report"},
  {slug:"daily-ai-summaries", title:"Review work with AI", detail:"Read optional summaries of sampled Windows screenshots.", icon:"✧", type:"summary"},
];
export function BenefitCards(){return <section className="cm-benefits" aria-label="Explore key features"><div className="cm-container cm-benefit-grid">{cards.map(c=><Link key={c.slug} href={'/features/'+c.slug} className="cm-benefit"><div className={'cm-benefit-art '+c.type} aria-hidden="true"><div className="cm-benefit-window"><span>● ● ●</span>{c.type==='timer'?<><strong>01:24:36</strong><i/></>:c.type==='report'?<div className="cm-benefit-bars">{[40,75,55,90,65].map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div>:<><strong>Daily summary</strong><i/><i/><i/></>}</div></div><span className="cm-benefit-icon" aria-hidden="true">{c.icon}</span><div className="cm-benefit-copy"><h2>{c.title}</h2><p>{c.detail}</p><span aria-hidden="true">Explore →</span></div></Link>)}</div></section>}
