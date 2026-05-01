import Link from "next/link";
import styles from "./page.module.css";

const services = [
  {
    number: "01",
    title: "XLead",
    copy: "Motor de prospeção que encontra empresas, decisores e contactos verificados para a tua equipa comercial.",
    meta: "Lead generation",
  },
  {
    number: "02",
    title: "Websites que convertem",
    copy: "Landing pages e websites premium pensados para posicionamento, captação e crescimento real.",
    meta: "Design + engenharia",
  },
  {
    number: "03",
    title: "Integrações",
    copy: "Ligamos CRM, automações, bases de dados e ferramentas internas para acabar com trabalho manual.",
    meta: "Sistemas",
  },
  {
    number: "04",
    title: "IA aplicada",
    copy: "Criamos agentes e workflows que enriquecem dados, qualificam leads e aceleram operações.",
    meta: "Automação",
  },
];

const process = [
  ["01", "Mapear", "Definimos ICP, mercados, fontes e critérios de qualificação."],
  ["02", "Captar", "O XLead pesquisa, cruza dados e encontra empresas com sinais reais."],
  ["03", "Validar", "Enriquecemos contactos, removemos ruído e priorizamos oportunidades."],
  ["04", "Escalar", "Entregamos leads no teu fluxo comercial, CRM ou dashboard."],
];

const metrics = [
  ["10x", "menos tempo em prospeção manual"],
  ["24/7", "pesquisa e enriquecimento contínuo"],
  ["CRM", "entrega pronta para a equipa vender"],
];

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <nav className={`container ${styles.nav}`} aria-label="Navegação principal">
          <Link href="/" className={styles.logo} aria-label="ForScale">
            FORSCALE<span>.</span>
          </Link>
          <div className={styles.navLinks}>
            <Link href="#xlead">XLead</Link>
            <Link href="#solutions">Soluções</Link>
            <Link href="#process">Processo</Link>
            <Link href="#contact" className={styles.navCta}>
              Começar
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>AI systems for predictable growth</p>
            <h1>Leads qualificados. Sistemas inteligentes. Crescimento com escala.</h1>
            <p className={styles.heroText}>
              A ForScale cria websites, integrações e automações com inteligência
              artificial. O nosso foco atual é o XLead: uma máquina de prospeção
              que encontra clientes, gera contactos e alimenta o teu pipeline.
            </p>
            <div className={styles.actions}>
              <Link href="mailto:contact@forscale.ai" className="btn-primary">
                Agendar diagnóstico
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="#xlead" className="btn-secondary">
                Ver o XLead
                <span aria-hidden="true">↓</span>
              </Link>
            </div>
            <div className={styles.heroFootnote}>
              <span />
              IA prática para equipas que querem vender mais, sem processos
              manuais pesados.
            </div>
          </div>

          <div className={styles.heroVisual} aria-label="Dashboard visual do XLead">
            <div className={`${styles.orbit} ${styles.orbitOne}`} />
            <div className={`${styles.orbit} ${styles.orbitTwo}`} />
            <div className={`${styles.glassPanel} ${styles.panelBack}`} />
            <div className={`${styles.glassPanel} ${styles.panelMid}`}>
              <div className={styles.panelHeader}>
                <span>XLead engine</span>
                <strong>Live</strong>
              </div>
              <div className={styles.scoreRing}>
                <span>82</span>
                <small>lead fit</small>
              </div>
              <div className={styles.bars} aria-hidden="true">
                <i style={{ width: "74%" }} />
                <i style={{ width: "48%" }} />
                <i style={{ width: "88%" }} />
              </div>
            </div>
            <div className={`${styles.glassPanel} ${styles.panelFront}`}>
              <small>Contactos encontrados</small>
              <strong>1,284</strong>
              <span>+31% esta semana</span>
            </div>
            <div className={styles.miniCard}>
              <span />
              Oportunidades prontas para contacto.
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.trust} reveal`}>
        <div className={`container ${styles.trustGrid}`}>
          <div>
            <p className={styles.eyebrow}>Built for sales teams</p>
            <h2>Menos pesquisa. Mais conversas certas.</h2>
            <p>
              Ajudamos empresas a sair da prospeção manual e a trabalhar com
              sistemas que descobrem, enriquecem e organizam oportunidades.
            </p>
          </div>
          <div className={styles.metricRow}>
            {metrics.map(([value, label]) => (
              <div className={styles.metric} key={value}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className={`${styles.section} reveal`}>
        <div className={`container ${styles.solutionGrid}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>What we build</p>
            <h2>Soluções de IA que resolvem problemas comerciais reais.</h2>
            <p>
              Desenvolvemos o sistema completo: estratégia, interface, dados,
              automações e integrações com as ferramentas que a tua equipa já usa.
            </p>
          </div>
          <div className={styles.cards}>
            {services.map((service) => (
              <article className={styles.serviceCard} key={service.number}>
                <div>
                  <span>{service.number}</span>
                  <small>{service.meta}</small>
                </div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <Link href="#contact" aria-label={`Falar sobre ${service.title}`}>
                  ↗
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="xlead" className={`${styles.product} reveal`}>
        <div className={`container ${styles.productGrid}`}>
          <div className={styles.productCopy}>
            <p className={styles.eyebrow}>Flagship product</p>
            <h2>XLead transforma pesquisa em pipeline.</h2>
            <p>
              Define o cliente ideal, os mercados e os critérios. O XLead procura
              empresas, valida dados, encontra decisores e entrega leads organizados
              para a tua equipa agir.
            </p>
            <div className={styles.productStats}>
              <div>
                <strong>ICP</strong>
                <span>segmentação precisa</span>
              </div>
              <div>
                <strong>Dados</strong>
                <span>contactos enriquecidos</span>
              </div>
              <div>
                <strong>Ação</strong>
                <span>pipeline pronto</span>
              </div>
            </div>
            <Link href="https://xlead.app" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Abrir XLead
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className={styles.dashboardMockup} aria-label="Interface conceptual do XLead">
            <div className={styles.mockupTop}>
              <span>Mapa comercial</span>
              <div>
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className={styles.mockupMain}>
              <div className={styles.leadScore}>
                <span>94</span>
                <small>fit score</small>
              </div>
              <div className={styles.mockupList}>
                <p>Top sinais encontrados</p>
                <span><i style={{ width: "82%" }} /> Expansão recente</span>
                <span><i style={{ width: "68%" }} /> Hiring comercial</span>
                <span><i style={{ width: "54%" }} /> Stack compatível</span>
              </div>
            </div>
            <div className={styles.trendLine}>
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      <section id="process" className={`${styles.process} reveal`}>
        <div className={`container ${styles.processGrid}`}>
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>Our process</p>
            <h2>Da ideia ao sistema em produção.</h2>
            <p>
              Um processo simples, transparente e orientado a resultados: primeiro
              percebemos o mercado, depois construímos a máquina.
            </p>
          </div>
          <div className={styles.steps}>
            {process.map(([number, title, copy]) => (
              <article className={styles.step} key={number}>
                <strong>{number}</strong>
                <span />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className={`${styles.cta} reveal`}>
        <div className="container">
          <div className={styles.ctaPanel}>
            <p className={styles.eyebrow}>Ready when you are</p>
            <h2>Vamos criar uma fonte de leads mais inteligente para a tua empresa.</h2>
            <p>
              Fala connosco sobre o teu mercado, objetivo comercial e processo
              atual. A partir daí desenhamos o sistema certo para escalar.
            </p>
            <div className={styles.actions}>
              <Link href="mailto:contact@forscale.ai" className="btn-primary">
                Falar com a ForScale
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="https://xlead.app" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Visitar XLead
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerGrid}`}>
          <Link href="/" className={styles.logo}>
            FORSCALE<span>.</span>
          </Link>
          <p>AI systems, websites and lead generation engines.</p>
          <div>
            <Link href="mailto:contact@forscale.ai">contact@forscale.ai</Link>
            <Link href="https://xlead.app" target="_blank" rel="noopener noreferrer">
              xlead.app
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
