/** @type {import('next').NextConfig} */
const nextConfig = {
  // Situs ini sepenuhnya statis: `next build` menghasilkan HTML/CSS/JS di folder `out/`,
  // yang lalu disajikan Cloudflare Workers sebagai aset statis (lihat wrangler.jsonc).
  output: "export",
  reactStrictMode: true,
  // Static export tidak punya server untuk optimasi gambar.
  images: { unoptimized: true },
};

export default nextConfig;
