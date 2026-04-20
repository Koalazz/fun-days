import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve the app under /travel so Traefik can route by path prefix
  basePath: "/travel",
  // Expose basePath to client code for raw URLs (video src, fetch calls)
  env: {
    NEXT_PUBLIC_BASE_PATH: "/travel",
  },
  images: {
    // Disable image optimization — Next.js optimization fetches local images via
    // http://localhost:PORT/images/... but with basePath="/travel" those files are
    // only accessible at /travel/images/... causing 400 errors. Unoptimized mode
    // serves images directly as /travel/images/... which Traefik routes correctly.
    unoptimized: true,
  },
  // Allow Three.js and related packages to be transpiled
  transpilePackages: ["three"],
};

export default nextConfig;
