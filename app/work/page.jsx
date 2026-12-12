import EditorialPage from "@/components/layout/EditorialPage";
import TransitionLink from "@/components/layout/TransitionLink";
import { projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";
import styles from "@/app/refinement.module.css";

export const metadata = createPageMetadata({ title: "Work", description: "Five project records across learning software, agency websites, manufacturing inquiries, hospitality, and Shopify commerce." });
const ordered = ["issa", "boson", "alraimi", "serenity", "zodiar"].map(slug=>projects.find(project=>project.slug===slug));
const summaries = {
  issa: "Teacher documentation and parent communication through one shared learning record.",
  boson: "Agency identity, a motion-led work archive, and clear service navigation.",
  alraimi: "Manufacturing services, structured inquiries, attachments, and email handoff.",
  serenity: "An image-led voyage website connecting onboard atmosphere with destination and inquiry information.",
  zodiar: "Shopify product discovery, purchase movement, and customer communication after checkout.",
};
export default function Work() {
  return <EditorialPage><header className={`${styles.container} ${styles.archiveHeader}`}><div><p className={styles.kicker}>Project index · five records</p><h1>Work.</h1></div><p className={styles.body}>Applications, business websites, and commerce. Each record sets out the context, contribution, and implementation.</p></header><section aria-label="Project index" className={`${styles.container} ${styles.index}`}>{ordered.map(project=><article key={project.slug} className={styles.indexRow}><TransitionLink href={project.href} aria-label={`Explore ${project.title}`}><img src={project.imageUrl} alt={`${project.title}: actual public interface capture`} width="1280" height={project.slug==="issa"?425:720} loading="lazy" /></TransitionLink><div><h2><TransitionLink href={project.href}>{project.title}</TransitionLink></h2><p className={styles.body}>{summaries[project.slug]}</p><p className={styles.note}>{project.slug==="issa"?"Independent product · React / Node.js / PostgreSQL":project.label}</p></div><div className={styles.indexLinks}><TransitionLink className={styles.link} href={project.href}>Read case ↗</TransitionLink><a className={styles.link} href={project.liveUrl} target="_blank" rel="noreferrer">Live site ↗</a></div></article>)}</section></EditorialPage>;
}
