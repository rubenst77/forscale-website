import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={`${styles.heroContent} animate-fade-up`}>
            <h1 className={styles.heroTitle}>Scale Revenue with Autonomous Intelligence.</h1>
            <p className={styles.heroSubtitle}>
              Forscale engineers enterprise-grade AI infrastructure that automates lead generation, enriches CRM data, and fills your pipeline—allowing your sales teams to focus entirely on closing.
            </p>
            <div className={styles.heroActions}>
              <Link href="#contact" className="btn-primary">Book a Strategy Call</Link>
              <Link href="#xlead" className="btn-secondary">Discover XLead &rarr;</Link>
            </div>
            <div className={styles.socialProof}>
              Trusted by forward-thinking sales teams across Europe
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Intelligent Systems. Tangible Growth.</h2>
          <p className={styles.sectionSubtitle}>
            We don't just build chatbots. We develop end-to-end operational AI that integrates deeply into your existing workflows.
          </p>
          <div className={styles.grid}>
            <div className="card animate-fade-up">
              <div style={{ color: "var(--primary)", marginBottom: "1rem" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
              </div>
              <h3>Precision Targeting</h3>
              <p style={{ color: "#475569" }}>Leverage custom LLM pipelines to identify your exact ICP across the web.</p>
            </div>
            <div className="card animate-fade-up delay-1">
              <div style={{ color: "var(--primary)", marginBottom: "1rem" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              </div>
              <h3>Data Enrichment</h3>
              <p style={{ color: "#475569" }}>Automatically extract and verify decision-maker contacts with 99% accuracy.</p>
            </div>
            <div className="card animate-fade-up delay-2">
              <div style={{ color: "var(--primary)", marginBottom: "1rem" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
              </div>
              <h3>CRM Synchronization</h3>
              <p style={{ color: "#475569" }}>Seamless two-way integration with Odoo, Salesforce, and Hubspot.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="xlead" className={styles.section} style={{ background: "var(--background)" }}>
        <div className="container">
          <div className={styles.productShowcase}>
            <span className={styles.productBadge}>OUR FLAGSHIP PRODUCT</span>
            <h2 className={styles.sectionTitle}>Meet XLead: Your Autonomous Sales Representative.</h2>
            <p className={styles.sectionSubtitle} style={{ margin: "0 auto 2rem" }}>
              XLead is a comprehensive B2B lead generation engine. Give it a target, and it autonomously scrapes the web, filters irrelevant companies, bypasses anti-bot protections, and delivers a pristine, verified list of decision-makers directly to your dashboard.
            </p>
            
            <div className={styles.metricsGrid}>
              <div className={styles.metric}>
                <div className={styles.metricValue}>10x</div>
                <div className={styles.metricLabel}>Faster prospecting</div>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricValue}>0</div>
                <div className={styles.metricLabel}>Manual data entry</div>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricValue}>100%</div>
                <div className={styles.metricLabel}>Verified delivery</div>
              </div>
            </div>

            <Link href="https://app.forscale.ai" className="btn-primary" target="_blank" rel="noopener noreferrer">Try XLead for Free</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <h2 className={`${styles.sectionTitle} ${styles.footerTitle}`}>Ready to automate your pipeline?</h2>
          <p className={styles.footerSubtitle}>Join the next generation of sales teams leveraging AI to outpace the competition.</p>
          <Link href="#contact" className="btn-primary">Start Scaling Today</Link>
          
          <div className={styles.footerBottom}>
            &copy; {new Date().getFullYear()} Forscale.ai. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
