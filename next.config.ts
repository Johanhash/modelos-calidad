import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  
  // 2. Apaga la optimización de imágenes porque GitHub Pages no tiene servidor para procesarlas
  images: {
    unoptimized: true,
  },
  basePath: '/modelos-calidad',
};

export default nextConfig;
