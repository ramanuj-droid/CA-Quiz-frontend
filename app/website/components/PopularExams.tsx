
import Link from "next/link";
import {
  UsersRound,
  Swords,
  Trophy,
  ArrowRight,
  LockKeyhole,
  Zap,
  Sparkles,
  Medal,
  Crown,
} from "lucide-react";

import styles from "./PopularExams.module.scss";

export default function PopularExams() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <div className={styles.headingIcon}>
            <Trophy size={23} />
          </div>

          <h2>Compete & Climb</h2>
        </div>

        <div className={styles.featureGrid}>

          {/* Multiplayer */}
          <div className={`${styles.featureCard} ${styles.multiplayer}`}>
            <div className={styles.multiplayerGlow} />

            <div className={styles.cardTop}>
              <div className={styles.cardIcon}>
                <UsersRound size={25} />
              </div>

              <span className={styles.comingSoon}>
                <Sparkles size={12} />
                Coming Soon
              </span>
            </div>

            <div className={styles.multiplayerTitle}>
              <h3>Multiplayer Challenges</h3>
              <span className={styles.battleTag}>BATTLE ARENA</span>
            </div>

            <p>
              Challenge real players in live current affairs quizzes.
              Compete head-to-head, earn points and climb the rankings.
            </p>

            <div className={styles.battlePreview}>
              <div className={styles.battlePlayer}>
                <div className={styles.playerIcon}>
                  <UsersRound size={18} />
                </div>
                <span>You</span>
              </div>

              <div className={styles.battleCenter}>
                <span className={styles.battleLine} />
                <div className={styles.vsBadge}>VS</div>
                <span className={styles.battleLine} />
              </div>

              <div className={styles.battlePlayer}>
                <div className={styles.playerIcon}>
                  <Swords size={18} />
                </div>
                <span>Opponent</span>
              </div>
            </div>

            <div className={styles.cardFooter}>
              <div className={styles.playerIcons}>
                <Zap size={16} />
                <span>1 vs 1 Live Quiz Battles</span>
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className={`${styles.featureCard} ${styles.leaderboard}`}>
            <div className={styles.leaderboardGlow} />

            <div className={styles.cardTop}>
              <div className={styles.trophyIcon}>
                <Trophy size={25} />
              </div>

              <span className={styles.loginRequired}>
                <LockKeyhole size={12} />
                Login Required
              </span>
            </div>

            <h3>Track Your Ranking</h3>

            <p>
              See your leaderboard position, compare your performance
              with other aspirants and maintain your daily streak.
            </p>

            <div className={styles.rankPreview}>
              <div className={styles.rankTrophy}>
                <Crown size={17} />
                <Trophy size={30} />
                <span>YOUR NEXT GOAL</span>
              </div>

              <div className={styles.rankPodium}>
                <div className={`${styles.rankPosition} ${styles.secondPlace}`}>
                  <Medal size={17} />
                  <span>2nd</span>
                </div>

                <div className={`${styles.rankPosition} ${styles.firstPlace}`}>
                  <Crown size={18} />
                  <span>1st</span>
                </div>

                <div className={`${styles.rankPosition} ${styles.thirdPlace}`}>
                  <Medal size={17} />
                  <span>3rd</span>
                </div>
              </div>
            </div>

            <div className={styles.cardFooter}>
              <Link href="/website/login" className={styles.loginButton}>
                Login <ArrowRight size={16} />
              </Link>

              <Link
                href="/website/login?mode=register"
                className={styles.registerButton}
              >
                Register
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
