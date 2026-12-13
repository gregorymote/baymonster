import crewnecks from "../assets/products/crewnecks.webp";
import stitching from "../assets/products/stitching.webp";
import { checkout, type Sale } from "../lib/settings";
import { site } from "./site";

interface Product extends Sale {
  id: string;
  slug: string;
  title: string;
  description: string;
  images: { src: ImageMetadata; alt: string; caption: string }[];
  imageKind: "concept" | "product";
  colorOptions: string[];
  sizeOptions: string[];
  fulfillment?: string;
  variants?: { color: string; size: string; checkoutUrl: string }[];
}

export const crewneck: Product = {
  id: "crewneck",
  slug: "embroidered-crewneck",
  title: "Bay Monster embroidered crewneck",
  description: "A small chest badge reads BAY MONSTER above OCEAN CITY, NJ. We’re still deciding on the garments and embroidery.",
  status: "preview",
  imageKind: "concept",
  images: [
    {
      src: crewnecks,
      alt: "Two light crewnecks on a chair, each embroidered with a dark Bay Monster chest badge.",
      caption: "Crewneck samples",
    },
    {
      src: stitching,
      alt: "Close-up of the outline and two lines of dark stitching on light fabric.",
      caption: "Embroidery detail",
    },
  ],
  colorOptions: ["Oatmeal", "Navy"],
  sizeOptions: [],
  // Add price, currency, fulfillment and checkoutUrl when the first run is ready.
};

// Color and size selection take place on the hosted storefront.
export function buyLink(item: Product) {
  return checkout(item, site.sales && !!site.email && !!item.fulfillment?.trim() &&
    item.imageKind === "product" && item.images.length > 0 &&
    item.colorOptions.length > 0 && item.sizeOptions.length > 0);
}
