/** @type {import('next').NextConfig} */
const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  output: "export",
  // GitHub Pages serves project sites under /<repo>
  basePath: isPages ? "/builders-school" : "",
  images: { unoptimized: true },
};

export default nextConfig;
