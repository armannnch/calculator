import Hero from "@/components/sections/Hero";
import FeaturedCalculators from "@/components/sections/FeaturedCalculators";
import Categories from "@/components/sections/Categories";
import Features from "@/components/sections/Features";
import SocialProof from "@/components/sections/SocialProof";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCalculators />
      <Categories />
      <Features />
      <SocialProof />
      <FAQ />
      <CTA />
    </>
  );
}
