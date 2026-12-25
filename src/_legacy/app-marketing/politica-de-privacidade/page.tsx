import { CONTACT_EMAIL } from "@/config/booking";
import { company } from "@/content/company";
import { legalMeta } from "@/content/pt/site";
import { privacyForm } from "@/content/pt/legal";
import { buildPtMetadata } from "@/lib/seo/pt";
import styles from "@/components/pt/page.module.css";

export const metadata = buildPtMetadata({
  title: legalMeta.privacyTitle,
  description: legalMeta.privacyDescription,
  path: "/politica-de-privacidade",
});

export default function Page() {
  const formText = process.env.CONTACT_WEBHOOK_URL?.trim() ? privacyForm.on : privacyForm.off;

  return (
    <article className={`${styles.measure} ${styles.page} ${styles.article}`}>
      <h1 className={styles.h1}>Política de Privacidade</h1>
      <p className={styles.meta}>Última atualização: {legalMeta.updated}</p>

      <section>
        <h2>Quem trata os seus dados</h2>
        <p className={styles.lead}>
          A {company.legalName}, em {company.country}, é responsável pelo tratamento descrito nesta política. Pode
          contactar-nos em <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section>
        <h2>Quando nos escreve por email</h2>
        <p className={styles.lead}>
          Se nos enviar um email, usamos o endereço, o nome que indicar e o conteúdo da mensagem para compreender o
          pedido e responder. O email é necessário para a resposta. Pode escrever diretamente para{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section>
        <h2>Formulário do website</h2>
        <p className={styles.lead}>{formText}</p>
      </section>

      <section>
        <h2>Quando marca uma reunião</h2>
        <p className={styles.lead}>
          O botão «Escolher horário no Google Calendar» abre uma página de agendamento do Google fora deste website. A
          confirmação da reunião pertence a esse serviço. A ForScale usa a marcação para organizar a conversa e falar
          consigo sobre o encontro.
        </p>
      </section>

      <section>
        <h2>Funcionamento do website</h2>
        <p className={styles.lead}>
          Este website não usa ferramentas de medição de audiência nem envia comunicações de marketing. Quando escolhe
          português ou inglês, guardamos essa preferência no cookie fs_locale. A{" "}
          <a href="/politica-de-cookies">Política de Cookies</a> explica a duração e a finalidade.
        </p>
      </section>

      <section>
        <h2>Quem recebe os dados</h2>
        <p className={styles.lead}>
          O website está alojado na Vercel. As mensagens por email chegam a {CONTACT_EMAIL}. A agenda abre no Google,
          num serviço externo. Não tomamos decisões automatizadas sobre si neste website.
        </p>
      </section>

      <section>
        <h2>Os seus direitos</h2>
        <p className={styles.lead}>
          Pode pedir acesso aos seus dados, a retificação de informação incorreta ou o apagamento dos dados. Conforme o
          tratamento, pode ainda pedir a limitação, a portabilidade ou opor-se à utilização dos dados. Quando o
          tratamento depender do seu consentimento, pode retirá-lo a qualquer momento, com efeitos para o futuro. Para
          exercer os seus direitos, escreva para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Pode também
          apresentar reclamação à{" "}
          <a href="https://www.cnpd.pt/" target="_blank" rel="noopener noreferrer">
            Comissão Nacional de Proteção de Dados
          </a>
          .
        </p>
      </section>

      <section>
        <h2>Versão</h2>
        <p className={styles.lead}>
          Última atualização: {legalMeta.updated}. Esta política aplica-se ao website forscale.ai. A XLead tem
          informação própria em <a href="https://xlead.app/">xlead.app</a>.
        </p>
      </section>
    </article>
  );
}
