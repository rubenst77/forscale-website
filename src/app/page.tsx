import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Navigation Header */}
      <header className={styles.header}>
        <div className={`container ${styles.nav}`}>
          <Link href="/" className={styles.logo}>
            For<span>scale</span>
          </Link>
          <div className={styles.navLinks}>
            <Link href="#services" className={styles.navLink}>Services</Link>
            <Link href="#xlead" className={styles.navLink}>XLead</Link>
            <Link href="https://xlead.app" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.875rem" }}>
              Go to App
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={`${styles.heroContent} animate-fade-up`}>
            <span className={styles.heroBadge}>Enterprise AI Solutions</span>
            <h1 className={styles.heroTitle}>Scale Revenue with Autonomous Intelligence.</h1>
            <p className={styles.heroSubtitle}>
              Forscale engineers enterprise-grade AI infrastructure that automates lead generation, enriches CRM data, and fills your pipeline—allowing your sales teams to focus entirely on closing.
            </p>
            <div className={styles.heroActions}>
              <Link href="mailto:contact@forscale.ai" className="btn-primary">Book a Strategy Call</Link>
              <Link href="#xlead" className="btn-secondary">Discover XLead</Link>
            </div>
            
            <div className={`${styles.socialProof} animate-fade-up delay-2`}>
              <p>Trusted by forward-thinking sales teams</p>
              {/* Optional: Add grayed-out company logos here in the future */}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Intelligent Systems. Tangible Growth.</h2>
          <p className={styles.sectionSubtitle}>
            We don't just build chatbots. We develop end-to-end operational AI that integrates deeply into your existing workflows.
          </p>
          <div className={styles.grid}>
            {/* Card 1 */}
            <div className="card animate-fade-up">
              <div className={styles.cardIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
              </div>
              <h3 className={styles.cardTitle}>Precision Targeting</h3>
              <p className={styles.cardDesc}>Leverage custom LLM pipelines to identify your exact Ideal Customer Profile across the entire web.</p>
            </div>
            
            {/* Card 2 */}
            <div className="card animate-fade-up delay-1">
              <div className={styles.cardIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              </div>
              <h3 className={styles.cardTitle}>Data Enrichment</h3>
              <p className={styles.cardDesc}>Automatically extract and verify decision-maker contacts with 99% accuracy in real-time.</p>
            </div>

            {/* Card 3 */}
            <div className="card animate-fade-up delay-2">
              <div className={styles.cardIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
              </div>
              <h3 className={styles.cardTitle}>CRM Synchronization</h3>
              <p className={styles.cardDesc}>Seamless two-way integration with major CRMs including Odoo, Salesforce, and Hubspot.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="xlead" className={styles.section}>
        <div className="container">
          <div className={styles.productShowcase}>
            <span className={styles.heroBadge} style={{ marginBottom: "1rem" }}>Our Flagship Product</span>
            <h2 className={styles.sectionTitle}>Meet XLead: Your Autonomous Rep.</h2>
            <p className={styles.sectionSubtitle} style={{ margin: "0 auto" }}>
              XLead is a comprehensive B2B lead generation engine. Give it a target, and it autonomously scrapes the web, bypasses anti-bot protections, and delivers verified decision-makers directly to your dashboard.
            </p>
            
            <div className={styles.metricsGrid}>
              <div className={styles.metric}>
                <div className={styles.metricValue}>10x</div>
                <div className={styles.metricLabel}>Faster Prospecting</div>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricValue}>Zero</div>
                <div className={styles.metricLabel}>Manual Data Entry</div>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricValue}>100%</div>
                <div className={styles.metricLabel}>Verified Delivery</div>
              </div>
            </div>

            <Link href="https://xlead.app" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "1rem 2.5rem", fontSize: "1.125rem" }}>
              Access XLead Platform
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <div className={styles.logo}>For<span>scale</span></div>
              <p>Engineering the next generation of sales teams leveraging AI to outpace the competition.</p>
            </div>
            <div className={styles.heroActions}>
              <Link href="mailto:contact@forscale.ai" className="btn-secondary">Contact Us</Link>
              <Link href="https://xlead.app" target="_blank" rel="noopener noreferrer" className="btn-primary">Go to XLead</Link>
            </div>
          </div>
          
          <div className={styles.footerBottom}>
            <div>&copy; {new Date().getFullYear()} Forscale.ai. All rights reserved.</div>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              <Link href="#" className={styles.navLink}>Privacy Policy</Link>
              <Link href="#" className={styles.navLink}>Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
