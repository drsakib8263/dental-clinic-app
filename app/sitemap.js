export default function sitemap() {
  const baseUrl = 'https://www.drsakib.com';
  const routes = ['', '/introduction-to-dentistry', '/services', '/gallery'];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}