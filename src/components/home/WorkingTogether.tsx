import { SectionShell } from "@/components/motion/SectionShell";
import styles from "./WorkingTogether.module.css";

const steps = [
  { title: "Mostre-nos o problema", text: "Uma tarefa, um ficheiro ou um pedido é suficiente para começar. Percebemos como trabalha hoje e o que está a atrasar a equipa." },
  { title: "Receba uma proposta clara", text: "Definimos o que será feito, o que fica de fora, os prazos e os custos de implementação e utilização." },
  { title: "Teste connosco", text: "Verificamos a solução com os exemplos acordados e mostramos à equipa como a utilizar. O acompanhamento fica definido na proposta." },
] as const;

const questions = [
  { question: "A primeira conversa tem custo?", answer: "Não. A conversa inicial é gratuita, dura 30 minutos e não implica contratar um projeto." },
  { question: "Tenho de mudar as ferramentas que já uso?", answer: "Avaliamos primeiro o que já utiliza. Só propomos uma mudança quando fizer sentido para o trabalho e o orçamento da sua empresa." },
  { question: "Quanto custa um projeto?", answer: "Depende do trabalho a fazer e das ferramentas que é preciso ligar. A proposta identifica o preço e eventuais custos de licenças, utilização e acompanhamento antes de avançar." },
  { question: "Preciso de saber exatamente o que quero construir?", answer: "Não. Traga um exemplo da tarefa que lhe dá trabalho. Ajudamos a perceber o que pode ser melhorado e por onde começar." },
] as const;

export function WorkingTogether() {
  return (
    <SectionShell id="como-trabalhamos" eyebrow="COMO TRABALHAMOS" titleLines={["Primeiro percebemos o trabalho.", "Depois escolhemos a solução."]} headingId="working-heading">
      <ol className={styles.steps}>
        {steps.map((step, index) => <li key={step.title}><span className={styles.number}>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}
      </ol>
      <div className={styles.faq}>
        <h3>Perguntas frequentes</h3>
        {questions.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
    </SectionShell>
  );
}
