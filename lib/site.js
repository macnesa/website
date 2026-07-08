export const siteIdentity = {
  name: "Macnesa",
  initials: "ML",
  role: "Web Developer",
  heroRole: "Web Developer / Frontend / Web Operations",
  email: "mmacnesa@gmail.com",
};

export const siteLinks = {
  email: `mailto:${siteIdentity.email}`,
  linkedin: null,
  github: null,
  cv: null,
};

export const siteMeta = {
  name: "Macnesa",
  title: "Macnesa | Web Developer / Frontend / Web Operations",
  titleTemplate: "%s | Macnesa",
  description:
    "Business websites, frontend implementation, inquiry flow, SEO, deployment, and production support.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export function formatPageTitle(title) {
  return `${title} | ${siteMeta.name}`;
}

export function createPageMetadata({ title, description }) {
  const formattedTitle = formatPageTitle(title);

  return {
    title,
    description,
    openGraph: {
      title: formattedTitle,
      description,
    },
    twitter: {
      title: formattedTitle,
      description,
    },
  };
}
