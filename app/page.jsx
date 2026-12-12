import HomeMotion from "@/components/HomeMotion";
import HeroSignalField from "@/components/home/HeroSignalField";
import ProjectRevealFrame from "@/components/home/ProjectRevealFrame";
import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { projects } from "@/lib/projects";
import { siteIdentity } from "@/lib/site";
import styles from "./elevation.module.css";

const issa = projects.find((project) => project.slug === "issa");
const boson = projects.find((project) => project.slug === "boson");
const archive = ["alraimi", "serenity", "zodiar"].map((slug) => projects.find((project) => project.slug === slug));
const contributions = {
  alraimi: "Service pages, structured production inquiries, file upload, and email handoff.",
  serenity: "Brand-to-web implementation, destination storytelling, and a clear inquiry path.",
  zodiar: "Shopify storefront and customer communication, from discovery to repeat purchase.",
};

export default function Home() {
  return (
    <main id="main-content" data-motion-root="" className={styles.page}>
      <HomeMotion />
      <SiteHeader active="home" />
      <section id="top" data-section="hero" className={styles.hero}>
        <GridRails />
        <HeroSignalField />
        <div className={`${styles.container} ${styles.heroInner}`}>
          <p className={styles.eyebrow}>{siteIdentity.role}</p>
          <div data-hero-copy="" className={styles.heroCopy}>
            <p>Web applications, business websites, and the workflows behind them.</p>
            <div className={styles.heroActions}>
              <a href="#work" className={styles.primaryLink}>View selected work <span aria-hidden="true">↘</span></a>
              <a href="#contact" className={styles.textLink}>Contact <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <h1 aria-label="Built To Work" className={styles.heroTitle}>
            <span>Built</span><span>To Work</span>
          </h1>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className={styles.work}>
        <div className={styles.container}>
          <div data-motion-section="" className={styles.sectionIntro}>
            <div><p className={styles.eyebrow}>Selected work</p><h2 data-motion-reveal="" id="work-title" className={styles.sectionTitle}>Applications<br />& websites.</h2></div>
            <TransitionLink href="/work" className={styles.textLink}>View work archive <span aria-hidden="true">↗</span></TransitionLink>
          </div>

          <article data-motion-section="" className={styles.issaFeature}>
            <TransitionLink href={issa.href} aria-label="Explore ISSA case study" data-motion-reveal="" className={styles.issaImage}>
              <div className={styles.productCanvas}>
                <picture><source media="(max-width: 767px)" srcSet="/images/issa/issa-teacher-today-mobile.jpg" /><img src="/images/issa/issa-teacher-today.jpg" alt="ISSA Teacher CMS: daily attendance task and school schedule in the public read-only demo." width="1200" height="425" loading="lazy" /></picture>
              </div>
              <span className={styles.imageCaption}>Teacher workspace · public demo detail</span>
            </TransitionLink>
            <div data-motion-reveal="" className={styles.featureCopy}>
              <p className={styles.eyebrow}>Learning record system</p>
              <h3 className={styles.projectTitle}><TransitionLink href={issa.href}>ISSA</TransitionLink></h3>
              <p className={styles.featureDescription}>One learning record.<br />Two perspectives.</p>
              <p className={styles.body}>Teacher documentation and parent communication, connected through a shared backend.</p>
              <dl className={styles.projectFacts}><div><dt>My scope</dt><dd>Product / Frontend / Backend</dd></div><div><dt>Built with</dt><dd>React / Node.js / PostgreSQL</dd></div></dl>
              <TransitionLink href={issa.href} className={styles.textLink}>Explore the case <span aria-hidden="true">↗</span></TransitionLink>
              <a href={issa.liveUrl} target="_blank" rel="noreferrer" className={styles.liveLink}>Open live system ↗</a>
            </div>
          </article>

          <article data-motion-section="" className={styles.bosonFeature}>
            <div data-motion-reveal="" className={styles.bosonIntro}>
              <div><p className={styles.eyebrow}>Agency website</p><h3 className={styles.bosonTitle}><TransitionLink href={boson.href}>Boson<br />Collective.</TransitionLink></h3></div>
              <div className={styles.bosonDescription}><p className={styles.body}>Agency identity, selected work, and service clarity. Responsive frontend with GSAP motion and a CMS-backed structure.</p><TransitionLink href={boson.href} className={styles.textLink}>View the project <span aria-hidden="true">↗</span></TransitionLink><a href={boson.liveUrl} target="_blank" rel="noreferrer" className={styles.liveLink}>Live site ↗</a></div>
            </div>
            <ProjectRevealFrame project={boson} frameClassName="aspect-[16/9]" imageClassName="object-top" />
            <p className={styles.imageCaption}>Boson website · work archive / pointer reveal: services</p>
          </article>

          <div className={styles.archiveIntro}><h3>More selected work</h3><span>Business websites & commerce</span></div>
          <div data-motion-section="" className={styles.archive}>
            {archive.map((project) => (
              <article data-motion-reveal="" key={project.slug} className={styles.archiveRecord}>
                <div className={styles.archiveImage}><ProjectRevealFrame project={project} frameClassName="aspect-[16/9]" imageClassName="object-top" /></div>
                <div><h4><TransitionLink href={project.href}>{project.title}</TransitionLink></h4><p className={styles.body}>{contributions[project.slug]}</p><div className={styles.archiveLinks}><TransitionLink href={project.href} className={styles.textLink}>Case study ↗</TransitionLink><a href={project.liveUrl} target="_blank" rel="noreferrer" className={styles.liveLink}>Live site ↗</a></div></div>
                <p className={styles.imageCaption}>Public website capture</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-motion-section="" aria-labelledby="experience-title" className={styles.experience}>
        <div className={styles.container}>
          <div data-motion-reveal="" className={styles.experienceIntro}><p className={styles.eyebrow}>Professional record</p><h2 id="experience-title" className={styles.sectionTitle}>Experience<br />& delivery.</h2><TransitionLink href="/about" className={styles.textLink}>Read the professional profile ↗</TransitionLink></div>
          <div className={styles.experienceRecords}>
            <article data-motion-reveal=""><p className={styles.recordDate}>Independent product</p><div><h3>Product engineering</h3><p className={styles.body}>ISSA: role-based teacher and parent interfaces, a shared API, relational data, and deployment. Responsibility across the product and its implementation.</p><TransitionLink href="/work" className={styles.textLink}>See the project records ↗</TransitionLink></div></article>
            <article data-motion-reveal=""><p className={styles.recordDate}><time dateTime="2023">2023</time></p><div><h3>Full Stack Engineer<br /><span>zi.care</span></h3><p className={styles.body}>Built product features in a healthtech team, contributing interface implementation, application logic, and team handoff.</p><p className={styles.recordEvidence}>Interface implementation / Application logic / Team handoff</p></div></article>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
