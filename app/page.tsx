import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import Process from "@/sections/Process";
import Work from "@/sections/Work";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Work />
        <Contact />
        <Footer />
      </main>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
