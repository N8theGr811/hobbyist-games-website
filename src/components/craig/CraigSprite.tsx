import type { CSSProperties } from "react";
import styles from "./craig.module.css";

/**
 * Craig from the game's own sheets, cut to the two strips the page needs: the
 * front idle (2 frames) and the walk left (9, the first a standing frame).
 * CSS steps() runs both, so there is no script to hydrate.
 */
export default function CraigSprite({
  size,
  entrance = false,
  className = "",
}: {
  /** Any CSS length; the frame is square. */
  size: string;
  /** Walk in from the right, then turn to camera. */
  entrance?: boolean;
  className?: string;
}) {
  const box = { "--s": size } as CSSProperties;
  const idle = (
    <div
      role="img"
      aria-label="Craig Jones as he appears in Submission Saga: bleached crop, pink shades, gold chain, tattooed arms"
      className={`${styles.sprite} ${styles.idle} ${entrance ? styles.stander : className}`}
      style={{ ...box, backgroundImage: `url(/craig/cheetah-barefoot-tattoo-idle.png)` }}
    />
  );
  if (!entrance) return idle;
  return (
    <div className={`${styles.entrance} ${className}`} style={box}>
      <div aria-hidden="true" className={styles.walker}>
        <div className={`${styles.sprite} ${styles.walk}`} style={{ backgroundImage: `url(/craig/cheetah-barefoot-tattoo-walk-left.png)` }} />
      </div>
      {idle}
    </div>
  );
}
