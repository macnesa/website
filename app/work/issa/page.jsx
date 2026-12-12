import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";
import styles from "@/app/elevation.module.css";

const issaProject = projects.find((project) => project.slug === "issa");

const issaMedia = {
  primary: {
    type: "image",
    src: "/images/issa/issa-teacher-today.jpg",
    alt:
      "ISSA Teacher CMS daily workspace detail.",
  },
  teacher: {
    type: "image",
    src: "/images/issa/issa-teacher-today.jpg",
    alt: "ISSA Teacher CMS public demo daily workspace detail.",
  },
  parent: {
    type: "image",
    src: "/images/issa/issa-parent-entry.jpg",
    alt: "ISSA Parent App public access screen.",
  },
  demoEntry: {
    type: "image",
    src: "/images/issa/issa-parent-entry.jpg",
    alt: "ISSA public demo entry point with Parent access and Teacher CMS link.",
  },
};

const caseStudy = {
  title: "ISSA",
  hero: {
    eyebrow: "Full-stack product",
    titleLines: ["ISSA"],
    label: "Student learning record system",
    summary:
      "A role-based platform connecting teacher documentation with the way parents understand a child’s learning progress.",
    meta: [
      {
        label: "Year",
        value: "2026",
      },
      {
        label: "Role",
        value: "Product / Frontend / Backend",
      },
      {
        label: "Stack",
        value: "React / Vite / Node.js / PostgreSQL",
      },
    ],
    liveUrl: issaProject?.liveUrl,
  },
  primaryProof: {
    caption:
      "One system presented through two purpose-built surfaces: Teacher CMS and Parent App.",
    media: issaMedia.primary,
  },
  statement: {
    number: "01",
    label: "Core record",
    title: "One learning record. Two perspectives.",
    description:
      "ISSA connects the operational work of teachers with the way parents understand a child’s development. Teachers create structured records through an institutional workspace. Parents receive the same information through a warmer, more narrative experience.",
  },
  problem: {
    number: "02",
    label: "Problem",
    title: "Learning data often exists without a coherent story.",
    description:
      "Attendance, scores, feedback, evidence, activities, and schedules are commonly separated across different records and conversations. ISSA was designed to keep those signals connected while presenting them differently to the people who use them.",
  },
  teacher: {
    number: "03",
    label: "Teacher operations",
    title: "An institutional ledger for daily academic work.",
    description:
      "The Teacher CMS gives educators a structured workspace for student records, attendance, scores, feedback, journals, evidence, schedules, and follow-up. Its dense visual language is deliberate: it prioritizes scanning, recording, and operational clarity.",
    media: issaMedia.teacher,
    proofs: [
      "Student records and class dashboard",
      "Attendance, scores, and academic follow-up",
      "Search and command palette for teacher workflows",
    ],
  },
  parent: {
    number: "04",
    label: "Parent communication",
    title: "The same record, translated into a human experience.",
    description:
      "The Parent App turns structured school records into readable summaries and narratives. Attendance, academic progress, teacher feedback, activities, evidence, and schedules remain connected without making the interface feel like an administrative dashboard.",
    media: issaMedia.parent,
    proofs: [
      "Student identity and learning summary",
      "Attendance and academic progress",
      "Teacher feedback, activities, and weekly schedule",
    ],
  },
  architecture: {
    number: "05",
    label: "System architecture",
    title: "Built around the record, not the dashboard.",
    description:
      "The product is organized around shared learning data first, then presented through the interface each role actually needs.",
    stages: [
      {
        title: "Teacher CMS",
        text: "Teachers create and maintain structured learning records.",
      },
      {
        title: "Shared backend",
        text:
          "Authentication, academic data, evidence, attendance, and progress are managed through one production backend and PostgreSQL database.",
      },
      {
        title: "Parent App",
        text: "Parents receive a role-specific view of the same underlying record.",
      },
    ],
  },
  designSystem: {
    number: "06",
    label: "Design system",
    title: "Shared product. Deliberately different interfaces.",
    description:
      "Shared data does not require shared visual treatment. Each surface uses Plus Jakarta Sans inside the product, but the Parent App stays warm, narrative, and restrained-brutalist while the CMS uses the structured Institutional Ledger system.",
    comparisons: [
      {
        label: "Parent App",
        detail:
          "Warm, readable, narrative, and shaped around how parents understand the child’s day-to-day development.",
      },
      {
        label: "Teacher CMS",
        detail:
          "Dense, institutional, and shaped around scanning, recording, searching, and maintaining academic records.",
      },
    ],
  },
  production: {
    number: "07",
    label: "Production",
    title: "A working system, not a static interface.",
    description:
      "The production layer covers the actual system behind the surfaces: database, sessions, public demo protection, deployment, and test coverage.",
    media: issaMedia.demoEntry,
    rows: [
      {
        label: "Data",
        detail: "Real PostgreSQL database on Neon with shared student learning records.",
      },
      {
        label: "Applications",
        detail: "Separate Parent and Teacher applications connected to a production API.",
      },
      {
        label: "Access",
        detail:
          "Role-specific sessions with read-only public demo mode for portfolio review.",
      },
      {
        label: "Delivery",
        detail:
          "Custom domains, responsive interfaces, automated frontend and backend test suites, Vercel, Render, and Neon deployment.",
      },
    ],
  },
  result: {
    number: "08",
    label: "Outcome",
    title: "A full-stack product shaped from both sides of the record.",
    description:
      "ISSA demonstrates product strategy, role-based UX, visual-system design, frontend engineering, backend integration, database architecture, testing, and production deployment within one coherent system.",
    outcomes: [
      "Teacher operations surface",
      "Parent-facing learning narrative",
      "Shared production record system",
    ],
    note:
      "The live entry point opens the Parent experience. The Teacher CMS is accessible from inside the product.",
  },
};

export const metadata = createPageMetadata({
  title: caseStudy.title,
  description:
    "ISSA is a full-stack student learning-record system connecting teacher documentation, attendance, academic progress, feedback, evidence, and parent-facing narratives.",
});

function ProductScreens() {
  return (
    <section aria-label="ISSA product views" className={styles.container}>
      <div className={styles.caseScreens}>
        <div className={styles.caseScreensGrid}>
          <figure className={styles.screenFigure}>
            <a href="/images/issa/issa-teacher-today.jpg" target="_blank" rel="noreferrer" aria-label="View Teacher workspace image at full size">
              <picture><source media="(max-width: 767px)" srcSet="/images/issa/issa-teacher-today-mobile.jpg" /><img src="/images/issa/issa-teacher-today.jpg" alt="Teacher CMS daily workspace, showing attendance and schedule tasks without student identities." width="1200" height="425" fetchPriority="high" /></picture>
            </a>
            <figcaption><strong>Teacher CMS</strong>Daily workspace detail from the read-only public demo.</figcaption>
          </figure>
          <figure className={styles.screenFigure}>
            <picture>
              <source media="(max-width: 767px)" srcSet="/images/issa/issa-parent-entry-mobile.jpg" />
              <img src="/images/issa/issa-parent-entry.jpg" alt="Parent application public sign-in screen, with its separate parent access path." width="1200" height="800" />
            </picture>
            <figcaption><strong>Parent App</strong>Public access screen. A separate entry to the shared learning record.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function HeroSection() {
  return (
    <section className={styles.caseHero}>
      <GridRails />
      <div className={styles.container}>
        <div className={styles.caseHeroGrid}>
          <div><p className={styles.eyebrow}>{caseStudy.hero.eyebrow}</p><h1 className={styles.caseTitle}>ISSA</h1><p className={styles.eyebrow}>{caseStudy.hero.label}</p></div>
          <div className={styles.caseSummary}>
            <p className={styles.featureDescription}>One learning record.<br />Two perspectives.</p><p className={styles.body}>{caseStudy.hero.summary}</p>
            <dl className={styles.projectFacts}>{caseStudy.hero.meta.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
            <a href={caseStudy.hero.liveUrl} target="_blank" rel="noreferrer" className={styles.textLink}>Open live system ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className={styles.caseSection}>
      <div className={`${styles.container} ${styles.caseEditorial}`}>
        <p className={styles.eyebrow}>The problem</p>
        <div><h2 className={styles.caseHeading}>One learning record.<br />Two perspectives.</h2><p className={styles.body}>{caseStudy.problem.description}</p><p className={styles.body}>{caseStudy.statement.description}</p></div>
      </div>
    </section>
  );
}

function WorkflowsSection() {
  return (
    <section aria-label="Teacher and parent workflows" className="border-t border-[#171614]/10">
      <div className={`${styles.container} ${styles.caseSection}`}>
        <div className={styles.workflow}>
          <div className={styles.workflowCopy}><p className={styles.eyebrow}>Teacher operations</p><h2 className={styles.caseHeading}>Start with the<br />day’s work.</h2><p className={`${styles.body} mt-6`}>From the daily workspace, a teacher can move into attendance, review the schedule, or begin a class record. The CMS keeps operational tasks together rather than scattering them across separate tools.</p></div>
          <div><p className={styles.body}>{caseStudy.teacher.description}</p><ul className={styles.taskList}>{caseStudy.teacher.proofs.map((proof) => <li key={proof}>{proof}</li>)}</ul></div>
        </div>
        <figure className={`${styles.screenFigure} ${styles.workflowImage} hidden md:block`}>
          <a href="/images/issa/issa-teacher-today.jpg" target="_blank" rel="noreferrer" aria-label="View Teacher workspace detail at full size"><img src="/images/issa/issa-teacher-today.jpg" alt="Real ISSA Teacher workspace: attendance action beside the daily schedule." width="1200" height="425" loading="lazy" /></a>
          <figcaption>Daily workspace detail · captured from the public read-only demo. <a href="/images/issa/issa-teacher-today.jpg" target="_blank" rel="noreferrer" className="underline underline-offset-4">View full size ↗</a></figcaption>
        </figure>
      </div>
      <div className={`${styles.container} ${styles.caseSection} border-t border-[#171614]/10`}>
        <div className={styles.workflow}>
          <div className={styles.workflowCopy}><p className={styles.eyebrow}>Parent communication</p><h2 className={styles.caseHeading}>A record that<br />reads like a story.</h2><p className={`${styles.body} mt-6`}>{caseStudy.parent.description}</p></div>
          <div><p className={styles.body}>The Parent App has its own access surface and a different reading rhythm. The same attendance, feedback, and academic progress are presented for understanding a child’s development.</p><ul className={styles.taskList}>{caseStudy.parent.proofs.map((proof) => <li key={proof}>{proof}</li>)}</ul><p className="mt-6 text-sm leading-7 text-[#625d55]">The Parent App uses a warm, narrative interface; the Teacher CMS prioritizes scanning, searching, and maintaining academic records.</p></div>
        </div>
      </div>
    </section>
  );
}

function ArchitectureSection() {
  return (
    <section className={styles.architecture}>
      <div className={`${styles.container} ${styles.caseEditorial}`}>
        <p className={styles.eyebrow}>Shared record architecture</p>
        <div><h2 className={styles.caseHeading}>{caseStudy.architecture.title}</h2><p className={styles.body}>{caseStudy.architecture.description}</p>
          <div className={styles.flow}>{caseStudy.architecture.stages.map((stage) => <article key={stage.title}><h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div>
        </div>
      </div>
    </section>
  );
}

function DeliverySection() {
  return (
    <section className={styles.caseSection}>
      <div className={`${styles.container} ${styles.caseEditorial}`}>
        <p className={styles.eyebrow}>Production & delivery</p>
        <div><h2 className={styles.caseHeading}>The system<br />behind the surfaces.</h2><p className={styles.body}>{caseStudy.production.description}</p>
          <div className={styles.delivery}>{caseStudy.production.rows.map((row) => <article key={row.label}><h3>{row.label}</h3><p className={styles.body}>{row.detail}</p></article>)}</div>
          <p className="mt-8 max-w-[720px] text-sm leading-7 text-[#625d55]">Production details above describe the project implementation. The public demo provides read-only access for portfolio review.</p>
        </div>
      </div>
    </section>
  );
}

function ResultSection() {
  return (
    <section className={`${styles.caseSection} border-t border-[#171614]/10`}>
      <div className={`${styles.container} ${styles.caseEditorial}`}>
        <p className={styles.eyebrow}>Outcome</p>
        <div><h2 className={styles.caseHeading}>{caseStudy.result.title}</h2><p className={styles.body}>{caseStudy.result.description}</p><ul className={styles.taskList}>{caseStudy.result.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul><p className={`${styles.body} mt-6`}>{caseStudy.result.note}</p>
          <div className={styles.caseLinks}><a href={caseStudy.hero.liveUrl} target="_blank" rel="noreferrer" className={styles.textLink}>Open the live system ↗</a><TransitionLink href="/work" className={styles.textLink}>Return to work archive ↗</TransitionLink><TransitionLink href="/work/alraimi" className={styles.textLink}>Next case: Alraimi →</TransitionLink></div>
        </div>
      </div>
    </section>
  );
}

export default function IssaCaseStudyPage() {
  return (
    <main id="main-content" className={styles.page}>
      <SiteHeader active="work" />
      <HeroSection />
      <ProductScreens />
      <ProblemSection />
      <WorkflowsSection />
      <ArchitectureSection />
      <DeliverySection />
      <ResultSection />
      <SiteFooter />
    </main>
  );
}
