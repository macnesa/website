import EditorialPage, { CaseHero, Shot, Delivery, CaseEnd } from "@/components/layout/EditorialPage";
import { projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";
import styles from "@/app/refinement.module.css";

const alraimiProject = projects.find(project => project.slug === "alraimi");

const caseStudy = {
  slug: "alraimi",
  title: "Alraimi Group",
  hero: {
    eyebrow: "B2B Manufacturing Website",
    titleLines: ["Alraimi", "Group."],
    summary:
      "A company profile and inquiry website for a manufacturing partner, built to explain services, qualify production requests, and prepare structured business follow-up.",
    meta: [
      {
        label: "Year",
        value: "2026",
      },
      {
        label: "Role",
        value: "Frontend / Inquiry / Production",
      },
      {
        label: "Stack",
        value: "Next.js / React / Cloudinary / Resend",
      },
    ],
    liveUrl: alraimiProject?.liveUrl,
  },
  primaryProof: {
    caption:
      "Public website surface for service presentation and inquiry entry.",
  },
  statement: {
    number: "01",
    label: "Project role",
    title: "Structured inquiry, not just a company profile.",
    description:
      "Alraimi needed a website that could explain fashion, packaging, quality-control, and shipping services while turning serious visitors into clearer production inquiries.",
    note:
      "A B2B marketing site with inquiry handling — not a marketplace, CRM, or factory platform.",
  },
  proof: {
    number: "02",
    label: "Proof montage",
    title: "From service context to business follow-up.",
    description:
      "The case needed to show how a business website moves from presentation into structured inquiry and production handoff.",
    items: [
      {
        id: "service-structure",
        number: "01",
        label: "Service structure",
        title: "Service context before the inquiry path.",
        description:
          "The service structure gives visitors enough context before they reach the form, so the inquiry starts with clearer intent.",
        caption: "Service layer: context before inquiry.",
      },
      {
        id: "inquiry-flow",
        number: "02",
        label: "Inquiry flow",
        title: "A clearer path from interest to production brief.",
        description:
          "The inquiry experience collects useful business context instead of reducing every lead into a generic contact message.",
        caption: "Flow layer: interest becomes a usable production brief.",
      },
      {
        id: "delivery-handoff",
        number: "03",
        label: "Delivery handoff",
        title: "Submission details prepared for business follow-up.",
        description:
          "The production side of the flow handles submitted context, optional files, validation, and email delivery.",
        caption: "Handoff layer: submission context prepared for follow-up.",
      },
    ],
  },
  flow: {
    number: "03",
    label: "Operating flow",
    title: "Inquiry operating flow.",
    description:
      "The website turns service interest into a usable production handoff instead of an unstructured contact message.",
    steps: [
      {
        number: "01",
        label: "Visitor",
        note: "Finds the manufacturing context",
      },
      {
        number: "02",
        label: "Service",
        note: "Reads service fit",
      },
      {
        number: "03",
        label: "Inquiry",
        note: "Sends structured requirements",
      },
      {
        number: "04",
        label: "Upload",
        note: "Adds file/context if needed",
      },
      {
        number: "05",
        label: "Email",
        note: "Details reach the business inbox",
      },
      {
        number: "06",
        label: "Follow-up",
        note: "Team follows up with better context",
      },
    ],
  },
  production: {
    number: "04",
    label: "Production readiness",
    title: "What made it production-ready.",
    description:
      "The production layer stayed practical: interface, inquiry, file handoff, and launch basics.",
    rows: [
      {
        label: "Interface",
        detail:
          "Frontend structure, responsive layout, and production website UI.",
      },
      {
        label: "Inquiry",
        detail:
          "Validated multi-step form with loading, error, autosave, and confirmation states.",
      },
      {
        label: "Files + Delivery",
        detail:
          "Cloudinary upload and Resend email handoff for submitted production context.",
      },
      {
        label: "Launch",
        detail:
          "SEO, metadata, sitemap, robots, analytics, deployment, and support.",
      },
    ],
    note:
      "The backend stays intentionally lightweight: inquiry handling, attachment validation, and email delivery.",
  },
  result: {
    number: "05",
    label: "Record",
    title: "Service context. Structured follow-up.",
    description: "Frontend, inquiry states, optional file context, and email delivery connect the public website to business follow-up.",
    outcomes: [
      "Clearer manufacturing inquiry path",
      "File-supported request context",
      "Email-ready business follow-up",
    ],
  },
};


export const metadata = createPageMetadata({
  title: caseStudy.title,
  description:
    "B2B manufacturing website case focused on inquiry flow, email delivery, SEO readiness, and launch support.",
});

export default function CasePage() {
  return (<EditorialPage><CaseHero study={caseStudy} /><div className={styles.manufacturing}><div className={styles.container}><Shot eager src="/images/evidence/alraimi-home.jpg" alt="Alraimi public homepage with manufacturing proposition, service navigation, and inquiry entry." caption="Public homepage · manufacturing context and inquiry entry" /></div></div>
<section className={`${styles.container} ${styles.statement}`}><h2>From service context<br />to a production brief.</h2><div><p className={styles.body}>{caseStudy.statement.description}</p><p className={styles.body}>{caseStudy.proof.items[0].description}</p><p className={styles.note}>{caseStudy.statement.note}</p></div></section>
<section className={`${styles.container} ${styles.split}`}><Shot src="/images/evidence/alraimi-inquiry.jpg" alt="Alraimi public production request form, shown empty alongside quotation guidance." caption="Public contact page · empty production inquiry form, captured December 2026" /><div><h2>A request the team<br />can follow up.</h2><p className={styles.body}>{caseStudy.proof.items[1].description}</p><p className={styles.body}>{caseStudy.proof.items[2].description}</p><p className={styles.note}>Implementation scope includes optional attachments and email handoff. The current public contact page shown here uses a shorter inquiry form.</p><p className={styles.serviceFlow}>Service context → Requirements → File context → Email → Follow-up</p></div></section>
<Delivery study={caseStudy} /><CaseEnd study={caseStudy} next="serenity" nextTitle="Serenity Phinisi" /></EditorialPage>);
}
