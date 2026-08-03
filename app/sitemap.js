import { siteMeta } from "@/lib/site";

const routes = [
  {
    path: "/",
    changeFrequency: "monthly",
    priority: 1,
  },
  {
    path: "/work",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/work/alraimi",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/work/serenity",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/work/boson",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/work/zodiar",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/work/issa",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    path: "/about",
    changeFrequency: "yearly",
    priority: 0.7,
  },
  {
    path: "/contact",
    changeFrequency: "yearly",
    priority: 0.7,
  },
];

export default function sitemap() {
  const lastModified = new Date();

  return routes.map(({ path, ...route }) => ({
    url: new URL(path, siteMeta.url).toString(),
    lastModified,
    ...route,
  }));
}
