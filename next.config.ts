import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    baseURL: "http://127.0.0.1:8000/api/v1/",
  },
};

export default nextConfig;
