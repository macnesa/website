import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import TransitionLink from "./TransitionLink";
import styles from "@/app/refinement.module.css";

export default function EditorialPage({ active = "work", tone = "", children }) {
  return <main id="main-content" className={`${styles.page} ${tone}`}><SiteHeader active={active} />{children}<SiteFooter /></main>;
}

export function CaseHero({ study }) {
  return <header className={`${styles.container} ${styles.caseHero}`}><p className={styles.kicker}>{study.hero.eyebrow}</p><div className={styles.heroColumns}><h1>{study.hero.titleLines.map(line => <span key={line}>{line}</span>)}</h1><div><p className={styles.lead}>{study.hero.summary}</p><dl className={styles.meta}>{study.hero.meta.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl><a className={styles.link} href={study.hero.liveUrl} target="_blank" rel="noreferrer">Visit live site ↗</a></div></div></header>;
}

export function Shot({ src, alt, caption, className = "", eager = false }) {
  return <figure className={`${styles.shot} ${className}`}><a href={src} target="_blank" rel="noreferrer" aria-label={`View full capture: ${alt}`}><img src={src} alt={alt} width="1280" height="720" loading={eager ? "eager" : "lazy"} decoding="async" /></a>{caption && <figcaption>{caption} · <a href={src} target="_blank" rel="noreferrer" className="underline underline-offset-4">View full size ↗</a></figcaption>}</figure>;
}

export function Delivery({ study }) {
  return <section className={`${styles.container} ${styles.delivery}`}><h2>Implementation<br />& delivery.</h2><div><p className={styles.body}>{study.production.description}</p><dl>{study.production.rows.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.detail}</dd></div>)}</dl>{study.production.note && <p className={styles.note}>{study.production.note}</p>}</div></section>;
}

export function CaseEnd({ study, next, nextTitle }) {
  return <section className={`${styles.container} ${styles.end}`}><p className={styles.kicker}>Project record</p><h2>{study.result.title}</h2><p className={styles.body}>{study.result.description}</p><nav aria-label="Case study navigation"><TransitionLink className={styles.link} href="/work">All work ↗</TransitionLink><TransitionLink className={styles.link} href={`/work/${next}`}>Next: {nextTitle} →</TransitionLink></nav></section>;
}
