import EditorialPage, { CaseHero, Shot, Delivery, CaseEnd } from "@/components/layout/EditorialPage";
import { projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";
import styles from "@/app/refinement.module.css";

const bosonProject = projects.find(project => project.slug === "boson");

const caseStudy = {
  title: "Boson Collective",
  hero: {
    eyebrow: "Agency Website",
    titleLines: ["Boson", "Collective."],
    summary:
      "An agency website built to sharpen first impression, frame selected work as proof, clarify services, and move visitors toward contact.",
    meta: [
      {
        label: "Year",
        value: "2026",
      },
      {
        label: "Role",
        value: "Frontend / Structure / Motion",
      },
      {
        label: "Stack",
        value: "Next.js / GSAP / Vercel",
      },
    ],
    liveUrl: bosonProject?.liveUrl,
  },
  primaryProof: {
    caption: "Primary website surface for agency positioning and first impression.",
  },
  statement: {
    number: "01",
    label: "Project role",
    title: "Structure made the agency easier to believe.",
    description:
      "The website needed to turn a strong visual identity into a clearer business surface: first impression, selected work, services, and contact.",
    note:
      "The work was not about making a louder creative page. It was about making proof easier to read.",
  },
  system: {
    number: "02",
    label: "Agency proof system",
    title: "A sharper structure for first impression, work proof, and inquiry.",
    items: [
      {
        title: "First impression",
        text: "A darker, sharper opening surface for immediate agency credibility.",
      },
      {
        title: "Work proof",
        text: "Selected work framed as evidence instead of a loose gallery.",
      },
      {
        title: "Service clarity",
        text: "Services arranged so visitors understand what the agency can handle.",
      },
      {
        title: "Motion discipline",
        text: "Motion supports rhythm and attention without becoming the product.",
      },
    ],
  },
  proof: {
    number: "03",
    label: "Visual proof",
    title: "The agency needed structure before spectacle.",
    description:
      "The case is carried by three surfaces: first impression, selected work as proof, and services moving toward contact.",
    items: [
      {
        id: "presence",
        number: "01",
        label: "Presence",
        title: "A darker, sharper first impression.",
        description:
          "The first screen needed to make the agency feel credible before asking visitors to explore.",
        caption: "First impression with clear hierarchy.",
      },
      {
        id: "work-proof",
        number: "02",
        label: "Work proof",
        title: "Selected work as proof, not decoration.",
        description:
          "Project records needed to support credibility, not become a gallery dump.",
        caption: "Selected work framed around evidence.",
      },
      {
        id: "service-path",
        number: "03",
        label: "Service path",
        title: "Services had to lead somewhere.",
        description:
          "Service framing needed to connect directly to trust and contact.",
        caption: "Services, trust, and contact stay connected.",
      },
    ],
  },
  production: {
    number: "04",
    label: "Production readiness",
    title: "What made it usable in production.",
    description:
      "The production layer stayed focused on frontend implementation, motion discipline, structure, and launch readiness.",
    rows: [
      {
        label: "Frontend",
        detail:
          "Responsive implementation for the agency homepage, work sections, service blocks, and contact path.",
      },
      {
        label: "Motion",
        detail:
          "GSAP motion used to support pacing and attention without turning the site into a playground.",
      },
      {
        label: "Structure",
        detail:
          "Work, services, trust, and contact arranged around a clearer inquiry path.",
      },
      {
        label: "Launch",
        detail:
          "Vercel deployment, responsive QA, route checks, and production support.",
      },
    ],
  },
  result: {
    number: "05",
    label: "Record",
    title: "A website built around the agency’s work.",
    description: "Responsive frontend, motion, work presentation, and service navigation connect agency identity to contact.",
    outcomes: [
      "Sharper first impression",
      "Selected work framed as proof",
      "Services closer to contact",
    ],
  },
};


export const metadata = createPageMetadata({
  title: caseStudy.title,
  description:
    "Agency website case focused on visual structure, selected work, service framing, motion, and frontend production.",
});

export default function CasePage() {
  return (<EditorialPage><CaseHero study={caseStudy} /><div className={styles.agency}><div className={styles.container}><Shot eager src="/images/evidence/boson-work.jpg" alt="Boson work archive showing the Elysium project in its interactive gallery." caption="Boson work archive · actual website presentation, not an authored Boson client project" /></div></div>
<section className={`${styles.container} ${styles.statement}`}><h2>Identity, motion,<br />and readable work.</h2><div><p className={styles.body}>{caseStudy.statement.description}</p><p className={styles.body}>Frontend implementation connects the opening identity, selected-work presentation, service information, and contact. GSAP motion, WebGL atmosphere, and a CMS-backed structure support that sequence.</p><p className={styles.note}>The work pictured belongs to Boson’s agency portfolio. My contribution is the website implementation and presentation.</p></div></section>
<section className={styles.agencyText}><div className={styles.container}><h2>The spectacle still<br />has somewhere to go.</h2><p className={styles.body}>{caseStudy.proof.items[2].description} Service navigation makes the agency’s social media, production, branding, and website work directly accessible.</p><Shot className={styles.agencyServices} src="/images/evidence/boson-services.jpg" alt="Boson website service navigation for social media, production, branding, and website development." caption="Public homepage · service navigation, captured December 2026" /></div></section>
<Delivery study={caseStudy} /><CaseEnd study={caseStudy} next="zodiar" nextTitle="Zodiar Fragrance" /></EditorialPage>);
}
