import GridRails from "@/components/layout/GridRails";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import TransitionLink from "@/components/layout/TransitionLink";
import { projectImages, projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";

const serenityProject = projects.find((project) => project.slug === "serenity");

const serenityMedia = {
  primary: {
    type: "image",
    src: projectImages.serenity,
    alt: "Serenity Phinisi premium yacht website visual proof.",
  },
  atmosphere: {
    type: "image",
    src: "https://res.cloudinary.com/dombq6plz/image/upload/v1783360671/ChatGPT_Image_Jul_7_2026_12_56_36_AM_ut7djt.png",
    alt: "Serenity Phinisi onboard deck atmosphere.",
  },
  heritage: {
    type: "image",
    src: "https://res.cloudinary.com/dombq6plz/image/upload/v1777477537/ChatGPT_Image_Apr_29_2026_10_44_09_PM_1_hrigkq.png",
    alt: "Serenity Phinisi Sumba Ikat heritage detail.",
  },
  inquiry: {
    type: "image",
    src: "https://res.cloudinary.com/dombq6plz/image/upload/v1783360671/ChatGPT_Image_Jul_7_2026_12_56_32_AM_vt7dfm.png",
    alt: "Serenity Phinisi voyage and inquiry movement visual.",
  },
};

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
    media: serenityMedia.primary,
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
        media: serenityMedia.atmosphere,
      },
      {
        id: "heritage-detail",
        number: "02",
        label: "Heritage detail",
        title: "Heritage had to appear as structure, not ornament.",
        description:
          "The Sumba Ikat direction informed a restrained detail layer so the website could feel rooted without becoming decorative.",
        media: serenityMedia.heritage,
      },
      {
        id: "inquiry-movement",
        number: "03",
        label: "Inquiry movement",
        title: "The atmosphere still had to lead toward inquiry.",
        description:
          "Destination, onboard experience, and contact needed a simple path so the website stayed useful, not only atmospheric.",
        media: serenityMedia.inquiry,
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
    title:
      "A premium phinisi website that translated brand atmosphere into a clearer journey toward inquiry.",
    description:
      "The project works as a brand-to-web record: maritime atmosphere, onboard comfort, contemporary heritage, responsive structure, and a direct path toward contact.",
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
          light ? "text-[#B08D57]" : "text-[#B08D57]"
        }`}
      >
        {number}
      </p>
      <p
        className={`mt-0 text-[11px] font-bold uppercase leading-none tracking-[0.2em] lg:mt-5 ${
          light ? "text-[#F4F5F2]/60" : "text-[#6d6558]"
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

function SerenityMedia({
  media,
  className = "",
  imageClassName = "",
  imageFit = "object-cover",
  borderless = false,
}) {
  if (!media) return null;

  if (media.type === "image") {
    return (
      <figure
        className={`relative overflow-hidden bg-[#2D3C68] ${
          borderless ? "" : "border border-[#171614]/[0.055]"
        } ${className}`}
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

  if (media.type === "atmosphere-plate") {
    return <OnboardAtmospherePlate className={className} />;
  }

  if (media.type === "ikat-plate") {
    return <IkatHeritagePlate className={className} />;
  }

  if (media.type === "inquiry-route") {
    return <InquiryRoutePlate className={className} />;
  }

  return null;
}

function OnboardAtmospherePlate({ className = "" }) {
  return (
    <div
      className={`relative overflow-hidden border border-[#171614]/[0.055] bg-[#2D3C68] ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(244,245,242,0.34)_0%,rgba(244,245,242,0.12)_28%,transparent_55%),linear-gradient(135deg,#2D3C68_0%,#263557_52%,#8B6A4F_100%)]" />

      <div className="absolute bottom-0 left-0 right-0 h-[42%] bg-[linear-gradient(135deg,#8B6A4F_0%,#b18b61_48%,#d8bea0_100%)]" />
      <div className="absolute bottom-[31%] left-[8%] h-[1px] w-[84%] bg-[#F4F5F2]/[0.32]" />

      <div className="absolute bottom-[22%] left-[12%] h-[11%] w-[24%] rounded-t-[999px] bg-[#F4F5F2]/[0.88]" />
      <div className="absolute bottom-[22%] left-[41%] h-[11%] w-[20%] rounded-t-[999px] bg-[#F4F5F2]/[0.78]" />
      <div className="absolute bottom-[22%] right-[12%] h-[11%] w-[18%] rounded-t-[999px] bg-[#F4F5F2]/[0.7]" />

      <div className="absolute bottom-[38%] left-[18%] h-[36%] w-[1px] bg-[#B08D57]/70" />
      <div className="absolute bottom-[38%] right-[22%] h-[32%] w-[1px] bg-[#B08D57]/60" />

      <div className="absolute left-[8%] top-[10%] max-w-[22rem] p-5 sm:p-7">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B08D57]">
          Onboard atmosphere
        </p>
        <p className="mt-5 text-[clamp(1.55rem,4.5vw,2.7rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-[#F4F5F2]">
          Open sea, teak, sail, and slow movement.
        </p>
      </div>
    </div>
  );
}

function IkatMotif({ index }) {
  const variant = index % 4;

  if (variant === 0) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-8 w-8 text-[#F4F5F2]"
      >
        <path
          d="M5 19 L5 11 L11 11 L11 7 L16 12 L21 7 L21 11 L27 11 L27 19 L22 19 L22 24 L16 18 L10 24 L10 19 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-8 w-8 text-[#F4F5F2]"
      >
        <path
          d="M8 8 L16 4 L24 8 M8 24 L16 28 L24 24 M6 12 L10 16 L6 20 M26 12 L22 16 L26 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-8 w-8 text-[#F4F5F2]"
      >
        <path
          d="M16 5 L22 11 L16 17 L10 11 Z M16 17 L22 23 L16 27 L10 23 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="h-8 w-8 text-[#F4F5F2]"
    >
      <path
        d="M7 7 L7 13 L13 13 M25 7 L25 13 L19 13 M7 25 L7 19 L13 19 M25 25 L25 19 L19 19 M13 13 L19 19 M19 13 L13 19"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}

function IkatHeritagePlate({ className = "" }) {
  const motifs = Array.from({ length: 48 }, (_, index) => index);

  return (
    <div
      className={`relative overflow-hidden border border-[#171614]/[0.055] bg-[#2D3C68] ${className}`}
    >
      <div className="absolute inset-0 grid grid-cols-6 content-center justify-items-center gap-x-2 gap-y-4 px-5 py-8 opacity-[0.24] sm:grid-cols-8 sm:gap-x-4 sm:px-8">
        {motifs.map((motif) => (
          <IkatMotif key={motif} index={motif} />
        ))}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(45,60,104,0.98)_0%,rgba(45,60,104,0.86)_42%,rgba(45,60,104,0.38)_100%)]" />

      <div className="absolute inset-0 flex items-end p-5 sm:p-7">
        <div className="max-w-[31rem]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B08D57]">
            Sumba Ikat reference
          </p>
          <p className="mt-5 text-[clamp(1.55rem,4.5vw,2.65rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-[#F4F5F2]">
            Heritage detail, held back.
          </p>
          <p className="mt-5 max-w-[26rem] text-[15px] leading-7 text-[#F4F5F2]/75">
            Pattern logic appears as a restrained system detail, not a wallpaper
            effect.
          </p>
        </div>
      </div>
    </div>
  );
}

function InquiryRoutePlate({ className = "" }) {
  const routes = [
    {
      number: "01",
      label: "Discover",
      text: "First impression and voyage interest.",
    },
    {
      number: "02",
      label: "Destination",
      text: "Raja Ampat, Komodo, and route context.",
    },
    {
      number: "03",
      label: "Onboard",
      text: "Deck, cabin, comfort, and life at sea.",
    },
    {
      number: "04",
      label: "Contact",
      text: "Clear movement toward inquiry.",
    },
  ];

  return (
    <div
      className={`relative overflow-hidden border border-[#171614]/[0.055] bg-[#F4F5F2] ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(45,60,104,0.06)_0%,rgba(176,141,87,0.12)_100%)]" />

      <div className="absolute inset-0 flex items-end p-5 sm:p-7">
        <div className="w-full">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B6A4F]">
            Inquiry movement
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {routes.map((route, index) => (
              <article
                key={route.label}
                className="border border-[#171614]/[0.08] bg-[#f4efe5]/70 p-4 lg:border-r-0 lg:last:border-r"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B08D57]">
                    {route.number}
                  </p>
                  {index < routes.length - 1 ? (
                    <p className="hidden text-sm font-semibold text-[#8B6A4F] lg:block">
                      →
                    </p>
                  ) : null}
                </div>
                <h3 className="mt-6 text-[clamp(1.2rem,4vw,1.65rem)] font-semibold leading-[0.96] tracking-[-0.05em] text-[#171614]">
                  {route.label}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#625d55]">
                  {route.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProofText({ item, className = "" }) {
  return (
    <div className={className}>
      <p className="text-sm font-semibold tabular-nums text-[#B08D57]">
        {item.number}
      </p>
      <p className="mt-5 text-[11px] font-bold uppercase leading-none tracking-[0.2em] text-[#6d6558]">
        {item.label}
      </p>
      <h3 className="mt-4 max-w-[700px] text-pretty text-[clamp(1.9rem,8vw,2.5rem)] font-semibold leading-[0.96] tracking-[-0.052em] sm:mt-5 sm:text-[clamp(1.85rem,3vw,3.35rem)] sm:leading-[0.94] sm:tracking-[-0.058em]">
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
              className="mt-6 max-w-[1120px] text-[clamp(3.55rem,17vw,5rem)] font-semibold uppercase leading-[0.8] tracking-[-0.085em] sm:text-[clamp(4.3rem,10vw,10rem)] sm:leading-[0.78] sm:tracking-[-0.09em]"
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
                className="mt-6 inline-flex border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold tracking-[-0.01em] text-[#171614] transition hover:border-[#171614]/[0.12] hover:text-[#8B6A4F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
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

function PrimaryProofSection() {
  return (
    <section className="pb-12 sm:pb-[clamp(56px,7vw,104px)]">
      <Container>
        <SerenityMedia
          media={caseStudy.primaryProof.media}
          className="aspect-[16/9] min-h-[260px] shadow-[0_24px_90px_rgba(23,22,20,0.1)] sm:min-h-[420px]"
          imageFit="object-cover"
          imageClassName="object-center"
        />

        <p className="mt-4 max-w-[560px] text-sm leading-6 text-[#6d6558] sm:ml-auto sm:text-right">
          {caseStudy.primaryProof.caption}
        </p>
      </Container>
    </section>
  );
}

function BrandSpiritSection() {
  return (
    <section className="py-12 sm:py-[clamp(56px,7vw,104px)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.spirit.number}
            label={caseStudy.spirit.label}
          />

          <div>
            <h2 className="max-w-[980px] text-pretty text-[clamp(2.55rem,9vw,4rem)] font-semibold leading-[0.88] tracking-[-0.072em] sm:text-[clamp(3rem,5.6vw,6.2rem)] sm:leading-[0.84] sm:tracking-[-0.08em]">
              {caseStudy.spirit.title}
            </h2>
            <p className="mt-7 max-w-[820px] text-[1.1rem] leading-7 tracking-[-0.02em] text-[#4f4a43] sm:text-[clamp(1.05rem,1.4vw,1.22rem)] sm:leading-8">
              {caseStudy.spirit.description}
            </p>

            <div className="mt-9 grid gap-0 border-y border-[#171614]/[0.08] sm:grid-cols-2 lg:grid-cols-5">
              {caseStudy.spirit.terms.map((term) => (
                <div
                  key={term}
                  className="border-b border-[#171614]/[0.06] py-4 last:border-b-0 sm:border-r sm:px-4 sm:last:border-r-0 lg:border-b-0"
                >
                  <p className="text-[11px] font-bold uppercase leading-5 tracking-[0.16em] text-[#8B6A4F]">
                    {term}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ExperienceSystemSection() {
  return (
    <section className="bg-[#2D3C68] py-12 text-[#F4F5F2] sm:py-[clamp(56px,8vw,104px)]">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.system.number}
            label={caseStudy.system.label}
            light
          />

          <div>
            <p className="max-w-[940px] text-pretty text-[clamp(1.8rem,3.5vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.06em] text-[#F4F5F2]">
              {caseStudy.system.title}
            </p>

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {caseStudy.system.items.map((item, index) => (
                <article
                  key={item.title}
                  className="border-t border-[#F4F5F2]/[0.14] pt-5"
                >
                  <p className="text-sm font-semibold tabular-nums text-[#B08D57]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 text-[clamp(1.35rem,5vw,1.9rem)] font-semibold leading-none tracking-[-0.045em]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-[470px] text-[15px] leading-7 text-[#F4F5F2]/75">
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

function VisualProofSection() {
  const [atmosphere, heritage, inquiry] = caseStudy.proof.items;

  return (
    <section className="pb-12 pt-12 sm:pb-[clamp(56px,7vw,104px)] sm:pt-[clamp(56px,7vw,96px)]">
      <Container>
        <div className="grid gap-8 pb-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
          <SectionKicker
            number={caseStudy.proof.number}
            label={caseStudy.proof.label}
          />

          <div>
            <h2 className="max-w-[920px] text-pretty text-[clamp(2.1rem,4vw,4.4rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
              {caseStudy.proof.title}
            </h2>
            <p className="mt-4 max-w-[720px] text-[1.04rem] leading-7 text-[#4f4a43] sm:mt-5 sm:text-base sm:text-[#625d55]">
              {caseStudy.proof.description}
            </p>
          </div>
        </div>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:gap-14">
          <ProofText item={atmosphere} />

          <SerenityMedia
            media={atmosphere.media}
            className="aspect-[4/3]"
            imageFit="object-cover"
            imageClassName="object-center"
            borderless
          />
        </article>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.56fr)_minmax(0,0.44fr)] lg:items-center lg:gap-14">
          <SerenityMedia
            media={heritage.media}
            className="aspect-[4/3]"
            imageFit="object-cover"
            imageClassName="object-center"
            borderless
          />

          <ProofText item={heritage} className="lg:pl-8" />
        </article>

        <article className="grid gap-8 py-10 sm:py-[clamp(2.75rem,5vw,5rem)] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:gap-14">
          <ProofText item={inquiry} />

          <SerenityMedia
            media={inquiry.media}
            className="aspect-[4/3]"
            imageFit="object-cover"
            imageClassName="object-center"
            borderless
          />
        </article>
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
                    <p className="text-sm font-semibold tabular-nums text-[#B08D57]">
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
                className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] hover:text-[#8B6A4F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
              >
                Return to work archive ↗
              </TransitionLink>

              <TransitionLink
                href="/work/boson"
                className="inline-flex w-fit border-b border-[#171614]/[0.10] pb-1 text-sm font-semibold transition hover:border-[#171614]/[0.12] hover:text-[#8B6A4F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
              >
                Next case: Boson →
              </TransitionLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function SerenityCaseStudyPage() {
  return (
    <main
      id="main-content"
      className="min-h-screen overflow-hidden bg-[#f4efe5] text-[#171614]"
    >
      <SiteHeader active="work" />
      <HeroSection />
      <PrimaryProofSection />
      <BrandSpiritSection />
      <ExperienceSystemSection />
      <VisualProofSection />
      <ProductionReadinessSection />
      <ResultSection />
      <SiteFooter />
    </main>
  );
}
