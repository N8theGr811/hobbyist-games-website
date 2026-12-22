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

/** The rest of the release. The gift drops off the page once its window shuts. */
const GIFT_ENDS = Date.parse("2026-12-27T00:00:00Z");
const NEWS = [
  { src: "/craig/vila-raiz.png", alt: "A street in Vila Raiz with a pet shop and tiled roofs", name: "Vila Raiz", line: "A Brazilian beach town with its own academy, pet shop and tournament." },
  { src: "/craig/fighter-gi.png", alt: "A fighter in a blue gi and flip flops", name: "Gis and flip flops", line: "New gis and flip flops, plus new rashguards in the Pro Shop.", fighter: true },
  { src: "/craig/fighter-christmas.png", alt: "A fighter in the red Christmas gi and Santa hat", name: "Christmas gift", line: "Play between 4 PM Pacific on December 23 and 4 PM on December 26 to get the Christmas gi and Santa hat.", fighter: true, ends: GIFT_ENDS },
];

function currentNews() {
  return NEWS.filter((item) => !item.ends || Date.now() < item.ends);
}

/**
 * The Craig Jones Update page: one screenshot of a match with him, three
 * lines on what he does in the game, and the items his gym sells. In the
 * screenshot the player holds side control with the three skill-tree moves
 * equipped, so the move row shows more of the game than the starting pair.
 *
 * Nate, 2026-11-25: no clip, and nothing that reads as ad copy. Short statements.
 */
export default function CraigUpdatePage() {
  const news = currentNews();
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
        <CraigClaim />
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
        <h2 className={`${H2} mb-14`}>Also In The Update.</h2>
        <div className={`mx-auto grid gap-12 ${news.length === 3 ? "max-w-5xl md:grid-cols-3" : "max-w-3xl md:grid-cols-2"}`}>
          {news.map((item) => (
            <div key={item.name} className={styles.news}>
              <div className={styles.newsShot}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.src} alt={item.alt} loading="lazy" className={item.fighter ? styles.fighter : undefined} />
              </div>
              <h3 className={styles.cardTitle}>{item.name}</h3>
              <p className="max-w-[20rem] text-base leading-relaxed text-cream/70">{item.line}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative isolate section-rhythm px-6 bg-pixel-grid bg-pixel-grid-alt overflow-hidden md:px-12">
        <h2 className={`${H2} mb-10`}>Play Submission Saga.</h2>
        <div className="max-w-[640px] mx-auto"><StoreButtons /></div>
      </section>
    </div>
  );
}
