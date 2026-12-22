import StoreButtons from "../StoreButtons";
import { MomentMedia } from "../MomentRows";
import CraigClaim from "./CraigClaim";
import styles from "./craig.module.css";

const H2 = "max-w-3xl mx-auto text-center font-pixel text-pixel-lg text-cream leading-tight tracking-wide";

/** What the update is. Nate's three lines, each broken where it reads best. */
const FACTS = [
  ["Shows up", "throughout the story"],
  ["Gym leader", "of B-Team"],
  ["Final boss at", "World Championships"],
];

/** Effects are the item data's own numbers (Data/Items/item_beer_pint, item_b_cream). */
const ITEMS = [
  { src: "/craig/icon-brew.png", name: "B-Team Brew", line: "+5 to every stat except Cardio for one fight. Cardio drops by 40." },
  { src: "/craig/icon-b-cream.png", name: "B-Cream", line: "+20 Escapes for three fights. -10 Submissions." },
];

/**
 * The Craig Jones Update page: one screenshot of a match with him, three
 * lines on what he does in the game, and the items his gym sells. In the
 * screenshot the player holds side control with the three skill-tree moves
 * equipped, so the move row shows more of the game than the starting pair.
 *
 * Nate, 2026-11-25: no clip, and nothing that reads as ad copy. Short statements.
 */
export default function CraigUpdatePage() {
  return (
    <div className={styles.scope}>
      <section className={styles.pageHero} aria-label="The Craig Jones Update">
        {/* The link he posts lands here, so the game's name is the first thing on it. */}
        <div className={`${styles.mark} ${styles.pageMark}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero/wordmark.png" alt="Submission Saga" />
        </div>
        <h1 className={`${styles.pageTitle} ${styles.updateTitle} animate-title-reveal`}>
          The <span className="whitespace-nowrap">Craig Jones</span> Update
        </h1>
        <div className={`${styles.match} animate-fade-up`} style={{ animationDelay: "0.15s" }}>
          <MomentMedia
            locale="en"
            media={{
              kind: "image",
              src: "/craig/match-kimura-buggy.png",
              alt: "A match against Craig Jones in the World Championship arena. From side control you can go knee on belly to mount, attack a Kimura or take the back. You play the Kimura and he plays the Buggy Choke.",
            }}
          />
        </div>
        <CraigClaim />
        <ul className={styles.facts}>
          {FACTS.map(([first, second]) => (
            <li key={first}>{first}<br />{second}</li>
          ))}
        </ul>
      </section>

      <section className="relative isolate section-rhythm px-6 bg-pixel-grid bg-pixel-grid-alt overflow-hidden md:px-12">
        <h2 className={H2}>B-Team Exclusive Items.</h2>
        <p className="max-w-xl mx-auto mt-6 mb-14 text-center text-lg leading-relaxed text-cream/75">
          Two new items are only sold from the vending machine at B-Team.
        </p>
        <div className="max-w-2xl mx-auto grid gap-12 sm:grid-cols-2">
          {ITEMS.map((item) => (
            <div key={item.name} className={styles.loot}>
              <div className={styles.lootTile}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.src} alt="" />
              </div>
              <h3 className={styles.cardTitle}>{item.name}</h3>
              <p className="max-w-[17rem] text-base leading-relaxed text-cream/70">{item.line}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative isolate section-rhythm px-6 bg-pixel-grid overflow-hidden md:px-12">
        <h2 className={`${H2} mb-10`}>Play Submission Saga.</h2>
        <div className="max-w-[640px] mx-auto"><StoreButtons /></div>
        <p className="mt-10 text-center text-sm text-cream/60">
          First pro grappler signed to a jiu-jitsu video game, as far as we know.
        </p>
      </section>
    </div>
  );
}
