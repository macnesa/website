import EditorialPage from "@/components/layout/EditorialPage";
import TransitionLink from "@/components/layout/TransitionLink";
import { createPageMetadata } from "@/lib/site";
import styles from "@/app/refinement.module.css";

export const metadata = createPageMetadata({ title: "About", description: "Macnesa’s professional profile: software engineering, frontend craft, and production delivery across applications and business websites." });
const capabilities = [
  ["Interfaces", "React, Next.js, JavaScript, TypeScript, CSS, and Tailwind CSS. Responsive layouts, application states, and purposeful interaction.", "Applied across ISSA, agency, manufacturing, and hospitality websites."],
  ["Application logic", "Node.js, Express, PHP, PostgreSQL, and MySQL. API integration, relational data, role-based flows, and submission handling.", "ISSA connects teacher operations and parent communication through a shared backend."],
  ["Production delivery", "Git, Docker, deployment, metadata, file handling, and email integration. Delivery includes the path from interface to operational handoff.", "Cloudinary and Resend inquiry workflows; Shopify storefront and customer communication."],
];
export default function About() {
  return <EditorialPage active="about">
    <header className={`${styles.container} ${styles.profileHero}`}><p className={styles.kicker}>Professional profile</p><h1>Engineering<br />with an eye<br />for the interface.</h1><div className={styles.profileIntro}><nav aria-label="Explore profile"><TransitionLink className={styles.link} href="/work">Selected work ↗</TransitionLink><TransitionLink className={styles.link} href="/contact">Contact ↗</TransitionLink></nav><p className={styles.lead}>I’m Macnesa, a web developer working across application logic, frontend craft, and production delivery. The work ranges from role-based software to business websites and ecommerce.</p></div></header>
    <section className={`${styles.container} ${styles.professional}`}><h2>Professional<br />experience.</h2><div><p className={styles.kicker}>zi.care · 2023</p><h3>Full Stack Engineer</h3><p className={styles.body}>Built product features in a healthtech team, contributing interface implementation, application logic, and team handoff.</p><p className={styles.note}>A professional engineering context separate from the independent product and website projects presented in this portfolio.</p></div></section>
    <section className={`${styles.container} ${styles.professional}`}><h2>Independent product<br />& project delivery.</h2><div><h3>From application workflows to public websites.</h3><p className={styles.body}>ISSA brings product definition, teacher and parent interfaces, a shared API, database design, and deployment into one learning-record system.</p><p className={`${styles.body} mt-5`}>Client website work covers manufacturing inquiries, hospitality storytelling, agency presentation, and Shopify commerce. Each project record distinguishes the website contribution from the client’s own business or creative work.</p><TransitionLink className={`${styles.link} mt-6`} href="/work">Read the project records ↗</TransitionLink></div></section>
    <section className={`${styles.container} ${styles.capabilities}`}><h2>The interface is one part<br />of the system.</h2>{capabilities.map(([title,copy,evidence])=><article key={title} className={styles.capability}><h3>{title}</h3><p>{copy}</p><p className={styles.note}>{evidence}</p></article>)}</section>
  </EditorialPage>;
}
