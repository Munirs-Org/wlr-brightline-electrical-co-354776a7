import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogCatalog from "../components/blog-catalog";
import BlogEditorial from "../components/blog-editorial";
import BlogCta from "../components/blog-cta";

export const metadata: Metadata = {
  title: "Residential Blog by Brightline Electrical Co.",
  description:
    "Discover residential blog with Brightline Electrical Co.. Featuring verified standards and dedicated client care in Austin. Get a quote now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <ListingData postTypeSlug="blog"><BlogCatalog /></ListingData>
      <BlogEditorial />
      <BlogCta />
    </>
  );
}
