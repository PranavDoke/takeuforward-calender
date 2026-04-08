import styles from "./HeroPanel.module.css";

type HeroPanelProps = {
  year: number;
  monthName: string;
};

export function HeroPanel({ year, monthName }: HeroPanelProps) {
  return (
    <div className={styles.heroPanel}>
      <div className={styles.spiral} aria-hidden="true" />
      <img src="/wall-hero.svg" alt="Mountain climbing visual anchor" className={styles.heroImage} />
      <div className={styles.heroRibbon}>
        <span className={styles.heroYear}>{year}</span>
        <strong className={styles.heroMonth}>{monthName}</strong>
      </div>
    </div>
  );
}
