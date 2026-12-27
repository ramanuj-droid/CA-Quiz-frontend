import Link from "next/link";
import { Newspaper } from "lucide-react";

import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <Link href="/" className={styles.logo}>
          <Newspaper size={25} />
          <span>
            CurrentAffair<span className={styles.highlight}>Quiz</span>.com
          </span>
        </Link>

        <p>
          Learn. Practice. Compete.
        </p>

        <div className={styles.links}>
          <Link href="website/about">About</Link>
          <Link href="website/support">Support</Link>
          <Link href="website/privacy">Privacy</Link>
          <Link href="website/terms">Terms</Link>
        </div>

        <div className={styles.copyright}>
          © 2026 CurrentAffairQuiz.com. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
