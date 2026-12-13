import sharp from "sharp";
const badge = await sharp("public/badge.svg", { density: 288 }).resize(690).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#f8f4e9" } })
  .composite([{ input: badge, gravity: "center" }]).png().toFile("public/og-image.png");
