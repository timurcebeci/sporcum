import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Platform from "@/components/Platform";
import AIAssistant from "@/components/AIAssistant";
import Growth from "@/components/Growth";
import Prerequisite from "@/components/Prerequisite";
import Pricing from "@/components/Pricing";
import Steps from "@/components/Steps";
import Faq from "@/components/Faq";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { homeJsonLd } from "@/lib/jsonld";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Page() {
  return (
    <>
      <Header />
      <main id="icerik">
        <Hero />
        <Problem />
        <Platform />
        <AIAssistant />
        <Growth />
        <Prerequisite />
        <Pricing />
        <Steps />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Reveal />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
    </>
  );
}
