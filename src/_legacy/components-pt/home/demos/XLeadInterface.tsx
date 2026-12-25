import type { ComponentType, SVGProps } from "react";
import {
  ChatIcon,
  CheckIcon,
  DownloadIcon,
  FolderIcon,
  HomeIcon,
  MailIcon,
  NetworkIcon,
  PeopleIcon,
  PhoneIcon,
  SearchIcon,
  TargetIcon,
} from "../icons";
import styles from "./xlead.module.css";

type ChannelIcon = ComponentType<SVGProps<SVGSVGElement>>;

const nav = [
  { label: "Início", icon: HomeIcon },
  { label: "Encontrar leads", icon: SearchIcon, active: true },
  { label: "Organizar contactos", icon: FolderIcon },
  { label: "Campanhas", icon: TargetIcon },
  { label: "Contactos", icon: PeopleIcon },
];

const rows: { company: string; city: string; role: string; channels: ChannelIcon[] }[] = [
  { company: "Empresa A", city: "Aveiro", role: "Diretor-geral", channels: [MailIcon, PhoneIcon, NetworkIcon] },
  { company: "Empresa B", city: "Águeda", role: "Responsável de compras", channels: [MailIcon, ChatIcon, NetworkIcon] },
  { company: "Empresa C", city: "Ílhavo", role: "Fundadora", channels: [MailIcon, PhoneIcon, ChatIcon] },
  { company: "Empresa D", city: "Ovar", role: "Diretor de produção", channels: [MailIcon, NetworkIcon] },
  { company: "Empresa E", city: "Estarreja", role: "Gerente", channels: [PhoneIcon, NetworkIcon] },
];

const list = [
  { company: "Empresa A", role: "Diretor-geral", stage: "Reunião marcada", tone: "meeting", next: "Preparar proposta" },
  { company: "Empresa B", role: "Responsável de compras", stage: "Contactado", tone: "contacted", next: "Retomar o contacto" },
  { company: "Empresa C", role: "Fundadora", stage: "Por contactar", tone: "todo", next: "Enviar apresentação" },
];

export function XLeadInterface() {
  return (
    <div className={styles.app}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/home/xlead-mark.webp" alt="" width={128} height={128} />
          <span>XLead</span>
        </div>
        <ul>
          {nav.map((item) => {
            const NavIcon = item.icon;
            return (
              <li key={item.label} className={item.active ? styles.navActive : undefined}>
                <NavIcon />
                <span>{item.label}</span>
              </li>
            );
          })}
        </ul>
        <p className={styles.workspace}>
          <i />
          <span>Equipa comercial</span>
        </p>
      </aside>

      <div className={styles.main} data-main>
        <div className={styles.header}>
          <div>
            <small>Nova campanha</small>
            <strong>Encontrar leads</strong>
          </div>
          <span className={styles.ghost}>+ Adicionar lead</span>
        </div>

        <div className={styles.search} data-cam="search">
          <div className={styles.field}>
            <small>Setor</small>
            <span data-field>Metalomecânica</span>
          </div>
          <div className={styles.field}>
            <small>País ou cidade</small>
            <span data-field>Aveiro, Portugal</span>
          </div>
          <div className={styles.field}>
            <small>Palavra-chave</small>
            <span data-field>
              <em>por medida</em>
            </span>
          </div>
          <span className={styles.primary} data-button>
            <SearchIcon />
            Encontrar leads
          </span>
        </div>

        <div className={styles.results} data-cam="results">
          <div className={styles.tabs}>
            <span className={styles.tabActive}>Empresas</span>
            <span>Contactos</span>
          </div>
          <div>
            <div className={`${styles.tr} ${styles.th}`}>
              <span />
              <span>Empresa</span>
              <span>Contacto</span>
              <span>Canais</span>
              <span>Estado</span>
            </div>
            {rows.map((row, index) => (
              <div key={row.company} className={styles.tr} data-row data-selected={index < 3 || undefined}>
                <i className={styles.rowTint} data-tint />
                <span className={styles.box}>
                  <CheckIcon data-check />
                </span>
                <span className={styles.company}>
                  <i>{row.company.slice(-1)}</i>
                  <span>
                    <strong>{row.company}</strong>
                    <small>{row.city}</small>
                  </span>
                </span>
                <span className={styles.role} data-contact>
                  {row.role}
                </span>
                <span className={styles.channels} data-channels>
                  {row.channels.map((Channel, i) => (
                    <b key={i}>
                      <Channel />
                    </b>
                  ))}
                </span>
                <span className={styles.status}>
                  <em>Novo</em>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.drawer} data-drawer>
        <div className={styles.drawerHead}>
          <strong>Lista comercial</strong>
          <small>Metalomecânica · Aveiro</small>
        </div>
        <ul>
          {list.map((item) => (
            <li key={item.company} data-item>
              <div>
                <strong>{item.company}</strong>
                <em data-tone={item.tone}>{item.stage}</em>
              </div>
              <small>{item.role}</small>
              <p>
                Próximo passo: <span>{item.next}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className={styles.export}>
          <small>
            <DownloadIcon />
            Exportar
          </small>
          <span>Excel</span>
          <span>CSV</span>
          <span>Odoo CRM</span>
        </div>
      </div>
    </div>
  );
}
