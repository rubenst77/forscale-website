import { BookingButton } from "@/components/layout/BookingButton";
import { CONTACT_EMAIL } from "@/config/booking";
import { buildForScalePageMetadata } from "@/lib/seo/page-metadata";
import styles from "./page.module.css";

export const metadata = buildForScalePageMetadata({
  title: "Marque uma conversa com a ForScale",
  description:
    "Marque uma conversa inicial gratuita de 30 minutos com a ForScale ou comece por email. Conte-nos o processo que quer melhorar.",
  path: "/book",
});

export default function BookPage() {
  return (
    <section className={styles.page}>
      <div className="container">
        <h1>O que precisa de melhorar?</h1>
        <p>
          Um pedido sem resposta, um relatório feito à mão ou informação
          espalhada. Conte-nos o que está a dar mais trabalho à equipa.
        </p>
        <div className={styles.actions}>
          <BookingButton>Escolher um horário</BookingButton>
        </div>
        <p>Conversa inicial gratuita de 30 minutos, sem compromisso. A agenda abre no Calendário Google numa nova janela.</p>
        <p className={styles.emailLine}>
          Prefere email? Escreva para{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>{CONTACT_EMAIL}</a>
          {" "}e diga-nos, em poucas palavras, o que precisa.
        </p>
        <h2 className={styles.subheading}>Antes de marcar</h2>
        <p>Basta um exemplo da tarefa e o nome das ferramentas que utiliza. Não precisa de uma descrição técnica nem de partilhar dados confidenciais.</p>
        <p>Se houver um projeto a fazer, recebe uma proposta com o trabalho incluído, os prazos e os custos antes de decidir.</p>
        <p>Não encontrou um horário ou teve dificuldade a marcar? Pode usar o mesmo email para combinar uma alternativa.</p>
      </div>
    </section>
  );
}
