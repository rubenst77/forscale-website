"use client";

import { useState } from "react";
import styles from "./page.module.css";

const markets = [
  {
    id: "franca",
    label: "França · instaladores",
    summary: "Duas empresas fictícias. Uma ainda sem email confirmado.",
    rows: [
      ["Instalador Norte DEMO", "Compras", "Primeiro contacto", "Email por confirmar"],
      ["Oficina Atlântico DEMO", "Gerência", "Enviar apresentação", ""],
    ],
  },
  {
    id: "portugal",
    label: "Portugal · indústria",
    summary: "Duas empresas fictícias. Uma proposta por retomar.",
    rows: [
      ["Metalurgia Tejo DEMO", "Operações", "Retomar proposta", "Telefone por confirmar"],
      ["Componentes Lima DEMO", "Compras", "Reunião por marcar", ""],
    ],
  },
  {
    id: "espanha",
    label: "Espanha · distribuição",
    summary: "Uma empresa fictícia com o cargo ainda por confirmar.",
    rows: [["Distribuição Sol DEMO", "Direção comercial", "Qualificar interesse", "Cargo por confirmar"]],
  },
] as const;

export function CommercialDemo() {
  const [active, setActive] = useState<(typeof markets)[number]["id"]>("franca");
  const market = markets.find((item) => item.id === active) ?? markets[0];

  return (
    <div className={styles.demo}>
      <p className={styles.kicker}>Exemplo ilustrativo com empresas fictícias</p>
      <div className={styles.choices} role="group" aria-label="Mercado de exemplo">
        {markets.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => setActive(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <ul className={styles.list}>
        {market.rows.map((row) => (
          <li key={row[0]}>
            <strong>{row[0]}</strong>
            <div>
              {row[1]} · {row[2]}
            </div>
            {row[3] ? <div className={styles.missing}>{row[3]}</div> : null}
          </li>
        ))}
      </ul>
      <div className={styles.static}>
        {markets.map((item) => (
          <p key={item.id}>
            <strong>{item.label}.</strong> {item.summary}
          </p>
        ))}
      </div>
    </div>
  );
}

const steps = [
  {
    id: "receber",
    label: "Receber",
    title: "Email",
    body: "Mensagem de cliente.demo@empresa-exemplo.example: precisamos de 12 unidades do modelo demo. Referência ORC-1842.",
  },
  {
    id: "organizar",
    label: "Organizar",
    title: "Ficha",
    body: "Referência ORC-1842. Produto: modelo demo. Quantidade: 12. O mesmo pedido, agora num registo único.",
  },
  {
    id: "rever",
    label: "Rever",
    title: "Painel de revisão",
    body: "Pronto para revisão humana. Referência ORC-1842. Quantidade 12. Nenhuma ação foi executada sozinha.",
  },
] as const;

export function EfficiencyDemo() {
  const [active, setActive] = useState<(typeof steps)[number]["id"]>("receber");
  const step = steps.find((item) => item.id === active) ?? steps[0];

  return (
    <div className={styles.demo}>
      <p className={styles.kicker}>Exemplo ilustrativo · referência ORC-1842 · quantidade 12</p>
      <div className={styles.choices} role="group" aria-label="Etapa do pedido">
        {steps.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => setActive(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className={styles.panel} aria-live="polite">
        <strong>{step.title}</strong>
        <p>{step.body}</p>
      </div>
      <ol className={styles.static}>
        {steps.map((item) => (
          <li key={item.id}>
            <strong>{item.label}.</strong> {item.body}
          </li>
        ))}
      </ol>
    </div>
  );
}

const views = [
  {
    id: "cliente",
    label: "Vista do cliente",
    body: "Recebemos o pedido DEMO-42 de manutenção da Empresa Exemplo DEMO. A equipa confirma o próximo passo.",
  },
  {
    id: "equipa",
    label: "Vista da equipa",
    body: "Registo DEMO-42. Empresa Exemplo DEMO. Serviço: manutenção. Estado: por atribuir. É o mesmo pedido.",
  },
] as const;

export function PresenceDemo() {
  const [active, setActive] = useState<(typeof views)[number]["id"]>("cliente");
  const view = views.find((item) => item.id === active) ?? views[0];

  return (
    <div className={styles.demo}>
      <p className={styles.kicker}>Exemplo ilustrativo · pedido DEMO-42</p>
      <div className={styles.choices} role="group" aria-label="Vista do pedido">
        {views.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => setActive(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className={styles.panel} aria-live="polite">
        <strong>{view.label}</strong>
        <p>{view.body}</p>
      </div>
      <div className={styles.static}>
        {views.map((item) => (
          <p key={item.id}>
            <strong>{item.label}.</strong> {item.body}
          </p>
        ))}
      </div>
    </div>
  );
}
