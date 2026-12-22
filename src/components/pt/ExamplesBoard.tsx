"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { examplesPage, getService } from "@/content/pt/site";
import styles from "./page.module.css";

function Restart({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className={styles.secondary} onClick={onClick}>
      Recomeçar
    </button>
  );
}

function EmailExample() {
  const [complete, setComplete] = useState(true);
  const [ready, setReady] = useState(false);
  const request = "Estante em carvalho, 2,40 m de largura, entrega em fevereiro.";
  const result = !complete
    ? "Falta a medida. É preciso esclarecer este ponto antes de avançar."
    : ready
      ? `Pedido pronto para revisão. ${request}`
      : `Dados por confirmar. ${request}`;

  return (
    <div className={styles.demo}>
      <p>De: cliente (exemplo ilustrativo)</p>
      <p>
        Precisamos de uma estante em carvalho para o escritório, com {complete ? "2,40 m de largura" : "a largura por indicar"}.
        Gostaríamos de a receber em fevereiro.
      </p>
      <div className={styles.choices}>
        <button type="button" onClick={() => setReady(true)} disabled={!complete}>
          Confirmar dados
        </button>
        <button type="button" onClick={() => { setComplete(false); setReady(false); }}>
          Retirar a medida
        </button>
        <Restart
          onClick={() => {
            setComplete(true);
            setReady(false);
          }}
        />
      </div>
      <p className={styles.note} role="status">
        {result}
      </p>
    </div>
  );
}

const companies = [
  { id: "a", sector: "Metalomecânica", country: "Portugal", name: "Empresa A", role: "Compras", next: "Enviar apresentação", missing: "Email" },
  { id: "b", sector: "Metalomecânica", country: "Portugal", name: "Empresa B", role: "Gerência", next: "Primeiro contacto", missing: "" },
  { id: "c", sector: "Metalomecânica", country: "Espanha", name: "Empresa C", role: "Operações", next: "Marcar conversa", missing: "Telefone" },
  { id: "d", sector: "Mobiliário", country: "Portugal", name: "Empresa D", role: "Direção", next: "Marcar conversa", missing: "" },
  { id: "e", sector: "Mobiliário", country: "Espanha", name: "Empresa E", role: "Compras", next: "Primeiro contacto", missing: "" },
];

function ListExample() {
  const [sector, setSector] = useState("Metalomecânica");
  const [country, setCountry] = useState("Portugal");
  const [picked, setPicked] = useState<string[]>([]);
  const visible = companies.filter((item) => item.sector === sector && item.country === country);
  const selected = companies.filter((item) => picked.includes(item.id));

  function toggle(id: string) {
    setPicked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  return (
    <div className={styles.demo}>
      <div className={styles.choices}>
        <label>
          Setor
          <select value={sector} onChange={(event) => setSector(event.target.value)}>
            <option>Metalomecânica</option>
            <option>Mobiliário</option>
          </select>
        </label>
        <label>
          País
          <select value={country} onChange={(event) => setCountry(event.target.value)}>
            <option>Portugal</option>
            <option>Espanha</option>
          </select>
        </label>
        <Restart onClick={() => { setSector("Metalomecânica"); setCountry("Portugal"); setPicked([]); }} />
      </div>
      <ul className={styles.list}>
        {visible.map((item) => (
          <li key={item.id}>
            <label>
              <input type="checkbox" checked={picked.includes(item.id)} onChange={() => toggle(item.id)} /> {item.name}
            </label>
          </li>
        ))}
      </ul>
      <div className={styles.static}>
        {selected.length === 0 ? <p>Ainda sem empresas na lista.</p> : null}
        {selected.map((item) => (
          <p key={item.id}>
            <strong>{item.name}.</strong> {item.role}. Próximo passo: {item.next}.
            {item.missing ? <span className={styles.missing}> Campo em falta: {item.missing}.</span> : null}
          </p>
        ))}
      </div>
    </div>
  );
}

const periods = [
  { id: "marco", label: "Março", rows: [{ name: "Pedido 14 DEMO", value: 1200 }, { name: "Pedido 15 DEMO", value: 800 }] },
  { id: "abril", label: "Abril", rows: [{ name: "Pedido 21 DEMO", value: 500 }, { name: "Pedido 22 DEMO", value: 2400 }, { name: "Pedido 23 DEMO", value: 300 }] },
];

function ReportExample() {
  const [periodId, setPeriodId] = useState(periods[0].id);
  const period = periods.find((item) => item.id === periodId) ?? periods[0];
  const total = useMemo(() => period.rows.reduce((sum, row) => sum + row.value, 0), [period]);

  return (
    <div className={styles.demo}>
      <div className={styles.choices} role="group" aria-label="Período de exemplo">
        {periods.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === periodId} onClick={() => setPeriodId(item.id)}>
            {item.label}
          </button>
        ))}
        <Restart onClick={() => setPeriodId(periods[0].id)} />
      </div>
      <p>
        <strong>Total: {total} €</strong>
      </p>
      <ul className={styles.list}>
        {period.rows.map((row) => (
          <li key={row.name}>
            {row.name}: {row.value} €
          </li>
        ))}
      </ul>
      <p className={styles.note}>Origem: soma dos pedidos fictícios visíveis neste período. Não vem de um sistema real.</p>
    </div>
  );
}

function RequestExample() {
  const [sent, setSent] = useState(false);

  return (
    <div className={styles.demo}>
      <p>Empresa A · pedido de manutenção</p>
      <div className={styles.choices}>
        <button type="button" onClick={() => setSent(true)}>
          Fazer pedido fictício
        </button>
        <Restart onClick={() => setSent(false)} />
      </div>
      {sent ? (
        <div className={styles.grid2}>
          <div className={styles.record}>
            <strong>Confirmação do visitante</strong>
            <p>Recebemos o seu pedido de manutenção. Nada foi enviado para uma empresa real.</p>
          </div>
          <div className={styles.record}>
            <strong>Registo da equipa</strong>
            <p>Empresa A · manutenção · por atribuir.</p>
          </div>
        </div>
      ) : (
        <p className={styles.note}>O pedido ainda não foi simulado.</p>
      )}
    </div>
  );
}

const widgets = [EmailExample, ListExample, ReportExample, RequestExample];

export function ExamplesBoard() {
  return (
    <div>
      {examplesPage.items.map((item, index) => {
        const Widget = widgets[index];
        const service = getService(item.pillar);
        return (
          <section key={item.id} id={item.id} className={styles.block}>
            <h2>{item.title}</h2>
            <p className={styles.lead}>{item.experience}</p>
            <p className={styles.note}>{item.outcome}</p>
            <Widget />
            <p>
              <Link className={styles.link} href={service.path}>
                {item.pillarLabel}
              </Link>
            </p>
          </section>
        );
      })}
    </div>
  );
}
