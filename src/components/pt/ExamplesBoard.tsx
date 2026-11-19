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
  const [quantity, setQuantity] = useState<number | null>(12);
  const [ready, setReady] = useState(false);
  const missing = quantity == null;
  const result = missing
    ? "Falta a quantidade. É preciso esclarecer este ponto antes de avançar."
    : ready
      ? "Pedido pronto para revisão. Referência ORC-1842, modelo demo, quantidade 12."
      : "Email por confirmar. Referência ORC-1842, modelo demo, quantidade 12.";

  return (
    <div className={styles.demo}>
      <p>De: cliente.demo@empresa-exemplo.example</p>
      <p>Precisamos do modelo demo. Referência ORC-1842. Quantidade: {quantity ?? "em falta"}.</p>
      <div className={styles.choices}>
        <button type="button" onClick={() => setReady(true)} disabled={missing}>
          Confirmar dados
        </button>
        <button type="button" onClick={() => { setQuantity(null); setReady(false); }}>
          Retirar a quantidade
        </button>
        <Restart
          onClick={() => {
            setQuantity(12);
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
  { id: "a", sector: "Instaladores", country: "França", name: "Telhados Loire DEMO", role: "Compras", next: "Enviar apresentação", missing: "Email" },
  { id: "b", sector: "Instaladores", country: "França", name: "Clima Norte DEMO", role: "Gerência", next: "Primeiro contacto", missing: "" },
  { id: "c", sector: "Indústria", country: "Portugal", name: "Oficina Mondego DEMO", role: "Operações", next: "Pedir referência", missing: "Telefone" },
  { id: "d", sector: "Indústria", country: "Portugal", name: "Peças Douro DEMO", role: "Direção", next: "Marcar conversa", missing: "" },
];

function ListExample() {
  const [sector, setSector] = useState("Instaladores");
  const [country, setCountry] = useState("França");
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
            <option>Instaladores</option>
            <option>Indústria</option>
          </select>
        </label>
        <label>
          País
          <select value={country} onChange={(event) => setCountry(event.target.value)}>
            <option>França</option>
            <option>Portugal</option>
          </select>
        </label>
        <Restart onClick={() => { setSector("Instaladores"); setCountry("França"); setPicked([]); }} />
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
      <p>Empresa Exemplo DEMO · manutenção · pedido DEMO-42</p>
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
            <p>Recebemos o pedido DEMO-42. Nada foi enviado para uma empresa real.</p>
          </div>
          <div className={styles.record}>
            <strong>Registo da equipa</strong>
            <p>DEMO-42 · Empresa Exemplo DEMO · manutenção · por atribuir.</p>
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
