import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { ProductGallery } from "@/components/sections/ProductGallery";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { UseCases } from "@/components/sections/UseCases";
import { Features } from "@/components/sections/Features";
import { APISection } from "@/components/sections/APISection";
import { Trust } from "@/components/sections/Trust";
import { SWOT } from "@/components/sections/SWOT";
import { TeamInvestor } from "@/components/sections/TeamInvestor";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <ProductGallery />
      <HowItWorks />
      <UseCases />
      <Features />
      <APISection />
      <Trust />
      <SWOT />
      <TeamInvestor />
      <FAQ />
      <Contact />
    </>
  );
}
