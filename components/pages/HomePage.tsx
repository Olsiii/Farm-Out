import { Banner } from "@/components/home/Banner";
import { AboutUsOnHomePage } from "@/components/home/AboutUsOnHomePage";
import { ServicesOnHomePage } from "@/components/home/ServicesOnHomePage";
import { ProcessOnHomePage } from "@/components/home/ProcessOnHomePage";
import { WhyFarmOut } from "@/components/home/WhyFarmOut";
import { SplitCta } from "@/components/home/SplitCta";
import { OverPinned, PinnedSection } from "@/components/motion/PinnedSection";

export function HomePage() {
  return (
    <>
      {/* The hero pins and the rest of the page slides up over it (OCI) */}
      <PinnedSection>
        <Banner />
      </PinnedSection>
      <OverPinned>
        <AboutUsOnHomePage />
        <ServicesOnHomePage />
        <ProcessOnHomePage />
        <WhyFarmOut />
        <SplitCta />
      </OverPinned>
    </>
  );
}
