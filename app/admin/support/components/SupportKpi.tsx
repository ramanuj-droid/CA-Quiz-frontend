
import {
  Inbox,
  Clock,
  CheckCircle,
} from "lucide-react";

import { SUPPORT_KPI } from "../constants/support";
import styles from "./SupportKpi.module.scss";

const KPI_ICONS = {
  Inbox,
  Clock,
  CheckCircle,
};

export default function SupportKpi() {
  return (
    <section className={styles.kpiGrid}>
      {SUPPORT_KPI.map((item) => {
        const Icon =
          KPI_ICONS[item.icon as keyof typeof KPI_ICONS];

        return (
          <article className={styles.kpiCard} key={item.id}>
            <div className={styles.kpiTop}>
              <div className={styles.kpiIcon}>
                <Icon size={23} strokeWidth={2} />
              </div>

              <span className={styles.kpiValue}>
                {item.value}
              </span>
            </div>

            <div className={styles.kpiDetails}>
              <h3>{item.label}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
