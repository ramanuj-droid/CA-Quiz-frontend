
import {
  Users,
  UserCheck,
  UserX,
} from "lucide-react";

import { USERS_KPI } from "../constants/users";
import styles from "./UsersKpi.module.scss";

const KPI_ICONS = {
  Users,
  UserCheck,
  UserX,
};

export default function UsersKpi() {
  return (
    <section className={styles.kpiGrid}>
      {USERS_KPI.map((item) => {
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
