import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
});

const nextConfig: NextConfig = {
  // `next dev` started by an AI agent appends its own block to AGENTS.md at every start, and a
  // verification starts one every time (WORKFLOW.md section 3). That file is maintained by hand.
  agentRules: false,
};

export default withSerwist(nextConfig);
