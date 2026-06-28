import ErrorBoundary from "@/components/ErrorBoundary";
import Nav from "@/components/nav/Nav";
import Hero from "@/sections/hero/Hero";
import About from "@/sections/about/About";
import Marquee from "@/components/marquee/Marquee";
import Showcase from "@/sections/showcase/Showcase";
import Gallery from "@/sections/gallery/Gallery";
import Services from "@/sections/services/Services";
import FeaturedWork from "@/sections/work/FeaturedWork";
import Testimonials from "@/sections/testimonials/Testimonials";
import Contact from "@/sections/contact/Contact";
import Footer from "@/sections/footer/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <ErrorBoundary name="Hero">       <Hero />       </ErrorBoundary>
      <ErrorBoundary name="About">      <About />      </ErrorBoundary>
      <ErrorBoundary name="Marquee-1">  <Marquee speed={1} direction="left" />  </ErrorBoundary>
      <ErrorBoundary name="Showcase">   <Showcase />   </ErrorBoundary>
      <ErrorBoundary name="Gallery">    <Gallery />    </ErrorBoundary>
      <ErrorBoundary name="Services">   <Services />   </ErrorBoundary>
      <ErrorBoundary name="Marquee-2">  <Marquee speed={0.7} direction="right" /> </ErrorBoundary>
      <ErrorBoundary name="Work">       <FeaturedWork />  </ErrorBoundary>
      <ErrorBoundary name="Testimonials"><Testimonials /> </ErrorBoundary>
      <ErrorBoundary name="Contact">    <Contact />    </ErrorBoundary>
      <ErrorBoundary name="Footer">     <Footer />     </ErrorBoundary>
    </main>
  );
}
