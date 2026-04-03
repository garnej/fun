import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: "/uploads/kitchens/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
