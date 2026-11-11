import { SectionShell } from "@/components/motion/SectionShell";
import styles from "./ProcessDemos.module.css";

const examples = [
  { id: "pedido", title: "Receber e acompanhar pedidos", text: "Veja como um pedido fica registado e o que acontece se faltar informação.", cta: "Experimentar um pedido" },
  { id: "dashboard", title: "Reunir os números da equipa", text: "Filtre os pedidos e confirme cada indicador nos dados apresentados.", cta: "Explorar o painel" },
  { id: "aplicacao", title: "Organizar tarefas e aprovações", text: "Avance uma tarefa e experimente a revisão antes de a dar como concluída.", cta: "Experimentar uma tarefa" },
] as const;

export function ProcessDemos() {
  return (
    <SectionShell id="demonstracoes" eyebrow="EXEMPLOS PARA EXPERIMENTAR" titleLines={["Veja como pode funcionar."]} sub="Três demonstrações com dados fictícios. Pode experimentar sem criar conta e sem enviar informação à ForScale." headingId="demos-heading">
      <div className={styles.grid}>
        {examples.map((example) => (
          <article key={example.id} className={styles.card}>
            <h3>{example.title}</h3>
            <p>{example.text}</p>
            <a href={`/demos/index.html#${example.id}`}>{example.cta}</a>
          </article>
        ))}
      </div>
      <p className={styles.note}>São exemplos, não casos de clientes ou resultados medidos. A solução para a sua empresa é definida consigo.</p>
    </SectionShell>
  );
}
