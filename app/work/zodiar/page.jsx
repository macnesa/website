import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";

const zodiarProject = projects.find((project) => project.slug === "zodiar");

const zodiarMedia = {
  storefront: {
    type: "image",
    src: "https://res.cloudinary.com/dombq6plz/image/upload/v1783011616/ChatGPT_Image_Jul_2_2026_09_48_51_PM_czmvnz.png",
    alt: "Zodiar Fragrance Shopify storefront visual proof.",
  },
  productDiscovery: {
    type: "product-discovery",
  },
  purchasePath: {
    type: "purchase-path",
  },
};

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
    media: zodiarMedia.storefront,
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
        media: zodiarMedia.storefront,
      },
      {
        id: "product-discovery",
        number: "02",
        label: "Product discovery",
        title: "Products needed to feel editorial without losing ecommerce clarity.",
        description:
          "Product surfaces had to support browsing, comparison, and movement toward purchase.",
        caption: "Product discovery structured around browsing and selection.",
        media: zodiarMedia.productDiscovery,
      },
      {
        id: "purchase-path",
        number: "03",
        label: "Purchase path",
        title: "The shopping path had to stay close to the product story.",
        description:
          "The product journey needed a clear route from discovery into cart, checkout, and follow-up.",
        caption: "Product story connected to purchase movement.",
        media: zodiarMedia.purchasePath,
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
    title:
      "A Shopify fragrance experience connecting storefront discovery with post-purchase communication.",
    description:
      "The project works as an ecommerce record: product-facing storefront, clearer product discovery, purchase movement, and customer communication after checkout.",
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

function Container({ children, className = "" }) {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}

function SectionKicker({ number, label, light = false }) {
  return (
    <div className="flex items-baseline gap-4 lg:block">
      <p
        className={`text-sm font-semibold tabular-nums ${
          light ? "text-[#f1c18d]" : "text-[#b66b43]"
        }`}
      >
        {number}
      </p>
      <p
        className={`mt-0 text-[11px] font-bold uppercase leading-none tracking-[0.2em] lg:mt-5 ${
          light ? "text-[#fff3df]/55" : "text-[#6d6558]"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

function MetaList({ items }) {
  return (
    <dl className="grid gap-4 border-t border-[#171614]/[0.08] pt-5 sm:grid-cols-2 lg:grid-cols-1">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-[#171614]/[0.06] pb-4 last:border-b-0"
        >
          <dt className="text-[11px] font-bold uppercase leading-5 tracking-[0.16em] text-[#8B6A4F]">
            {item.label}
          </dt>
          <dd className="text-sm font-semibold leading-5 tracking-[-0.01em] text-[#171614]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ZodiarMedia({
  media,
  className = "",
  imageClassName = "",
  imageFit = "object-cover",
}) {
  if (!media) return null;

  if (media.type === "image") {
    return (
      <figure
        className={`relative overflow-hidden border border-[#171614]/[0.055] bg-[#f1dfcb] ${className}`}
      >
        <img
          src={media.src}
          alt={media.alt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full ${imageFit} ${imageClassName}`}
        />
      </figure>
    );
  }

  if (media.type === "product-discovery") {
    return <ProductDiscoveryPlate className={className} />;
  }

  if (media.type === "purchase-path") {
    return <PurchasePathPlate className={className} />;
  }

  return null;
}

function ProductDiscoveryPlate({ className = "" }) {
  const rows = [
    {
      number: "01",
      label: "Collection",
      value: "Browse fragrance families",
    },
    {
      number: "02",
      label: "Product",
      value: "Compare scent direction",
    },
    {
      number: "03",
      label: "Discovery",
      value: "Enter through sample experience",
    },
  ];

  return (
    <div
      className={`relative overflow-hidden border border-[#171614]/[0.055] bg-[linear-gradient(135deg,#fff8ed_0%,#e6c6a5_52%,#9a5e3b_100%)] ${className}`}
    >
      <div className="absolute inset-0 flex items-end p-5 sm:p-7">
        <div className="w-full max-w-[31rem]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5f3d2c]/75">
            Product discovery
          </p>

          <p className="mt-5 max-w-[22rem] text-[clamp(1.45rem,4vw,2.45rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-[#171614]">
            Browse, compare, discover.
          </p>

          <div className="mt-7">
            {rows.map((row) => (
              <div
                key={row.number}
                className="grid grid-cols-[64px_104px_minmax(0,1fr)] items-baseline gap-4 border-t border-[#171614]/[0.12] py-4"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8B6A4F]">
                  {row.number}
                </p>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5f3d2c]/60">
                  {row.label}
                </p>
                <p className="text-sm font-semibold leading-5 tracking-[-0.01em] text-[#171614]">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PurchasePathPlate({ className = "" }) {
  const rows = [
    {
      number: "01",
      label: "Product story",
    },
    {
      number: "02",
      label: "Add to cart",
    },
    {
      number: "03",
      label: "Checkout",
    },
  ];

  return (
    <div
      className={`relative overflow-hidden border border-[#171614]/[0.055] bg-[linear-gradient(140deg,#5f3d2c_0%,#9b6545_48%,#f1dfcb_100%)] ${className}`}
    >
      <div className="absolute inset-0 flex items-end p-5 sm:p-7">
        <div className="w-full max-w-[30rem]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#fff3df]/70">
            Purchase path
          </p>

          <div className="mt-6">
            {rows.map((row) => (
              <div
                key={row.number}
                className="grid grid-cols-[64px_minmax(0,1fr)] items-baseline gap-4 border-t border-[#fff3df]/[0.22] py-4"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f1c18d]">
                  {row.number}
                </p>
                <p className="text-[clamp(1.3rem,3.6vw,2.15rem)] font-semibold leading-[0.96] tracking-[-0.055em] text-[#fff3df]">
                  {row.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 inline-flex border-b border-[#fff3df]/[0.45] pb-2 text-sm font-semibold text-[#fff3df]">
            Product movement →
          </div>
        </div>
      </div>
    </div>
  );
}

function EmailOperationsPlate() {
  return (
    <div className="relative overflow-hidden border border-[#fff3df]/[0.12] bg-[#fff8ed]/[0.08] p-5 sm:p-7">
      <div className="grid gap-3 sm:grid-cols-2">
        {caseStudy.postPurchase.emails.map((email) => (
          <article
            key={email.title}
            className="bg-[#fff8ed]/[0.9] p-4 text-[#171614] shadow-[0_18px_50px_rgba(23,22,20,0.08)] backdrop-blur-sm sm:p-5"
          >
            <p className="text-[11px] font-bold uppercase leading-none tracking-[0.16em] text-[#8B6A4F]">
              Email {email.number}
            </p>
            <h3 className="mt-6 text-[clamp(1.25rem,5vw,1.7rem)] font-semibold leading-[0.96] tracking-[-0.05em]">
              {email.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#5f5a52]">
              {email.detail}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProofText({ item }) {
  return (
    <div>
      <p className="text-sm font-semibold tabular-nums text-[#b66b43]">
        {item.number}
      </p>
      <p className="mt-5 text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#6d6558]">
        {item.label}
      </p>
      <h3 className="mt-4 max-w-[680px] text-pretty text-[clamp(1.9rem,8vw,2.5rem)] font-semibold leading-[0.96] tracking-[-0.052em] sm:mt-5 sm:text-[clamp(1.85rem,3vw,3.35rem)] sm:leading-[0.94] sm:tracking-[-0.058em]">
        {item.title}
      </h3>
      <p className="mt-4 max-w-[520px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
        {item.description}
      </p>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative pb-8 pt-16 sm:pb-[clamp(2.5rem,5vw,4.5rem)] sm:pt-[clamp(72px,9vw,124px)]">
      <GridRails />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_430px] lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B6A4F]">
              {caseStudy.hero.eyebrow}
            </p>
            <h1
              aria-label={caseStudy.hero.titleLines.join(" ")}
              className="mt-6 max-w-[1120px] text-[clamp(3.5rem,16vw,5rem)] font-semibold uppercase leading-[0.8] tracking-[-0.085em] sm:text-[clamp(4.1rem,9.5vw,9.6rem)] sm:leading-[0.78] sm:tracking-[-0.09em]"
            >
              {caseStudy.hero.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </div>

          <div className="pt-5">
            <p className="text-pretty text-[1.12rem] leading-[1.58] tracking-[-0.025em] text-[#4f4a43] sm:text-[clamp(1.08rem,1.5vw,1.3rem)] sm:leading-[1.55]">
              {caseStudy.hero.summary}
            </p>

            <div className="mt-7">
              <MetaList items={caseStudy.hero.meta} />
            </div>

            {caseStudy.hero.liveUrl ? (
              <a
                href={caseStudy.hero.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition hover:border-[#171614]/[0.12] hover:text-[#8B6A4F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b66b43]"
              >
                Live site ↗
              </a>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

function PrimaryStorefrontProofSection() {
  return (
    <section className="pb-12 sm:pb-[clamp(56px,7vw,104px)]">
      <Container>
        <ZodiarMedia
          media={caseStudy.primaryProof.media}
          className="aspect-[16/9] min-h-[260px] shadow-[0_24px_90px_rgba(23,22,20,0.09)] sm:min-h-[420px]"
          imageFit="object-cover"
          imageClassName="object-center"
        />

        <p className="mt-4 max-w-[540px] text-sm leading-6 text-[#6d6558] sm:ml-auto sm:text-right">
          {caseStudy.primaryProof.caption}
        </p>
      </Container>
    </section>
  );
}

function StatementSection() {
  return (
    <section className="py-12 sm:py-[clamp(56px,7vw,104px)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.statement.number}
            label={caseStudy.statement.label}
          />

          <div>
            <h2 className="max-w-[980px] text-pretty text-[clamp(2.55rem,9vw,4rem)] font-semibold leading-[0.88] tracking-[-0.072em] sm:text-[clamp(3rem,5.6vw,6.2rem)] sm:leading-[0.84] sm:tracking-[-0.08em]">
              {caseStudy.statement.title}
            </h2>
            <p className="mt-7 max-w-[800px] text-[1.1rem] leading-7 tracking-[-0.02em] text-[#4f4a43] sm:text-[clamp(1.05rem,1.4vw,1.22rem)] sm:leading-8">
              {caseStudy.statement.description}
            </p>
            <p className="mt-5 max-w-[720px] text-[1.02rem] leading-7 text-[#625d55] sm:text-base">
              {caseStudy.statement.note}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CommerceSystemSection() {
  return (
    <section className="bg-[#5f3d2c] py-12 text-[#fff3df] sm:py-[clamp(56px,8vw,104px)]">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.system.number}
            label={caseStudy.system.label}
            light
          />

          <div>
            <p className="max-w-[900px] text-pretty text-[clamp(1.8rem,3.5vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.06em] text-[#fff3df]">
              {caseStudy.system.title}
            </p>

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {caseStudy.system.items.map((item, index) => (
                <article
                  key={item.title}
                  className="border-t border-[#fff3df]/[0.14] pt-5"
                >
                  <p className="text-sm font-semibold tabular-nums text-[#f1c18d]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 text-[clamp(1.35rem,5vw,1.9rem)] font-semibold leading-none tracking-[-0.045em]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-[460px] text-[15px] leading-7 text-[#f2ddc7]">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ExperienceProofSection() {
  const [storefront, productDiscovery, purchasePath] = caseStudy.proof.items;

  return (
    <section className="pb-12 pt-12 sm:pb-[clamp(56px,7vw,104px)] sm:pt-[clamp(56px,7vw,96px)]">
      <Container>
        <div className="grid gap-8 pb-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.proof.number}
            label={caseStudy.proof.label}
          />

          <div>
            <h2 className="max-w-[860px] text-pretty text-[clamp(2.1rem,4vw,4.4rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
              {caseStudy.proof.title}
            </h2>
            <p className="mt-4 max-w-[720px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
              {caseStudy.proof.description}
            </p>
          </div>
        </div>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:gap-14">
          <ProofText item={storefront} />

          <div>
            <ZodiarMedia
              media={storefront.media}
              className="aspect-[4/3]"
              imageFit="object-cover"
              imageClassName="object-center"
            />
            <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#6d6558]">
              {storefront.caption}
            </p>
          </div>
        </article>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.56fr)_minmax(0,0.44fr)] lg:items-center lg:gap-14">
          <div>
            <ZodiarMedia
              media={productDiscovery.media}
              className="aspect-[4/3]"
            />
            <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#6d6558]">
              {productDiscovery.caption}
            </p>
          </div>

          <div className="lg:pl-8">
            <ProofText item={productDiscovery} />
          </div>
        </article>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:gap-14">
          <ProofText item={purchasePath} />

          <div>
            <ZodiarMedia media={purchasePath.media} className="aspect-[4/3]" />
            <p className="mt-4 max-w-[520px] text-sm leading-6 text-[#6d6558]">
              {purchasePath.caption}
            </p>
          </div>
        </article>
      </Container>
    </section>
  );
}

function PostPurchaseLayerSection() {
  return (
    <section className="bg-[#171614] py-12 text-[#fff3df] sm:py-[clamp(56px,8vw,104px)]">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.postPurchase.number}
            label={caseStudy.postPurchase.label}
            light
          />

          <div>
            <p className="max-w-[900px] text-pretty text-[clamp(1.8rem,3.5vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.06em] text-[#fff3df]">
              {caseStudy.postPurchase.title}
            </p>
            <p className="mt-5 max-w-[720px] text-[1.04rem] leading-7 text-[#f2ddc7] sm:text-base">
              {caseStudy.postPurchase.description}
            </p>

            <div className="mt-9">
              <EmailOperationsPlate />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ProductionReadinessSection() {
  return (
    <section className="py-12 sm:py-[clamp(56px,7vw,104px)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.production.number}
            label={caseStudy.production.label}
          />

          <div>
            <p className="max-w-[900px] text-pretty text-[1.65rem] font-medium leading-[1.2] tracking-[-0.045em] sm:text-[clamp(1.65rem,3vw,3rem)] sm:leading-[1.08] sm:tracking-[-0.055em]">
              {caseStudy.production.title}
            </p>
            <p className="mt-5 max-w-[720px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-6 sm:text-base sm:text-[#625d55]">
              {caseStudy.production.description}
            </p>

            <div className="mt-10 grid gap-7 sm:grid-cols-2">
              {caseStudy.production.rows.map((item, index) => (
                <article
                  key={item.label}
                  className="border-t border-[#171614]/[0.08] pt-5"
                >
                  <div className="flex items-baseline gap-4">
                    <p className="text-sm font-semibold tabular-nums text-[#b66b43]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-[1.2rem] font-semibold leading-7 tracking-[-0.035em] text-[#171614] sm:text-[1.08rem]">
                      {item.label}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-[620px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ResultSection() {
  return (
    <section className="py-12 sm:py-[clamp(56px,7vw,92px)]">
      <Container>
        <div className="grid gap-8 border-t border-[#171614]/[0.08] pt-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:pt-14">
          <SectionKicker
            number={caseStudy.result.number}
            label={caseStudy.result.label}
          />

          <div>
            <p className="max-w-[980px] text-pretty text-[1.7rem] font-medium leading-[1.18] tracking-[-0.045em] sm:text-[clamp(1.8rem,3.4vw,3.55rem)] sm:leading-[1.06] sm:tracking-[-0.055em]">
              {caseStudy.result.title}
            </p>
            <p className="mt-5 max-w-[760px] text-[1.04rem] leading-7 text-[#4f4a43] sm:text-base sm:text-[#625d55]">
              {caseStudy.result.description}
            </p>

            {caseStudy.result.outcomes?.length ? (
              <ul className="mt-7 grid max-w-[900px] gap-3 border-y border-[#171614]/[0.08] py-5 text-sm font-medium leading-6 text-[#4f4a43] sm:grid-cols-3">
                {caseStudy.result.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            ) : null}

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              <TransitionLink
                href="/work"
                className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] hover:text-[#8B6A4F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b66b43]"
              >
                Return to work archive ↗
              </TransitionLink>

              <TransitionLink
                href="/work/alraimi"
                className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] hover:text-[#8B6A4F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b66b43]"
              >
                Next case: Alraimi →
              </TransitionLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function ZodiarCaseStudyPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="work" />
      <HeroSection />
      <PrimaryStorefrontProofSection />
      <StatementSection />
      <CommerceSystemSection />
      <ExperienceProofSection />
      <PostPurchaseLayerSection />
      <ProductionReadinessSection />
      <ResultSection />
      <SiteFooter />
    </main>
  );
}
