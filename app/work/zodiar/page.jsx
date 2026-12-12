import EditorialPage, { CaseHero, Shot, Delivery, CaseEnd } from "@/components/layout/EditorialPage";
import { projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";
import styles from "@/app/refinement.module.css";

const zodiarProject = projects.find(project => project.slug === "zodiar");

const caseStudy = {
  title: "Zodiar Fragrance",
  hero: {
    eyebrow: "Shopify Ecommerce Experience",
    titleLines: ["Zodiar", "Fragrance."],
    summary:
      "A Shopify fragrance storefront and customer communication system built around product discovery, purchase clarity, post-purchase flow, and repeat customer communication.",
    meta: [
      {
        label: "Year",
        value: "2026",
      },
      {
        label: "Role",
        value: "Shopify / Storefront / Email Operations",
      },
      {
        label: "Platform",
        value: "Shopify",
      },
    ],
    liveUrl: zodiarProject?.liveUrl,
  },
  primaryProof: {
    caption:
      "Primary storefront surface for fragrance discovery, product browsing, and purchase entry.",
  },
  statement: {
    number: "01",
    label: "Project role",
    title: "The storefront had to sell the scent before the customer could smell it.",
    description:
      "Zodiar needed a Shopify experience that could carry fragrance mood, product discovery, product browsing, purchase clarity, and the communication layer after checkout.",
    note:
      "The work covered both the storefront experience and the post-purchase customer communication layer.",
  },
  system: {
    number: "02",
    label: "Commerce system",
    title: "A cleaner system from product discovery to repeat customer flow.",
    items: [
      {
        title: "Storefront presence",
        text: "The first impression had to carry fragrance mood without hiding the shopping path.",
      },
      {
        title: "Product discovery",
        text: "Collections and product surfaces needed to make scents easier to browse and compare.",
      },
      {
        title: "Purchase clarity",
        text: "Product and checkout movement had to stay direct instead of becoming only editorial.",
      },
      {
        title: "Email lifecycle",
        text: "After purchase, customer communication had to stay connected to the order and repeat path.",
      },
    ],
  },
  proof: {
    number: "03",
    label: "Experience proof",
    title: "From fragrance mood to ecommerce movement.",
    description:
      "The case had to connect storefront presence, product discovery, shopping clarity, and the customer journey after checkout.",
    items: [
      {
        id: "storefront",
        number: "01",
        label: "Storefront",
        title: "A fragrance storefront built around mood, product, and trust.",
        description:
          "The storefront needed to create desire while still keeping the shopping path visible.",
        caption: "Storefront presence as the customer-facing commerce surface.",
      },
      {
        id: "product-discovery",
        number: "02",
        label: "Product discovery",
        title: "Products needed to feel editorial without losing ecommerce clarity.",
        description:
          "Product surfaces had to support browsing, comparison, and movement toward purchase.",
        caption: "Product discovery structured around browsing and selection.",
      },
      {
        id: "purchase-path",
        number: "03",
        label: "Purchase path",
        title: "The shopping path had to stay close to the product story.",
        description:
          "The product journey needed a clear route from discovery into cart, checkout, and follow-up.",
        caption: "Product story connected to purchase movement.",
      },
    ],
  },
  postPurchase: {
    number: "04",
    label: "Post-purchase layer",
    title: "After checkout, the communication layer had to stay clear.",
    description:
      "Order, delivery, discovery, review, and repeat communication were treated as one customer journey after purchase.",
    emails: [
      {
        number: "01",
        title: "Order confirmation",
        detail: "Logo, format, and order detail.",
      },
      {
        number: "02",
        title: "Shipping update",
        detail: "Delivery context and order path.",
      },
      {
        number: "03",
        title: "Discovery follow-up",
        detail: "Experience and redeem path.",
      },
      {
        number: "04",
        title: "Review / repeat",
        detail: "Feedback and reorder cue.",
      },
    ],
  },
  production: {
    number: "05",
    label: "Production readiness",
    title: "What made the Shopify experience usable.",
    description:
      "The production layer stayed practical: storefront structure, product path, email lifecycle, and implementation checks.",
    rows: [
      {
        label: "Storefront",
        detail:
          "Shopify storefront sections, product surfaces, and brand-facing pages prepared for customer browsing.",
      },
      {
        label: "Product path",
        detail:
          "Collection, product discovery, and purchase movement kept clear across the shopping experience.",
      },
      {
        label: "Email lifecycle",
        detail:
          "Order, shipping, discovery, review, and repeat messages structured around the customer journey.",
      },
      {
        label: "QA / Handoff",
        detail:
          "Responsive checks, Shopify email tests, enabled-state review, and implementation handoff.",
      },
    ],
  },
  result: {
    number: "06",
    label: "Record",
    title: "Discovery through to customer communication.",
    description: "The delivery spans the Shopify storefront, product journey, and communication after checkout.",
    outcomes: [
      "Stronger storefront presence",
      "Clearer product discovery",
      "Cleaner post-purchase flow",
    ],
  },
};


export const metadata = createPageMetadata({
  title: caseStudy.title,
  description:
    "Shopify email operations case focused on customer communication, discovery follow-up, post-purchase, and repeat flow.",
});

export default function CasePage() {
  return (<EditorialPage><CaseHero study={caseStudy} /><div className={`${styles.container} ${styles.commerce}`}><Shot eager src="/images/evidence/zodiar-home.jpg" alt="Zodiar Shopify homepage with fragrance campaign and two collection entry links." caption="Public Shopify storefront · campaign and collection entry" /><Shot src="/images/evidence/zodiar-collection.jpg" alt="Zodiar collection showing four fragrance bottles, element names, and product titles." caption="Public collection · product comparison and browsing" /></div>
<section className={`${styles.container} ${styles.statement}`}><h2>Fragrance story.<br />Shopping clarity.</h2><div><p className={styles.body}>{caseStudy.statement.description}</p><p className={styles.body}>{caseStudy.proof.items[1].description} {caseStudy.proof.items[2].description}</p></div></section>
<section className={`${styles.container} ${styles.statement}`}><h2>After the order,<br />the experience continues.</h2><div><p className={styles.body}>{caseStudy.postPurchase.description}</p><ul className={styles.emailList}>{caseStudy.postPurchase.emails.map(item=><li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}</ul><p className={styles.note}>Email responsibilities are documented project scope. Customer orders and private email records are not displayed.</p></div></section><Delivery study={caseStudy} /><CaseEnd study={caseStudy} next="issa" nextTitle="ISSA" /></EditorialPage>);
}
