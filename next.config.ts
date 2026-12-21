import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/disability-ltc-annuities",
        destination: "/disability",
        permanent: true,
      },
      {
        source: "/daniel-agency",
        destination: "/danielagency",
        permanent: true,
      },
      {
        // Blog consolidation (Oct 2026): this post moved to the SJL blog, where it
        // ranks at position 21.5 against AFL's 68.4. The post entry stays in
        // posts.ts with hidden:true (reversible), and this 301 sends the old AFL
        // URL to the canonical SJL copy so the two stop competing.
        source: "/blog/mortgage-protection-insurance-vs-term-life",
        destination:
          "https://sjlagency.com/blog/mortgage-protection-insurance-vs-term-life.html",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
