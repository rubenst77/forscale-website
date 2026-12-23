import { CONTACT_EMAIL } from "@/config/booking";
import { cookieInventory } from "@/content/pt/legal";
import { legalMeta } from "@/content/pt/site";
import { buildPtMetadata } from "@/lib/seo/pt";
import styles from "@/components/pt/page.module.css";

export const metadata = buildPtMetadata({
  title: legalMeta.cookiesTitle,
  description: legalMeta.cookiesDescription,
  path: "/politica-de-cookies",
});

export default function Page() {
  return (
    <article className={`${styles.measure} ${styles.page} ${styles.article}`}>
      <h1 className={styles.h1}>Política de Cookies</h1>
      <p className={styles.meta}>Última atualização: {legalMeta.updated}</p>

      <section>
        <h2>O que são cookies</h2>
        <p className={styles.lead}>
          Os cookies são pequenos ficheiros guardados no navegador. Outras tecnologias de armazenamento podem
          desempenhar funções semelhantes. Nesta página explicamos quais são utilizadas no website ForScale, para que
          servem e como pode geri-las.
        </p>
      </section>

      <section>
        <h2>Tecnologias utilizadas</h2>
        <p className={styles.lead}>
          Neste website há uma tecnologia necessária e nenhuma tecnologia opcional de medição ou publicidade.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className="sr-only">Cookies utilizados no website ForScale</caption>
            <thead>
              <tr>
                <th scope="col">Identificador</th>
                <th scope="col">Quem o coloca</th>
                <th scope="col">Para que serve</th>
                <th scope="col">Categoria</th>
                <th scope="col">Duração</th>
                <th scope="col">Quando é ativado</th>
              </tr>
            </thead>
            <tbody>
              {cookieInventory.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.party}</td>
                  <td>{row.purpose}</td>
                  <td>{row.category}</td>
                  <td>{row.duration}</td>
                  <td>{row.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>As suas preferências</h2>
        <p className={styles.lead}>
          Não há cookies opcionais neste website, por isso não existe um painel para aceitar ou recusar. O cookie de
          idioma só é criado quando escolhe português ou inglês. Pode apagá-lo nas definições do navegador. O botão da
          agenda abre o Google Calendar fora deste website. Esse serviço pode usar tecnologias próprias, que não
          controlamos aqui.
        </p>
      </section>

      <section>
        <h2>Contacto</h2>
        <p className={styles.lead}>
          Para questões sobre a utilização de cookies neste website, escreva para{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Última atualização: {legalMeta.updated}.
        </p>
      </section>
    </article>
  );
}
