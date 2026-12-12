import EditorialPage from "@/components/layout/EditorialPage";
import TransitionLink from "@/components/layout/TransitionLink";
import { createPageMetadata } from "@/lib/site";
import styles from "@/app/refinement.module.css";

export const metadata = createPageMetadata({ title: "Contact", description: "Contact Macnesa for software engineering opportunities, relevant projects, and engineering collaboration." });
export default function Contact() {
  return <EditorialPage active="contact"><header className={`${styles.container} ${styles.contactHero}`}><p className={styles.kicker}>Contact</p><h1>Good work starts<br />with a conversation.</h1></header><section className={`${styles.container} ${styles.contactDirections}`}><div><p className={styles.lead}>For engineering roles, a project with a clear purpose, or a team that needs another pair of hands.</p><TransitionLink className={`${styles.link} mt-8`} href="/work">Explore the work first ↗</TransitionLink></div><dl><div><dt>Professional opportunities</dt><dd>Share the role, team, engineering context, and the contribution you’re looking for.</dd></div><div><dt>Projects & collaboration</dt><dd>A short description of the product or website, its current state, and the problem to solve is enough to begin. Include relevant links and timing if available.</dd></div></dl></section></EditorialPage>;
}
