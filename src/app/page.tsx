import Navbar        from "@/components/layout/Navbar";
import Footer        from "@/components/layout/Footer";
import Hero          from "@/components/sections/Hero";
import Services      from "@/components/sections/Services";
import Process       from "@/components/sections/Process";
import Technologies  from "@/components/sections/Technologies";
import About         from "@/components/sections/About";
import WhyChooseUs   from "@/components/sections/WhyChooseUs";
import Portfolio     from "@/components/sections/Portfolio";
import CaseStudies   from "@/components/sections/CaseStudies";
import Testimonials  from "@/components/sections/Testimonials";
import Pricing       from "@/components/sections/Pricing";
import FAQ           from "@/components/sections/FAQ";
import Contact       from "@/components/sections/Contact";
import CTA           from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="main-content">
        {/* 1 · Hero */}
        <Hero />

        {/* 2 · Services */}
        <Services />

        {/* 3 · Process */}
        <Process />

        {/* 4 · Technologies */}
        <Technologies />

        {/* 5 · About */}
        <About />

        {/* 6 · Why Choose Us */}
        <WhyChooseUs />

        {/* 7 · Portfolio */}
        <Portfolio />

        {/* 8 · Case Studies */}
        <CaseStudies />

        {/* 9 · Testimonials */}
        <Testimonials />

        {/* 10 · Pricing */}
        <Pricing />

        {/* 11 · FAQ */}
        <FAQ />

        {/* 12 · Contact */}
        <Contact />

        {/* 13 · CTA */}
        <CTA />
      </main>

      <Footer />
    </>
  );
}
