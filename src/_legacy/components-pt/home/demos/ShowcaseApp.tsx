import { CheckIcon, DocIcon } from "../icons";
import { studio } from "./studio";
import styles from "./showcase.module.css";

export function ShowcaseApp() {
  return (
    <div className={styles.clientApp}>
      <div className={styles.clientBody}>
        <div className={styles.clientHead}>
          <span>
            <small>A sua obra</small>
            <strong>{studio.projects[0].name}</strong>
          </span>
          <span className={styles.clientBrand}>{studio.name}</span>
        </div>
        <ol className={styles.stages}>
          <li data-state="done">
            <i>
              <CheckIcon />
            </i>
            Estudo prévio
          </li>
          <li data-state="current">
            <i />
            Licenciamento
          </li>
          <li>
            <i />
            Obra
          </li>
        </ol>
        <div className={styles.clientDoc}>
          <DocIcon />
          <span>
            <strong>Planta do piso 0</strong>
            <small>Para rever e comentar</small>
          </span>
          <em>Abrir</em>
        </div>
      </div>
    </div>
  );
}
