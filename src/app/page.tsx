import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "ForScale | AI Lead Systems and XLEAD",
  description:
    "ForScale builds AI solutions, websites, integrations and XLEAD, a B2B lead generation platform for sales teams.",
  alternates: { canonical: "https://forscale.ai" },
  robots: { index: true, follow: true },
};

const dashboardStats = [
  ["Lead Score", "94", "Excellent"],
  ["New Contacts", "1,284", "+31% vs last week"],
  ["Opportunities", "342", "+18% vs last week"],
];

const process = [
  ["Find", "Identify ideal prospects across targeted markets."],
  ["Enrich", "Verify companies, contacts and buying signals."],
  ["Engage", "Prepare clean data for outreach and CRM workflows."],
  ["Convert", "Prioritize opportunities your sales team can act on."],
];

const services = [
  ["Lead Generation", "Find and attract high-quality leads tailored to your ICP."],
  ["Web Development", "Fast, modern and conversion-focused websites."],
  ["System Integration", "Connect your tools, CRMs and internal workflows."],
  ["AI Solutions", "Smart automations that save time and drive results."],
];

const sources = [
  ["LinkedIn", "842", "86%"],
  ["Website", "324", "58%"],
  ["Google", "118", "42%"],
  ["Referrals", "86", "28%"],
];

const funnel = [
  ["Identify", "Find potential leads"],
  ["Qualify", "Verify and score"],
  ["Engage", "Start conversations"],
  ["Convert", "Close more deals"],
];

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <nav className={`container ${styles.nav}`} aria-label="Main navigation">
          <Link href="/" className={styles.logo} aria-label="ForScale home">
            ForScale<span>.</span>
          </Link>
          <div className={styles.navLinks}>
            <Link href="#xlead">XLead</Link>
            <Link href="#expertise">Expertise</Link>
            <Link href="#approach">Approach</Link>
            <Link href="/blog">Blog</Link>
            <Link href="#contact" className={styles.navAction}>
              Start a project <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={`container ${styles.heroPanel}`}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>AI lead systems</p>
            <h1>
              Smarter systems.
              <br />
              Better leads.
              <br />
              <span>Real growth.</span>
            </h1>
            <p>
              ForScale builds intelligent solutions that find leads, automate
              outreach and drive your business forward. Our flagship product,
              XLead, turns prospecting into a predictable growth engine.
            </p>
            <div className={styles.actions}>
              <Link href="mailto:contact@forscale.ai" className="btn-primary">
                Book a demo <span aria-hidden="true">-&gt;</span>
              </Link>
              <Link href="#xlead" className="btn-secondary">
                Explore XLead
              </Link>
            </div>
          </div>

          <div className={styles.heroStage} aria-label="XLead visual dashboard">
            <span className={`${styles.spark} ${styles.sparkOne}`} />
            <span className={`${styles.spark} ${styles.sparkTwo}`} />
            <span className={`${styles.spark} ${styles.sparkThree}`} />
            <div className={styles.orbit} />
            <div className={`${styles.iconNode} ${styles.nodeSearch}`}>⌕</div>
            <div className={`${styles.iconNode} ${styles.nodePeople}`}>oo</div>
            <div className={`${styles.iconNode} ${styles.nodeChart}`}>▥</div>
            <div className={styles.platform} />
            <div className={styles.engineCard}>
              <small>XLead Engine</small>
              <div className={styles.radialScore}>
                <span>87</span>
                <small>Lead Score</small>
              </div>
            </div>
            <div className={`${styles.floatCard} ${styles.contactCard}`}>
              <small>Contacts</small>
              <strong>1,284</strong>
              <span>+31% this week</span>
            </div>
            <div className={`${styles.floatCard} ${styles.opportunityCard}`}>
              <small>Opportunities</small>
              <div className={styles.microBars}>
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="xlead" className={`${styles.dashboardSection} reveal`}>
        <div className={`container ${styles.dashboardPanel}`}>
          <aside className={styles.sidebar} aria-hidden="true">
            <span />
            <i />
            <i />
            <i />
            <i />
            <i />
          </aside>
          <div className={styles.dashboardContent}>
            <div className={styles.dashboardTop}>
              <p>XLead Dashboard</p>
              <span>This week</span>
            </div>
            <div className={styles.statsGrid}>
              {dashboardStats.map(([label, value, note]) => (
                <article className={styles.statCard} key={label}>
                  <p>{label}</p>
                  <strong>{value}</strong>
                  <span>{note}</span>
                  <div className={styles.lineChart}>
                    <i />
                  </div>
                </article>
              ))}
            </div>
            <div className={styles.dashboardLower}>
              <article className={styles.sourcesCard}>
                <h3>Top Sources</h3>
                {sources.map(([name, value, width]) => (
                  <div className={styles.sourceRow} key={name}>
                    <span>{name}</span>
                    <i style={{ width }} />
                    <strong>{value}</strong>
                  </div>
                ))}
              </article>
              <article className={styles.activityCard}>
                <h3>Recent Activity</h3>
                <p><span /> New lead captured <small>2m ago</small></p>
                <p><span /> Contact enriched <small>15m ago</small></p>
                <p><span /> Opportunity created <small>1h ago</small></p>
                <p><span /> Email sequence sent <small>2h ago</small></p>
              </article>
              <article className={styles.pipelineCard}>
                <h3>Pipeline</h3>
                <div className={styles.funnelIcon}>
                  <i />
                  <i />
                  <i />
                </div>
                <strong>342</strong>
                <span>Active opportunities</span>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="approach" className={`${styles.processStrip} reveal`}>
        <div className="container">
          <div className={styles.processGrid}>
            {process.map(([title, text], index) => (
              <article className={styles.processItem} key={title}>
                <div className={styles.processIcon}>{index + 1}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className={`${styles.services} reveal`}>
        <div className="container">
          <div className={styles.sectionIntro}>
            <p className={styles.kicker}>What we do</p>
            <h2>AI systems that solve real growth problems.</h2>
            <p>
              Strategy, design and engineering for B2B teams that need clean
              lead generation, modern websites and connected systems.
            </p>
          </div>
          <div className={styles.serviceGrid}>
            {services.map(([title, text]) => (
              <article className={styles.serviceCard} key={title}>
                <div className={styles.serviceVisual}>
                  <span />
                  <i />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.funnelSection} reveal`}>
        <div className={`container ${styles.funnelPanel}`}>
          <div className={styles.leadCloud} aria-hidden="true">
            {Array.from({ length: 24 }).map((_, index) => (
              <span key={index} />
            ))}
          </div>
          <div className={styles.funnelVisual} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <strong>342</strong>
          </div>
          <div className={styles.funnelText}>
            {funnel.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.metrics} reveal`}>
        <div className="container">
          <div className={styles.metricGrid}>
            <article>
              <strong>10x</strong>
              <p>Faster manual prospecting</p>
            </article>
            <article>
              <strong>24/7</strong>
              <p>Continuous search and enrichment</p>
            </article>
            <article>
              <strong>CRM</strong>
              <p>Ready pipeline for your sales team</p>
            </article>
          </div>
        </div>
      </section>

      <section id="contact" className={`${styles.cta} reveal`}>
        <div className={`container ${styles.ctaPanel}`}>
          <p className={styles.kicker}>Ready when you are</p>
          <h2>Build a cleaner lead engine for your business.</h2>
          <p>
            Tell us your market, sales process and ICP. We will map the fastest
            path to a lead generation system that your team can actually use.
          </p>
          <div className={styles.actions}>
            <Link href="mailto:contact@forscale.ai" className="btn-primary">
              Start a project <span aria-hidden="true">-&gt;</span>
            </Link>
            <Link href="https://xlead.app" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Open XLead
            </Link>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerGrid}`}>
          <Link href="/" className={styles.logo}>ForScale<span>.</span></Link>
          <p>AI solutions, websites, integrations and lead generation systems.</p>
          <div>
            <Link href="mailto:contact@forscale.ai">contact@forscale.ai</Link>
            <Link href="https://xlead.app" target="_blank" rel="noopener noreferrer">xlead.app</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
