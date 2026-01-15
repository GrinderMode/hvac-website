import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Offers } from "@/components/sections/offers";
import { ServiceHighlights } from "@/components/sections/service-highlights";
import { TrustBar } from "@/components/sections/trust-bar";
import { ReviewsStrip } from "@/components/sections/reviews-strip";
import { AboutSplit } from "@/components/sections/about-split";
import { QualityMatters } from "@/components/sections/quality-matters";
import { AssessmentCta } from "@/components/sections/assessment-cta";
import { PlanCta } from "@/components/sections/plan-cta";
import { TeamSection } from "@/components/sections/team-section";
import { ServiceArea } from "@/components/sections/service-area";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { BlogPreviews } from "@/components/sections/blog-previews";
import { BottomContactForm } from "@/components/sections/bottom-contact-form";
import { PartnerLogos } from "@/components/sections/partner-logos";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <ReviewsStrip />
      <TrustBar />
      <ServiceHighlights />
      <AboutSplit />
      <PartnerLogos />
      <HowItWorks />
      <QualityMatters />
      <Offers />
      <AssessmentCta />
      <PlanCta />
      <TeamSection />
      <ServiceArea />
      <FaqAccordion />
      <BlogPreviews />
      <BottomContactForm />
    </div>
  );
}
