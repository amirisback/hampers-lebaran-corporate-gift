import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RayaGift Studio",
    short_name: "RayaGift",
    description:
      "Katalog hampers Lebaran & corporate gift bertingkat dengan layanan branding logo, quotation resmi, faktur pajak PPN, dan pengiriman multi-alamat.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f3",
    theme_color: "#065f46",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-192x192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/icon-512x512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
