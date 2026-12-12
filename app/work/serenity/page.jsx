import EditorialPage, { CaseHero, Shot, Delivery, CaseEnd } from "@/components/layout/EditorialPage";
import { projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";
import styles from "@/app/refinement.module.css";

const serenityProject = projects.find(project => project.slug === "serenity");

const caseStudy = {
  title: "Serenity Phinisi",
  hero: {
    eyebrow: "Premium Phinisi Website",
    titleLines: ["Serenity", "Phinisi."],
    summary:
      "A premium phinisi website translating Serenity’s brand system into atmosphere, onboard experience, destination clarity, and inquiry flow.",
    meta: [
      {
        label: "Year",
        value: "2026",
      },
      {
        label: "Role",
        value: "Frontend / Responsive / Brand-to-Web",
      },
      {
        label: "Stack",
        value: "Next.js / Motion / Vercel",
      },
    ],
    liveUrl: serenityProject?.liveUrl,
  },
  primaryProof: {
    caption:
      "Primary website surface shaped around Serenity’s onboard atmosphere and maritime brand system.",
  },
  spirit: {
    number: "01",
    label: "Brand direction",
    title: "The website had to feel free at sea, not fake luxury.",
    description:
      "Serenity’s direction centered on freedom, exploration, connection, contemporary heritage, and effortless luxury. The website needed to translate that into a calm digital surface with clear onboard, destination, and inquiry paths.",
    terms: [
      "Freedom",
      "Exploration",
      "Connection",
      "Contemporary Heritage",
      "Effortless Luxury",
    ],
  },
  system: {
    number: "02",
    label: "Experience system",
    title: "A website system for atmosphere, heritage, destination, and contact.",
    items: [
      {
        title: "Atmosphere",
        text: "The first impression had to carry calm maritime depth without becoming a yacht cliché.",
      },
      {
        title: "Onboard comfort",
        text: "Deck, cabin, lounge, and sea rhythm had to support the feeling of staying aboard.",
      },
      {
        title: "Contemporary heritage",
        text: "The phinisi identity and Sumba Ikat reference had to inform the interface quietly.",
      },
      {
        title: "Inquiry path",
        text: "The website still needed a clear movement toward contact and voyage planning.",
      },
    ],
  },
  proof: {
    number: "03",
    label: "Visual proof",
    title: "Brand atmosphere, heritage detail, and inquiry movement had to work together.",
    description:
      "The page translates Serenity’s brand book into a website surface: maritime mood, onboard spaces, cultural detail, and a practical route toward contact.",
    items: [
      {
        id: "onboard-atmosphere",
        number: "01",
        label: "Onboard atmosphere",
        title: "A calm onboard world, not a loud luxury brochure.",
        description:
          "Deck, sail shade, loungers, bar, and open sea carried the feeling of life aboard.",
      },
      {
        id: "heritage-detail",
        number: "02",
        label: "Heritage detail",
        title: "Heritage had to appear as structure, not ornament.",
        description:
          "The Sumba Ikat direction informed a restrained detail layer so the website could feel rooted without becoming decorative.",
      },
      {
        id: "inquiry-movement",
        number: "03",
        label: "Inquiry movement",
        title: "The atmosphere still had to lead toward inquiry.",
        description:
          "Destination, onboard experience, and contact needed a simple path so the website stayed useful, not only atmospheric.",
      },
    ],
  },
  production: {
    number: "04",
    label: "Production readiness",
    title: "What made the brand translation usable as a website.",
    description:
      "The production layer stayed focused on responsive frontend, brand-to-web consistency, content structure, and contact readiness.",
    rows: [
      {
        label: "Frontend",
        detail:
          "Responsive implementation for a premium yacht website with image-led sections and editorial pacing.",
      },
      {
        label: "Responsive layout",
        detail:
          "Deck, destination, onboard, and contact content arranged to stay readable across screen sizes.",
      },
      {
        label: "Brand translation",
        detail:
          "Palette, wordmark discipline, heritage detail, and calm spacing translated from the Serenity brand system.",
      },
      {
        label: "Contact readiness",
        detail:
          "Voyage interest, destination context, and inquiry movement kept visible without turning the site into a booking engine.",
      },
    ],
  },
  result: {
    number: "05",
    label: "Record",
    title: "From maritime identity to voyage inquiry.",
    description: "Brand translation, responsive composition, destination information, and contact paths form the delivered website.",
    outcomes: [
      "Stronger maritime atmosphere",
      "Clearer onboard/destination story",
      "More direct inquiry path",
    ],
  },
};


export const metadata = createPageMetadata({
  title: caseStudy.title,
  description:
    "Premium yacht website case focused on atmosphere, destination clarity, responsive layout, and contact flow.",
});

export default function CasePage() {
  return (<EditorialPage><CaseHero study={caseStudy} /><div className={styles.maritime}><div className={styles.container}><Shot eager src="/images/evidence/serenity-home.jpg" alt="Serenity website opening with ocean footage, serif headline, and voyage inquiry link." caption="Public website · ocean-led opening and voyage entry" /></div></div>
<section className={`${styles.container} ${styles.serenityStory}`}><p className={styles.kicker}>Brand to web</p><h2>Space for the sea.<br />A clear way aboard.</h2><p className={styles.body}>{caseStudy.spirit.description}</p></section><div className={styles.container}><Shot className={styles.wideStory} src="/images/evidence/serenity-experience.jpg" alt="Serenity website experience section with layered onboard and maritime photography." caption="Public website · onboard experience and image composition" /></div>
<section className={`${styles.container} ${styles.statement}`}><h2>Atmosphere, with<br />a practical destination.</h2><div><p className={styles.body}>{caseStudy.proof.items[0].description}</p><p className={styles.body}>{caseStudy.proof.items[1].description}</p><p className={styles.body}>{caseStudy.proof.items[2].description}</p><p className={styles.note}>Destination pages, rates and schedule context, and inquiry delivery support voyage planning. The scope is a marketing website, not a booking engine.</p></div></section><Delivery study={caseStudy} /><CaseEnd study={caseStudy} next="boson" nextTitle="Boson Collective" /></EditorialPage>);
}
