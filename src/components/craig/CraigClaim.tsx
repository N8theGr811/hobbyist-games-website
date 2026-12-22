import styles from "./craig.module.css";

/**
 * "A jiu-jitsu video game" is the claim. Pro grapplers were in MMA games before
 * this, and Submission Saga is not the first jiu-jitsu game, so keep the words.
 */
export default function CraigClaim() {
  return (
    <p className={styles.claim}>
      The first pro grappler signed to a <span className="whitespace-nowrap">jiu-jitsu</span> video game*
      <small>*As far as we know.</small>
    </p>
  );
}
