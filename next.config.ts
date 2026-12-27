import type { NextConfig } from "next";

// Set by `npm run export`, when HealthWise becomes a folder inside another website.
const path = process.env.HEALTHWISE_PATH;

const nextConfig: NextConfig = {
  output: "export",
  ...(path && { basePath: path }),
  env: { NEXT_PUBLIC_HOME: path ? "/#project-healthwise" : "https://believeinakshat.vercel.app" },
};

export default nextConfig;
