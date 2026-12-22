import type { CSSProperties } from "react";
import Link from "next/link";
import StoreButtons from "../StoreButtons";
import CraigClaim from "./CraigClaim";
import CraigSprite from "./CraigSprite";
import styles from "./craig.module.css";

/**
 * The Craig Jones Update: for the launch window the homepage hero is Craig,
 * and that is the whole announcement. Nothing below the hero changes, so the
 * sub line carries what the update is. The title names him once; the plate
 * under the sprite gives only what the title does not, his belt and style.
 * The stores keep their place, so the first screen still sells the game.
 */
/* Capped by height too, so the plate stays on a 720px-tall laptop screen. */
const SIZE = "clamp(260px, min(38vw, 58svh), 520px)";

export default function CraigHero() {
  return (
    <section className={`${styles.scope} ${styles.hero}`} aria-label="Craig Jones is in Submission Saga">
      <div className={styles.heroLayout}>
        <div className={styles.heroCopy}>
          <div className={styles.mark}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/wordmark.png" alt="Submission Saga" />
          </div>
          <p className={`${styles.eyebrow} animate-fade-up`}>
            <span className={styles.chip}>Out now</span>
          </p>
          <h1 className={`${styles.h1} animate-title-reveal`}>
            <span className={styles.h1The}>The</span>
            Craig Jones
            <br />
            Update
          </h1>
          <CraigClaim />
          <p className={`${styles.heroSub} hidden lg:block animate-fade-up`} style={{ animationDelay: "0.2s" }}>
            Go out on the town with him. Fight him for the B-Team badge.
            Survive his Legendary Buggy Choke at the World Championship.
          </p>
        </div>

        <div className={styles.heroFighter} style={{ "--s": SIZE } as CSSProperties}>
          <div className={styles.spot}>
            <div aria-hidden="true" className={styles.light} />
            <CraigSprite size={SIZE} entrance />
          </div>
          <div className={styles.plate}>
            <span className={styles.plateBelt}><i className={styles.belt} />Black Belt</span>
            <span className={styles.plateStyle}>« Submission Specialist »</span>
          </div>
        </div>

        <div className={`${styles.heroStores} animate-fade-up`} style={{ animationDelay: "0.35s" }}>
          <StoreButtons />
          <Link href="/craig-jones" className={styles.heroMore}>See the update →</Link>
        </div>
      </div>
    </section>
  );
}
