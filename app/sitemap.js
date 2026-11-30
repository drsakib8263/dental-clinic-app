export default function sitemap() {
  const baseUrl = 'https://drsakib.com';
  const routes = ['', '/prescriptions', '/services', '/about'];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}